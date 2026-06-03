import csv
import json
import re
import sys
import time
from pathlib import Path
from typing import Any
from urllib.parse import quote
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SEED_PATH = ROOT / "文献种子表_首批核心论文.csv"
DEFAULT_OUT_DIR = ROOT / "data" / "imported"
USER_AGENT = "HistoryOfScienceLiteratureTool/1.0 (mailto:local-user@example.com)"


def normalize_doi(value: str) -> str:
    if not value:
        return ""
    value = value.strip()
    value = re.sub(r"^https?://(dx\.)?doi\.org/", "", value, flags=re.I)
    return value.strip().lower()


def read_seed_rows(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def http_get_json(url: str, retries: int = 3, sleep_s: float = 1.0) -> Any:
    last_error = None
    for attempt in range(retries):
        try:
            req = Request(url, headers={"User-Agent": USER_AGENT})
            with urlopen(req, timeout=30) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as exc:  # noqa: BLE001
            last_error = exc
            if attempt < retries - 1:
                time.sleep(sleep_s * (attempt + 1))
    raise last_error  # type: ignore[misc]


def fetch_crossref_by_doi(doi: str) -> dict[str, Any] | None:
    try:
        data = http_get_json(f"https://api.crossref.org/works/{quote(doi)}")
        return data.get("message")
    except Exception:
        return None


def fetch_openalex_by_doi(doi: str) -> dict[str, Any] | None:
    try:
        data = http_get_json(f"https://api.openalex.org/works/https://doi.org/{quote(doi)}")
        if data.get("id"):
            return data
    except Exception:
        return None
    return None


def fetch_openalex_by_title(title: str) -> dict[str, Any] | None:
    try:
        url = f"https://api.openalex.org/works?search={quote(title)}&per-page=5"
        data = http_get_json(url)
        results = data.get("results", [])
        if results:
            return results[0]
    except Exception:
        return None
    return None


def pick_title(crossref_msg: dict[str, Any] | None, openalex_msg: dict[str, Any] | None, fallback: str) -> str:
    if crossref_msg and crossref_msg.get("title"):
        titles = crossref_msg["title"]
        if isinstance(titles, list) and titles:
            return titles[0]
    if openalex_msg and openalex_msg.get("title"):
        return openalex_msg["title"]
    return fallback


def pick_abstract(openalex_msg: dict[str, Any] | None) -> str:
    if not openalex_msg:
        return ""
    inverted = openalex_msg.get("abstract_inverted_index")
    if not inverted:
        return ""
    words: list[tuple[int, str]] = []
    for word, positions in inverted.items():
        for pos in positions:
            words.append((pos, word))
    words.sort(key=lambda x: x[0])
    return " ".join(word for _, word in words)


def pick_authors(crossref_msg: dict[str, Any] | None, openalex_msg: dict[str, Any] | None) -> list[dict[str, Any]]:
    authors: list[dict[str, Any]] = []
    if openalex_msg and openalex_msg.get("authorships"):
        for idx, auth in enumerate(openalex_msg["authorships"], start=1):
            author = auth.get("author") or {}
            institutions = auth.get("institutions") or []
            inst = institutions[0] if institutions else {}
            authors.append(
                {
                    "author_order": idx,
                    "author_name": author.get("display_name", ""),
                    "author_id": author.get("id", ""),
                    "institution_name": inst.get("display_name", ""),
                    "institution_id": inst.get("id", ""),
                    "country_region": inst.get("country_code", ""),
                    "corresponding_author_flag": "",
                    "first_author_flag": "1" if idx == 1 else "0",
                    "last_author_flag": "0",
                }
            )
        if authors:
            authors[-1]["last_author_flag"] = "1"
            return authors
    if crossref_msg and crossref_msg.get("author"):
        for idx, auth in enumerate(crossref_msg["author"], start=1):
            given = auth.get("given", "")
            family = auth.get("family", "")
            name = " ".join(part for part in [given, family] if part).strip()
            affiliation = auth.get("affiliation") or []
            inst_name = affiliation[0].get("name", "") if affiliation else ""
            authors.append(
                {
                    "author_order": idx,
                    "author_name": name,
                    "author_id": "",
                    "institution_name": inst_name,
                    "institution_id": "",
                    "country_region": "",
                    "corresponding_author_flag": "",
                    "first_author_flag": "1" if idx == 1 else "0",
                    "last_author_flag": "0",
                }
            )
        if authors:
            authors[-1]["last_author_flag"] = "1"
    return authors


def pick_keywords(openalex_msg: dict[str, Any] | None) -> list[dict[str, str]]:
    results: list[dict[str, str]] = []
    if not openalex_msg:
        return results
    kw_list = openalex_msg.get("keywords") or []
    for idx, item in enumerate(kw_list, start=1):
        keyword = item.get("display_name", "")
        if keyword:
            results.append(
                {
                    "keyword": keyword,
                    "keyword_normalized": keyword.lower(),
                    "keyword_type": "openalex",
                    "keyword_order": str(idx),
                    "language": "en",
                }
            )
    concepts = openalex_msg.get("concepts") or []
    base = len(results)
    for idx, item in enumerate(concepts[:10], start=1):
        keyword = item.get("display_name", "")
        if keyword:
            results.append(
                {
                    "keyword": keyword,
                    "keyword_normalized": keyword.lower(),
                    "keyword_type": "concept",
                    "keyword_order": str(base + idx),
                    "language": "en",
                }
            )
    return results


def pick_references(openalex_msg: dict[str, Any] | None) -> list[dict[str, str]]:
    results: list[dict[str, str]] = []
    if not openalex_msg:
        return results
    refs = openalex_msg.get("referenced_works") or []
    for ref in refs[:100]:
        results.append(
            {
                "cited_paper_id": ref,
                "cited_title": "",
                "cited_doi": "",
                "cited_authors": "",
                "cited_year": "",
                "cited_source": "",
                "match_status": "openalex_id_only",
            }
        )
    return results


def join_author_names(authors: list[dict[str, Any]]) -> str:
    return "; ".join(a["author_name"] for a in authors if a.get("author_name"))


def pick_publication_year(crossref_msg: dict[str, Any] | None, openalex_msg: dict[str, Any] | None, fallback: str) -> str:
    if openalex_msg and openalex_msg.get("publication_year"):
        return str(openalex_msg["publication_year"])
    if crossref_msg:
        for key in ["published-print", "published-online", "issued"]:
            date_part = crossref_msg.get(key, {}).get("date-parts")
            if date_part and date_part[0]:
                return str(date_part[0][0])
    return fallback


def pick_journal(crossref_msg: dict[str, Any] | None, openalex_msg: dict[str, Any] | None, fallback: str) -> str:
    if openalex_msg and openalex_msg.get("primary_location"):
        source = openalex_msg["primary_location"].get("source") or {}
        if source.get("display_name"):
            return source["display_name"]
    if crossref_msg and crossref_msg.get("container-title"):
        items = crossref_msg["container-title"]
        if isinstance(items, list) and items:
            return items[0]
    return fallback


def pick_document_type(crossref_msg: dict[str, Any] | None, openalex_msg: dict[str, Any] | None) -> str:
    if openalex_msg and openalex_msg.get("type"):
        return str(openalex_msg["type"])
    if crossref_msg and crossref_msg.get("type"):
        return str(crossref_msg["type"])
    return ""


def pick_times_cited(openalex_msg: dict[str, Any] | None) -> str:
    if openalex_msg and openalex_msg.get("cited_by_count") is not None:
        return str(openalex_msg["cited_by_count"])
    return ""


def pick_subject_category(openalex_msg: dict[str, Any] | None) -> str:
    if not openalex_msg:
        return ""
    concepts = openalex_msg.get("concepts") or []
    return "; ".join(c.get("display_name", "") for c in concepts[:5] if c.get("display_name"))


def pick_country(openalex_msg: dict[str, Any] | None) -> str:
    if not openalex_msg:
        return ""
    auths = openalex_msg.get("authorships") or []
    countries = []
    for auth in auths:
        for inst in auth.get("institutions") or []:
            code = inst.get("country_code")
            if code and code not in countries:
                countries.append(code)
    return "; ".join(countries)


def ensure_out_dir() -> None:
    pass


def write_csv(path: Path, fieldnames: list[str], rows: list[dict[str, Any]]) -> None:
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def main() -> int:
    seed_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SEED_PATH
    out_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUT_DIR
    out_dir.mkdir(parents=True, exist_ok=True)
    seed_rows = read_seed_rows(seed_path)

    paper_rows: list[dict[str, Any]] = []
    author_rows: list[dict[str, Any]] = []
    keyword_rows: list[dict[str, Any]] = []
    reference_rows: list[dict[str, Any]] = []
    fetch_log_rows: list[dict[str, Any]] = []

    for seed in seed_rows:
        paper_id = seed["paper_id"]
        doi = normalize_doi(seed.get("doi", ""))
        title = seed.get("title", "").strip()
        case_tag = seed.get("case_tag", "").strip()

        crossref_msg = fetch_crossref_by_doi(doi) if doi else None
        openalex_msg = fetch_openalex_by_doi(doi) if doi else None
        if not openalex_msg and title:
            openalex_msg = fetch_openalex_by_title(title)

        authors = pick_authors(crossref_msg, openalex_msg)
        abstract = pick_abstract(openalex_msg)
        keywords = pick_keywords(openalex_msg)
        references = pick_references(openalex_msg)

        paper_row = {
            "paper_id": paper_id,
            "title": pick_title(crossref_msg, openalex_msg, title),
            "abstract": abstract,
            "keywords": "; ".join(k["keyword"] for k in keywords[:20]),
            "authors": join_author_names(authors),
            "author_affiliations": "; ".join(a["institution_name"] for a in authors if a.get("institution_name")),
            "journal": pick_journal(crossref_msg, openalex_msg, seed.get("journal", "")),
            "publication_year": pick_publication_year(crossref_msg, openalex_msg, seed.get("year", "")),
            "doi": doi,
            "references": str(len(references)),
            "times_cited": pick_times_cited(openalex_msg),
            "document_type": pick_document_type(crossref_msg, openalex_msg),
            "language": "en",
            "funding_info": "",
            "corresponding_author": "",
            "subject_category": pick_subject_category(openalex_msg),
            "country_region": pick_country(openalex_msg),
            "open_access": str((openalex_msg or {}).get("open_access", {}).get("is_oa", "")),
            "full_text_link": str((openalex_msg or {}).get("primary_location", {}).get("landing_page_url", "")),
            "case_tag": case_tag,
        }
        paper_rows.append(paper_row)

        for author in authors:
            author_rows.append(
                {
                    "paper_id": paper_id,
                    "author_order": author["author_order"],
                    "author_name": author["author_name"],
                    "author_name_std": author["author_name"].lower(),
                    "author_id": author["author_id"],
                    "orcid": "",
                    "institution_name": author["institution_name"],
                    "institution_name_std": author["institution_name"].lower(),
                    "institution_id": author["institution_id"],
                    "country_region": author["country_region"],
                    "corresponding_author_flag": author["corresponding_author_flag"],
                    "first_author_flag": author["first_author_flag"],
                    "last_author_flag": author["last_author_flag"],
                }
            )

        for keyword in keywords:
            keyword_rows.append(
                {
                    "paper_id": paper_id,
                    "keyword": keyword["keyword"],
                    "keyword_normalized": keyword["keyword_normalized"],
                    "keyword_type": keyword["keyword_type"],
                    "keyword_order": keyword["keyword_order"],
                    "language": keyword["language"],
                    "case_tag": case_tag,
                }
            )

        for ref in references:
            reference_rows.append({"paper_id": paper_id, **ref})

        fetch_log_rows.append(
            {
                "paper_id": paper_id,
                "seed_title": title,
                "doi": doi,
                "crossref_found": "1" if crossref_msg else "0",
                "openalex_found": "1" if openalex_msg else "0",
                "authors_count": str(len(authors)),
                "keywords_count": str(len(keywords)),
                "references_count": str(len(references)),
            }
        )
        time.sleep(0.05)

    write_csv(
        out_dir / "paper.csv",
        [
            "paper_id",
            "title",
            "abstract",
            "keywords",
            "authors",
            "author_affiliations",
            "journal",
            "publication_year",
            "doi",
            "references",
            "times_cited",
            "document_type",
            "language",
            "funding_info",
            "corresponding_author",
            "subject_category",
            "country_region",
            "open_access",
            "full_text_link",
            "case_tag",
        ],
        paper_rows,
    )
    write_csv(
        out_dir / "paper_author.csv",
        [
            "paper_id",
            "author_order",
            "author_name",
            "author_name_std",
            "author_id",
            "orcid",
            "institution_name",
            "institution_name_std",
            "institution_id",
            "country_region",
            "corresponding_author_flag",
            "first_author_flag",
            "last_author_flag",
        ],
        author_rows,
    )
    write_csv(
        out_dir / "paper_keyword.csv",
        [
            "paper_id",
            "keyword",
            "keyword_normalized",
            "keyword_type",
            "keyword_order",
            "language",
            "case_tag",
        ],
        keyword_rows,
    )
    write_csv(
        out_dir / "paper_reference.csv",
        [
            "paper_id",
            "cited_paper_id",
            "cited_title",
            "cited_doi",
            "cited_authors",
            "cited_year",
            "cited_source",
            "match_status",
        ],
        reference_rows,
    )
    write_csv(
        out_dir / "fetch_log.csv",
        [
            "paper_id",
            "seed_title",
            "doi",
            "crossref_found",
            "openalex_found",
            "authors_count",
            "keywords_count",
            "references_count",
        ],
        fetch_log_rows,
    )

    print(f"Imported {len(paper_rows)} papers from {seed_path.name} into {out_dir}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

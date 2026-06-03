import csv
import json
import re
import sys
import time
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
SEED_PATH = ROOT / "文献种子表_首批核心论文.csv"
OUT_PATH = ROOT / "文献种子表_扩展版.csv"
USER_AGENT = "HistoryOfScienceLiteratureTool/1.0 (mailto:local-user@example.com)"

CASE_QUERIES = {
    "graphene": [
        "graphene review",
        "graphene applications",
        "graphene two-dimensional materials",
    ],
    "mRNA": [
        "mRNA vaccines review",
        "mRNA therapeutics",
        "lipid nanoparticles mRNA",
    ],
    "battery": [
        "lithium-ion battery review",
        "battery cathode materials",
        "solid-state battery review",
    ],
    "ai_for_science": [
        "materials informatics review",
        "machine learning materials discovery",
        "computational materials design",
    ],
}


def normalize_text(value: str) -> str:
    return re.sub(r"\s+", " ", (value or "").strip()).lower()


def normalize_doi(value: str) -> str:
    if not value:
        return ""
    value = value.strip().lower()
    value = re.sub(r"^https?://(dx\.)?doi\.org/", "", value)
    return value


def http_get_json(url: str):
    req = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def read_seed_rows(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def build_existing_sets(rows: list[dict[str, str]]) -> tuple[set[str], set[str]]:
    doi_set = set()
    title_set = set()
    for row in rows:
        doi_set.add(normalize_doi(row.get("doi", "")))
        title_set.add(normalize_text(row.get("title", "")))
    return doi_set, title_set


def search_openalex(query: str, per_page: int = 10) -> list[dict]:
    url = (
        "https://api.openalex.org/works?"
        f"search={quote(query)}&filter=has_doi:true,type:article&sort=cited_by_count:desc&per-page={per_page}"
    )
    data = http_get_json(url)
    return data.get("results", [])


def pick_case_year(result: dict) -> str:
    year = result.get("publication_year")
    return str(year) if year else ""


def pick_authors(result: dict) -> str:
    names = []
    for auth in result.get("authorships", [])[:8]:
        author = auth.get("author") or {}
        name = author.get("display_name")
        if name:
            names.append(name)
    return "; ".join(names)


def pick_journal(result: dict) -> str:
    location = result.get("primary_location") or {}
    source = location.get("source") or {}
    return source.get("display_name", "")


def pick_title(result: dict) -> str:
    return result.get("title", "")


def pick_doi(result: dict) -> str:
    doi = result.get("doi", "")
    return normalize_doi(doi)


def infer_seed_type(query: str) -> str:
    q = query.lower()
    if "review" in q:
        return "review"
    if "application" in q:
        return "application"
    if "materials" in q or "design" in q:
        return "platform"
    return "candidate"


def main() -> int:
    seed_rows = read_seed_rows(SEED_PATH)
    existing_doi, existing_title = build_existing_sets(seed_rows)

    next_index = 1
    additions: list[dict[str, str]] = []

    for case_tag, queries in CASE_QUERIES.items():
        local_count = 0
        for query in queries:
            results = search_openalex(query, per_page=8)
            for result in results:
                doi = pick_doi(result)
                title = pick_title(result)
                norm_title = normalize_text(title)
                if not doi and not title:
                    continue
                if doi and doi in existing_doi:
                    continue
                if norm_title and norm_title in existing_title:
                    continue

                paper_id = f"X{next_index:03d}"
                additions.append(
                    {
                        "paper_id": paper_id,
                        "case_tag": case_tag,
                        "seed_type": infer_seed_type(query),
                        "year": pick_case_year(result),
                        "authors": pick_authors(result),
                        "title": title,
                        "journal": pick_journal(result),
                        "doi": doi,
                        "role": f"auto_seed_from_query:{query}",
                        "priority": "3",
                        "source_status": "openalex_auto",
                    }
                )
                if doi:
                    existing_doi.add(doi)
                if norm_title:
                    existing_title.add(norm_title)
                next_index += 1
                local_count += 1
                if local_count >= 8:
                    break
            time.sleep(0.3)
            if local_count >= 8:
                break

    all_rows = seed_rows + additions
    fieldnames = [
        "paper_id",
        "case_tag",
        "seed_type",
        "year",
        "authors",
        "title",
        "journal",
        "doi",
        "role",
        "priority",
        "source_status",
    ]
    with OUT_PATH.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(all_rows)

    print(f"Original seeds: {len(seed_rows)}")
    print(f"Added seeds: {len(additions)}")
    print(f"Expanded seed file: {OUT_PATH}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

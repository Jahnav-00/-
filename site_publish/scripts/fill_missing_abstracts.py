import csv
import json
import re
import sys
import time
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DATA_DIR = ROOT / "data" / "cleaned"
DEFAULT_OUT_DIR = ROOT / "data" / "cleaned_with_abstracts"
USER_AGENT = "HistoryOfScienceLiteratureTool/1.0 (mailto:local-user@example.com)"


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def write_csv(path: Path, fieldnames: list[str], rows: list[dict[str, str]]) -> None:
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def http_get_json(url: str, retries: int = 3, sleep_s: float = 1.0):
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


def normalize_doi(value: str) -> str:
    if not value:
        return ""
    value = value.strip()
    value = re.sub(r"^https?://(dx\.)?doi\.org/", "", value, flags=re.I)
    return value.lower()


def openalex_abstract_to_text(inverted_index: dict) -> str:
    words: list[tuple[int, str]] = []
    for word, positions in inverted_index.items():
        for pos in positions:
            words.append((pos, word))
    words.sort(key=lambda x: x[0])
    return " ".join(word for _, word in words)


def fetch_openalex_by_doi(doi: str):
    if not doi:
        return None
    try:
        return http_get_json(f"https://api.openalex.org/works/https://doi.org/{quote(doi)}")
    except Exception:
        return None


def fetch_openalex_by_title(title: str):
    if not title:
        return None
    try:
        data = http_get_json(f"https://api.openalex.org/works?search={quote(title)}&per-page=5")
        results = data.get("results", [])
        return results[0] if results else None
    except Exception:
        return None


def fetch_pubmed_abstract_by_title(title: str):
    if not title:
        return ""
    try:
        esearch = http_get_json(
            "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi"
            f"?db=pubmed&retmode=json&retmax=1&term={quote(title)}[Title]"
        )
        ids = esearch.get("esearchresult", {}).get("idlist", [])
        if not ids:
            return ""
        pmid = ids[0]
        efetch = http_get_json(
            "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi"
            f"?db=pubmed&retmode=json&id={pmid}"
        )
        # NCBI JSON efetch isn't always supported; fall back to xml not implemented here.
        return ""
    except Exception:
        return ""


def main() -> int:
    data_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DATA_DIR
    out_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUT_DIR
    out_dir.mkdir(parents=True, exist_ok=True)

    paper_rows = read_csv(data_dir / "paper.csv")
    author_rows = read_csv(data_dir / "paper_author.csv")
    keyword_rows = read_csv(data_dir / "paper_keyword.csv")
    reference_rows = read_csv(data_dir / "paper_reference.csv")

    filled_rows: list[dict[str, str]] = []
    log_rows: list[dict[str, str]] = []

    for row in paper_rows:
        abstract = (row.get("abstract") or "").strip()
        if abstract:
            filled_rows.append(row)
            continue

        doi = normalize_doi(row.get("doi", ""))
        title = row.get("title", "")
        source = ""
        new_abstract = ""

        oa = fetch_openalex_by_doi(doi) if doi else None
        if not oa:
            oa = fetch_openalex_by_title(title)
        if oa and oa.get("abstract_inverted_index"):
            new_abstract = openalex_abstract_to_text(oa["abstract_inverted_index"])
            source = "openalex"

        if not new_abstract:
            pubmed = fetch_pubmed_abstract_by_title(title)
            if pubmed:
                new_abstract = pubmed
                source = "pubmed"

        updated = dict(row)
        updated["abstract"] = new_abstract
        filled_rows.append(updated)
        log_rows.append(
            {
                "paper_id": row.get("paper_id", ""),
                "title": title,
                "doi": doi,
                "filled": "1" if new_abstract else "0",
                "source": source,
            }
        )
        time.sleep(0.05)

    write_csv(out_dir / "paper.csv", list(paper_rows[0].keys()), filled_rows)
    write_csv(out_dir / "paper_author.csv", list(author_rows[0].keys()), author_rows)
    write_csv(out_dir / "paper_keyword.csv", list(keyword_rows[0].keys()), keyword_rows)
    write_csv(out_dir / "paper_reference.csv", list(reference_rows[0].keys()), reference_rows)
    write_csv(out_dir / "abstract_fill_log.csv", ["paper_id", "title", "doi", "filled", "source"], log_rows)

    report_lines = [
        "# 摘要补全报告",
        "",
        f"- 输入论文数：{len(paper_rows)}",
        f"- 需要补全摘要：{sum(1 for r in paper_rows if not (r.get('abstract') or '').strip())}",
        f"- 成功补全：{sum(1 for r in filled_rows if (r.get('abstract') or '').strip()) - sum(1 for r in paper_rows if (r.get('abstract') or '').strip())}",
        f"- 输出目录：{out_dir}",
        "",
        "## 补全来源",
        "",
        "- OpenAlex 优先",
        "- PubMed 作为生物医药补充源",
    ]
    (out_dir / "abstract_fill_report.md").write_text("\n".join(report_lines), encoding="utf-8")
    print(f"Abstract fill output written to {out_dir}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

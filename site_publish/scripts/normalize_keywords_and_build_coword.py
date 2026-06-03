import csv
import itertools
import sys
from collections import Counter, defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DATA_DIR = ROOT / "data" / "cleaned"
DEFAULT_OUT_DIR = ROOT / "data" / "coword"


STOPWORDS = {
    "materials science",
    "computer science",
    "chemistry",
    "medicine",
    "biology",
    "physics",
    "engineering",
    "nanotechnology",
    "internal medicine",
    "infectious disease (medical specialty)",
    "systems engineering",
    "electrical engineering",
    "physical chemistry",
    "chemical engineering",
    "risk analysis (engineering)",
    "engineering physics",
    "cell biology",
    "biochemistry",
    "data science",
}


NORMALIZATION_MAP = {
    "battery (electricity)": "battery",
    "lithium (medication)": "lithium",
    "coronavirus disease 2019 (covid-19)": "covid-19",
    "2019-20 coronavirus outbreak": "covid-19",
    "severe acute respiratory syndrome coronavirus 2 (sars-cov-2)": "sars-cov-2",
    "messenger rna": "mrna",
    "immune system": "immunity",
    "betacoronavirus": "coronavirus",
    "coronavirus infections": "coronavirus",
    "sars virus": "sars-cov",
    "battery (electricity)": "battery",
    "machine learning": "machine learning",
    "artificial intelligence": "artificial intelligence",
    "energy storage": "energy storage",
}


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def write_csv(path: Path, fieldnames: list[str], rows: list[dict[str, str]]) -> None:
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def normalize_keyword(keyword: str) -> str:
    kw = (keyword or "").strip().lower()
    if kw in NORMALIZATION_MAP:
        kw = NORMALIZATION_MAP[kw]
    return kw


def keep_keyword(keyword: str) -> bool:
    if not keyword:
        return False
    if keyword in STOPWORDS:
        return False
    if len(keyword) <= 2:
        return False
    return True


def main() -> int:
    data_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DATA_DIR
    out_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUT_DIR
    out_dir.mkdir(parents=True, exist_ok=True)

    paper_rows = read_csv(data_dir / "paper.csv")
    keyword_rows = read_csv(data_dir / "paper_keyword.csv")

    paper_case_map = {r["paper_id"]: r.get("case_tag", "") for r in paper_rows}
    paper_keywords: dict[str, set[str]] = defaultdict(set)
    case_keyword_counter: dict[str, Counter] = defaultdict(Counter)
    global_keyword_counter: Counter = Counter()

    normalized_rows: list[dict[str, str]] = []
    for row in keyword_rows:
        raw_kw = row.get("keyword_normalized", "")
        norm_kw = normalize_keyword(raw_kw)
        if not keep_keyword(norm_kw):
            continue
        paper_id = row.get("paper_id", "")
        case_tag = row.get("case_tag", "") or paper_case_map.get(paper_id, "")
        paper_keywords[paper_id].add(norm_kw)
        case_keyword_counter[case_tag][norm_kw] += 1
        global_keyword_counter[norm_kw] += 1
        normalized_rows.append(
            {
                "paper_id": paper_id,
                "case_tag": case_tag,
                "keyword_raw": raw_kw,
                "keyword_normalized": norm_kw,
            }
        )

    edge_counter: Counter = Counter()
    case_edge_counter: dict[str, Counter] = defaultdict(Counter)
    for paper_id, kw_set in paper_keywords.items():
        case_tag = paper_case_map.get(paper_id, "")
        ordered = sorted(kw_set)
        for a, b in itertools.combinations(ordered, 2):
            key = (a, b)
            edge_counter[key] += 1
            case_edge_counter[case_tag][key] += 1

    node_rows: list[dict[str, str]] = []
    for kw, freq in global_keyword_counter.most_common():
        node_rows.append({"keyword": kw, "frequency": str(freq)})

    edge_rows: list[dict[str, str]] = []
    for (source, target), weight in edge_counter.most_common():
        if weight >= 2:
            edge_rows.append({"source": source, "target": target, "weight": str(weight), "case_tag": "all"})

    case_edge_rows: list[dict[str, str]] = []
    for case_tag, counter in case_edge_counter.items():
        for (source, target), weight in counter.most_common():
            if weight >= 2:
                case_edge_rows.append({"source": source, "target": target, "weight": str(weight), "case_tag": case_tag})

    case_top_rows: list[dict[str, str]] = []
    for case_tag, counter in sorted(case_keyword_counter.items()):
        for keyword, freq in counter.most_common(20):
            case_top_rows.append({"case_tag": case_tag, "keyword": keyword, "frequency": str(freq)})

    write_csv(out_dir / "normalized_keywords.csv", ["paper_id", "case_tag", "keyword_raw", "keyword_normalized"], normalized_rows)
    write_csv(out_dir / "coword_nodes.csv", ["keyword", "frequency"], node_rows)
    write_csv(out_dir / "coword_edges.csv", ["source", "target", "weight", "case_tag"], edge_rows)
    write_csv(out_dir / "coword_edges_by_case.csv", ["source", "target", "weight", "case_tag"], case_edge_rows)
    write_csv(out_dir / "top_keywords_by_case.csv", ["case_tag", "keyword", "frequency"], case_top_rows)

    report_lines: list[str] = []
    report_lines.append("# 关键词归一化与共词网络报告")
    report_lines.append("")
    report_lines.append(f"- 处理论文数：{len(paper_rows)}")
    report_lines.append(f"- 归一化后关键词记录数：{len(normalized_rows)}")
    report_lines.append(f"- 去重后关键词节点数：{len(node_rows)}")
    report_lines.append(f"- 共词边数（权重>=2）：{len(edge_rows)}")
    report_lines.append("")
    report_lines.append("## 全局高频关键词 Top 20")
    report_lines.append("")
    for kw, freq in global_keyword_counter.most_common(20):
        report_lines.append(f"- {kw}: {freq}")
    report_lines.append("")
    report_lines.append("## 分案例高频关键词")
    report_lines.append("")
    for case_tag, counter in sorted(case_keyword_counter.items()):
        report_lines.append(f"### {case_tag}")
        for kw, freq in counter.most_common(10):
            report_lines.append(f"- {kw}: {freq}")
        report_lines.append("")
    report_lines.append("## 最强共词关系 Top 20")
    report_lines.append("")
    for (source, target), weight in edge_counter.most_common(20):
        if weight >= 2:
            report_lines.append(f"- {source} <-> {target}: {weight}")

    (out_dir / "coword_report.md").write_text("\n".join(report_lines), encoding="utf-8")
    print(f"Coword report written to {out_dir / 'coword_report.md'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

import csv
import json
from pathlib import Path

import openpyxl


ROOT = Path(__file__).resolve().parents[1]
XLSX_NAME_PREFIX = "26.04"
OUT_DIR = ROOT / "ai_bio_extracted"


def find_xlsx() -> Path:
    for p in ROOT.iterdir():
        if p.name.startswith(XLSX_NAME_PREFIX) and p.suffix == ".xlsx":
            return p
    raise FileNotFoundError("AI生物学文献整理表未找到")


def infer_domain(ai_type: str, title: str, data_type: str) -> str:
    text = f"{ai_type} {title} {data_type}"
    if any(k in text for k in ["蛋白", "酶", "核糖体", "配体"]):
        return "蛋白质设计与结构生物学"
    if any(k in text for k in ["RNA", "转录本", "增强子", "基因组", "错义突变"]):
        return "基因组学与RNA生物学"
    if any(k in text for k in ["CT", "MRI", "光学相干断层", "超声", "病灶"]):
        return "医学影像与智能诊断"
    if any(k in text for k in ["药物", "BBB", "阿尔茨海默病", "mRNA delivery", "LNP"]):
        return "AI药物发现与递送系统"
    return "AI for Biology"


def infer_key_problem(ai_type: str, function_text: str) -> str:
    text = f"{ai_type}；{function_text}"
    if "从头设计" in text or "设计" in text and "蛋白" in text:
        return "利用生成模型或结构模型进行蛋白质设计与功能重构"
    if "结构预测" in text:
        return "提高蛋白质或RNA结构预测的准确性与泛化能力"
    if "增强子" in text or "启动子" in text:
        return "预测细胞类型特异性调控元件活性并解释序列语法"
    if "疾病" in text or "诊断" in text or "病灶" in text:
        return "利用多模态或影像基础模型提升疾病识别与临床评估"
    if "递送" in text or "LNP" in text or "药物" in text:
        return "通过AI优化药物发现、筛选或递送系统设计"
    return "利用AI模型提升生物医学问题建模、预测与设计能力"


def split_items(text: str) -> list[str]:
    if not text:
        return []
    raw = str(text).replace("；", "、").replace("，", "、").replace(";", "、")
    return [x.strip() for x in raw.split("、") if x and x.strip()]


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    xlsx_path = find_xlsx()
    wb = openpyxl.load_workbook(xlsx_path, data_only=True)
    ws = wb[wb.sheetnames[0]]

    rows = list(ws.iter_rows(values_only=True))
    header = rows[0]
    data_rows = rows[1:]

    extracted_rows = []
    summary_counter = {
        "domain": {},
        "data_type": {},
        "model_architecture": {},
    }

    for row in data_rows:
        if not row or not row[0]:
            continue
        record = dict(zip(header, row))
        ai_type = record.get("AI 模型类型", "") or ""
        data_type = record.get("数据类型", "") or ""
        acquisition = record.get("数据采集方式", "") or ""
        model_name = record.get("模型名称", "") or ""
        architecture = record.get("模型架构", "") or ""
        function_text = record.get("模型功能", "") or ""
        title = record.get("题目（英文）", "") or ""
        journal = record.get("期刊", "") or ""
        doi = record.get("DOI", "") or ""

        domain = infer_domain(ai_type, title, data_type)
        key_problem = infer_key_problem(ai_type, function_text)
        data_items = split_items(data_type)
        method_items = split_items(model_name) + split_items(architecture)

        extracted_rows.append(
            {
                "序号": record.get("序号", ""),
                "领域": domain,
                "AI模型类型": ai_type,
                "关键问题": key_problem,
                "数据类型": data_type,
                "数据采集方式": acquisition,
                "模型名称": model_name,
                "模型架构": architecture,
                "算法与方法": "；".join(method_items),
                "模型功能": function_text,
                "题目（英文）": title,
                "期刊": journal,
                "DOI": doi,
            }
        )

        summary_counter["domain"][domain] = summary_counter["domain"].get(domain, 0) + 1
        for item in data_items:
            summary_counter["data_type"][item] = summary_counter["data_type"].get(item, 0) + 1
        for item in method_items:
            summary_counter["model_architecture"][item] = summary_counter["model_architecture"].get(item, 0) + 1

    csv_path = OUT_DIR / "ai_bio_literature_structured.csv"
    with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "序号",
                "领域",
                "AI模型类型",
                "关键问题",
                "数据类型",
                "数据采集方式",
                "模型名称",
                "模型架构",
                "算法与方法",
                "模型功能",
                "题目（英文）",
                "期刊",
                "DOI",
            ],
        )
        writer.writeheader()
        writer.writerows(extracted_rows)

    (OUT_DIR / "ai_bio_literature_summary.json").write_text(
        json.dumps(summary_counter, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    lines = [
        "# AI生物学文献挖掘结果概览",
        "",
        f"- 文献数：{len(extracted_rows)}",
        "",
        "## 领域分布",
        "",
    ]
    for k, v in sorted(summary_counter["domain"].items(), key=lambda x: x[1], reverse=True):
        lines.append(f"- {k}: {v}")
    lines.extend(["", "## 主要观察", ""])
    lines.append("- 文献主要集中于蛋白质设计与结构生物学、基因组学与RNA生物学、医学影像与智能诊断、AI药物发现与递送系统四类方向。")
    lines.append("- 数据对象从蛋白质序列、RNA转录本、增强子序列、医学影像到药代与递送系统数据，呈现明显的多模态趋势。")
    lines.append("- 算法上既包括 AlphaFold2、ProteinMPNN、Mamba、Transformer、深度对比学习等专用模型，也出现 foundation model、多目标优化和生成式设计等平台化方法。")
    lines.append("- 关键问题主要集中在结构预测、功能设计、疾病识别、药物筛选与递送优化等方向。")

    (OUT_DIR / "ai_bio_literature_overview.md").write_text("\n".join(lines), encoding="utf-8")
    print(f"written: {csv_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

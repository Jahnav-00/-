import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_CHART_DIR = ROOT / "data" / "charts"
DEFAULT_OUT_DIR = ROOT / "data" / "figures"


def main() -> int:
    import pandas as pd
    import matplotlib.pyplot as plt
    import seaborn as sns
    import networkx as nx

    chart_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_CHART_DIR
    out_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUT_DIR
    out_dir.mkdir(parents=True, exist_ok=True)

    sns.set_theme(style="whitegrid")

    year_df = pd.read_csv(chart_dir / "chart_year_trends.csv")
    kw_df = pd.read_csv(chart_dir / "chart_top_keywords.csv")
    inst_df = pd.read_csv(chart_dir / "chart_top_institutions.csv")
    plt.figure(figsize=(10, 6))
    for case, group in year_df.groupby("case_tag"):
        group = group.sort_values("year")
        plt.plot(group["year"], group["paper_count"], marker="o", linewidth=2, label=case)
    plt.title("Publication Trends by Case")
    plt.xlabel("Year")
    plt.ylabel("Paper Count")
    plt.legend()
    plt.tight_layout()
    plt.savefig(out_dir / "figure_1_year_trends.png", dpi=200)
    plt.close()

    cases = list(kw_df["case_tag"].drop_duplicates())
    fig, axes = plt.subplots(len(cases), 1, figsize=(10, 4 * len(cases)))
    if len(cases) == 1:
        axes = [axes]
    for ax, case in zip(axes, cases):
        sub = kw_df[kw_df["case_tag"] == case].sort_values("frequency", ascending=True).tail(10)
        ax.barh(sub["keyword"], sub["frequency"], color="#4C78A8")
        ax.set_title(f"Top Keywords: {case}")
        ax.set_xlabel("Frequency")
        ax.set_ylabel("")
    plt.tight_layout()
    plt.savefig(out_dir / "figure_2_top_keywords.png", dpi=200)
    plt.close()

    fig, axes = plt.subplots(len(cases), 1, figsize=(10, 4 * len(cases)))
    if len(cases) == 1:
        axes = [axes]
    for ax, case in zip(axes, cases):
        sub = inst_df[inst_df["case_tag"] == case].sort_values("paper_count", ascending=True).tail(10)
        ax.barh(sub["institution_name"], sub["paper_count"], color="#F58518")
        ax.set_title(f"Top Institutions: {case}")
        ax.set_xlabel("Paper Count")
        ax.set_ylabel("")
    plt.tight_layout()
    plt.savefig(out_dir / "figure_3_top_institutions.png", dpi=200)
    plt.close()

    print(f"Figures written to {out_dir}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

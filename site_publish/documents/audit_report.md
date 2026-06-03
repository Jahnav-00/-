# 文献数据质检与基础统计报告

## 一、总体规模

- 论文数：56
- 作者关系数：1576
- 关键词关系数：1281
- 引文关系数：3462

## 二、质量检查

- 摘要缺失：25 (44.6%)
- DOI 缺失：0 (0.0%)
- 期刊缺失：0 (0.0%)
- 年份缺失：0 (0.0%)

## 三、案例分布

- graphene: 14
- mRNA: 14
- battery: 14
- ai_for_science: 14

## 四、年份分布

- 2020: 8
- 2013: 5
- 2014: 5
- 2005: 3
- 2012: 3
- 2011: 3
- 2021: 3
- 2009: 3
- 2015: 3
- 2004: 2
- 2018: 2
- 2001: 2
- 2017: 2
- 2008: 2
- 2016: 2

## 五、期刊分布

- Nature: 8
- Science: 5
- Nature Materials: 2
- Nature Reviews Drug Discovery: 2
- New England Journal of Medicine: 2
- Nature Communications: 2
- Nature Reviews Materials: 2
- Nature Chemistry: 2
- The Lancet: 2
- Genome biology: 2
- Nature Photonics: 1
- Immunity: 1
- Nature Biotechnology: 1
- Materials Research Bulletin: 1
- Journal of the American Chemical Society: 1

## 六、高被引论文 Top 10

- [G01] Electric Field Effect in Atomically Thin Carbon Films | 2004 | cited=65873 | case=graphene
- [X025] NIH Image to ImageJ: 25 years of image analysis | 2012 | cited=64503 | case=ai_for_science
- [X026] limma powers differential expression analyses for RNA-sequencing and microarray studies | 2015 | cited=42547 | case=ai_for_science
- [G04] The rise of graphene | 2007 | cited=39337 | case=graphene
- [X027] Standards and guidelines for the interpretation of sequence variants: a joint consensus recommendation of the American College of Medical Genetics and Genomics and the Association for Molecular Pathology | 2015 | cited=31759 | case=ai_for_science
- [X001] The electronic properties of graphene | 2009 | cited=24506 | case=graphene
- [X028] phyloseq: An R Package for Reproducible Interactive Analysis and Graphics of Microbiome Census Data | 2013 | cited=22193 | case=ai_for_science
- [G02] Two-dimensional gas of massless Dirac fermions in graphene | 2005 | cited=21385 | case=graphene
- [B03] Issues and challenges facing rechargeable lithium batteries | 2001 | cited=20575 | case=battery
- [X029] Grey Wolf Optimizer | 2014 | cited=18120 | case=ai_for_science

## 七、作者与机构

- 去重后作者数：1552
- 去重后机构数：324

### 高频作者 Top 10

- Kostya S. Novoselov: 5
- A. K. Geǐm: 5
- John B. Goodenough: 4
- I. V. Grigorieva: 3
- Drew Weissman: 3
- С. В. Морозов: 2
- Da Jiang: 2
- S. V. Dubonos: 2
- А. А. Firsov: 2
- J. M. Tarascon: 2

### 高频机构 Top 10

- University of Oxford: 49
- University of California, San Francisco: 45
- University of Maryland, Baltimore: 37
- Gladstone Institutes: 33
- Centre National de la Recherche Scientifique: 20
- Harvard University: 19
- University of London: 19
- Institute for Health Metrics and Evaluation: 19
- La Jolla Institute for Immunology: 17
- University of Manchester: 15

## 八、高频关键词 Top 20

- materials science: 46
- nanotechnology: 41
- computer science: 38
- chemistry: 26
- biology: 25
- medicine: 25
- graphene: 24
- battery (electricity): 18
- physics: 17
- lithium (medication): 16
- virology: 14
- engineering: 14
- data science: 14
- internal medicine: 13
- immunology: 12
- computational biology: 12
- coronavirus disease 2019 (covid-19): 12
- electrochemistry: 12
- energy storage: 12
- infectious disease (medical specialty): 11

## 九、分案例汇总

- ai_for_science: papers=14, authors=290, keywords=304, references=1006
- battery: papers=14, authors=83, keywords=354, references=729
- graphene: papers=14, authors=66, keywords=300, references=946
- mRNA: papers=14, authors=1137, keywords=323, references=781

## 十、下一步建议

- 优先补摘要缺失论文，保证主题分析质量。
- 对 paper_reference.csv 中仅含 OpenAlex ID 的引文做二次补全。
- 对作者名和机构名做标准化归并，提升网络分析准确度。
- 在当前 56 篇基础上，按案例继续扩到 100-300 篇。
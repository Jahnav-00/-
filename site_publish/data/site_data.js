window.SCIENCE_HISTORY_SITE_DATA = {
  "overview": {
    "title": "重大科学与技术领域形成、演化与社会影响",
    "subtitle": "围绕“科学发现—技术突破—产业转化—社会影响”的全链条研究汇总站点",
    "status": "已汇总论文、数据、图表与 AI 生物学文献提取结果",
    "metrics": [
      {
        "label": "扩展导入文献",
        "value": 56,
        "note": "来自 OpenAlex / Crossref 的真实元数据"
      },
      {
        "label": "清洗后核心样本",
        "value": 43,
        "note": "用于当前分析与图表输出"
      },
      {
        "label": "AI 生物学文献",
        "value": 14,
        "note": "来自 2026 年 4 月整理表与配套 PDF"
      },
      {
        "label": "现成图表",
        "value": 7,
        "note": "可直接用于论文插图与网站展示"
      }
    ]
  },
  "framework": {
    "chain": [
      {
        "stage": "科学发现",
        "focus": "识别概念萌芽、标志性论文、关键实验平台与知识聚集过程。"
      },
      {
        "stage": "技术突破",
        "focus": "分析论文到专利、原型、平台与工程路线的关键转换节点。"
      },
      {
        "stage": "产业转化",
        "focus": "追踪企业进入、标准化、规模化制造与市场采纳的时间滞后。"
      },
      {
        "stage": "社会影响",
        "focus": "评估健康、能源、环境、治理与公共认知层面的综合效应。"
      }
    ],
    "questions": [
      "新兴科学领域如何形成并进入快速发展阶段？",
      "基础研究、技术突破与产业化之间如何耦合？",
      "不同创新驱动力会塑造出哪些差异化演化路径？",
      "科学共同体结构如何影响重大创新的出现与扩散？",
      "大数据时代是否正在形成新的科学演化规律？"
    ],
    "methods": [
      "NLP 与主题识别",
      "知识图谱与实体链接",
      "合作网络 / 共词网络 / 引文网络",
      "时间序列与阶段识别",
      "多尺度评价与案例比较"
    ]
  },
  "innovationModes": [
    {
      "name": "科学突破驱动型",
      "case": "石墨烯",
      "summary": "由基础科学关键发现迅速带动领域扩张，知识核心高度集中，后续向器件和应用外溢。"
    },
    {
      "name": "平台积累 + 事件加速型",
      "case": "mRNA",
      "summary": "长期平台技术积累在外部公共事件触发下快速跨越基础研究与社会应用之间的门槛。"
    },
    {
      "name": "长期工程演化型",
      "case": "锂电",
      "summary": "依靠材料、工艺、供应链和产业体系的持续迭代，沿稳定技术轨道渐进演化。"
    },
    {
      "name": "平台与算法驱动型",
      "case": "AI for Science / 计算材料设计",
      "summary": "数据、算力和算法平台改变科学发现机制，推动跨学科共同体和基础设施重组。"
    }
  ],
  "caseProfiles": [
    {
      "case_tag": "ai_for_science",
      "label": "AI for Science / 计算材料设计",
      "mode": "平台与算法驱动型",
      "period": "2013-2023",
      "summary": "以 Materials Project、材料信息学和深度学习为轴心，展现数据平台如何重塑科研组织方式。",
      "papers": 14,
      "authors": 290,
      "keywords": 304,
      "references": 1006,
      "timeline": [
        {
          "year": 2013,
          "paper_count": 1
        },
        {
          "year": 2016,
          "paper_count": 1
        },
        {
          "year": 2017,
          "paper_count": 1
        },
        {
          "year": 2018,
          "paper_count": 1
        },
        {
          "year": 2019,
          "paper_count": 1
        },
        {
          "year": 2020,
          "paper_count": 1
        },
        {
          "year": 2023,
          "paper_count": 1
        }
      ]
    },
    {
      "case_tag": "battery",
      "label": "锂电",
      "mode": "长期工程演化型",
      "period": "1976-2020",
      "summary": "围绕正极材料、电化学性能和工程化瓶颈持续推进，体现长周期产业化演化。",
      "papers": 14,
      "authors": 83,
      "keywords": 354,
      "references": 729,
      "timeline": [
        {
          "year": 1976,
          "paper_count": 1
        },
        {
          "year": 1980,
          "paper_count": 1
        },
        {
          "year": 1997,
          "paper_count": 1
        },
        {
          "year": 2001,
          "paper_count": 1
        },
        {
          "year": 2009,
          "paper_count": 1
        },
        {
          "year": 2011,
          "paper_count": 1
        },
        {
          "year": 2013,
          "paper_count": 1
        },
        {
          "year": 2014,
          "paper_count": 2
        },
        {
          "year": 2020,
          "paper_count": 2
        }
      ]
    },
    {
      "case_tag": "graphene",
      "label": "石墨烯",
      "mode": "科学突破驱动型",
      "period": "2004-2013",
      "summary": "从单层石墨烯发现、Dirac 费米子行为到光电子应用，体现基础科学迅速拉动知识扩张的路径。",
      "papers": 14,
      "authors": 66,
      "keywords": 300,
      "references": 946,
      "timeline": [
        {
          "year": 2004,
          "paper_count": 1
        },
        {
          "year": 2005,
          "paper_count": 2
        },
        {
          "year": 2007,
          "paper_count": 1
        },
        {
          "year": 2008,
          "paper_count": 1
        },
        {
          "year": 2009,
          "paper_count": 2
        },
        {
          "year": 2010,
          "paper_count": 1
        },
        {
          "year": 2011,
          "paper_count": 1
        },
        {
          "year": 2012,
          "paper_count": 1
        },
        {
          "year": 2013,
          "paper_count": 2
        }
      ]
    },
    {
      "case_tag": "mRNA",
      "label": "mRNA",
      "mode": "平台积累 + 事件加速型",
      "period": "2005-2021",
      "summary": "从核苷修饰与体内递送到疫苗临床与公共卫生扩散，平台成熟后在外部事件中爆发。",
      "papers": 14,
      "authors": 1137,
      "keywords": 323,
      "references": 781,
      "timeline": [
        {
          "year": 2005,
          "paper_count": 1
        },
        {
          "year": 2011,
          "paper_count": 1
        },
        {
          "year": 2014,
          "paper_count": 1
        },
        {
          "year": 2015,
          "paper_count": 1
        },
        {
          "year": 2016,
          "paper_count": 1
        },
        {
          "year": 2018,
          "paper_count": 1
        },
        {
          "year": 2020,
          "paper_count": 4
        },
        {
          "year": 2021,
          "paper_count": 3
        }
      ]
    }
  ],
  "chartData": {
    "caseLabels": {
      "ai_for_science": "AI for Science / 计算材料设计",
      "battery": "锂电",
      "graphene": "石墨烯",
      "mRNA": "mRNA"
    },
    "yearTrends": [
      {
        "case_tag": "ai_for_science",
        "year": 2013,
        "value": 1,
        "label": "2013"
      },
      {
        "case_tag": "ai_for_science",
        "year": 2016,
        "value": 1,
        "label": "2016"
      },
      {
        "case_tag": "ai_for_science",
        "year": 2017,
        "value": 1,
        "label": "2017"
      },
      {
        "case_tag": "ai_for_science",
        "year": 2018,
        "value": 1,
        "label": "2018"
      },
      {
        "case_tag": "ai_for_science",
        "year": 2019,
        "value": 1,
        "label": "2019"
      },
      {
        "case_tag": "ai_for_science",
        "year": 2020,
        "value": 1,
        "label": "2020"
      },
      {
        "case_tag": "ai_for_science",
        "year": 2023,
        "value": 1,
        "label": "2023"
      },
      {
        "case_tag": "battery",
        "year": 1976,
        "value": 1,
        "label": "1976"
      },
      {
        "case_tag": "battery",
        "year": 1980,
        "value": 1,
        "label": "1980"
      },
      {
        "case_tag": "battery",
        "year": 1997,
        "value": 1,
        "label": "1997"
      },
      {
        "case_tag": "battery",
        "year": 2001,
        "value": 1,
        "label": "2001"
      },
      {
        "case_tag": "battery",
        "year": 2009,
        "value": 1,
        "label": "2009"
      },
      {
        "case_tag": "battery",
        "year": 2011,
        "value": 1,
        "label": "2011"
      },
      {
        "case_tag": "battery",
        "year": 2013,
        "value": 1,
        "label": "2013"
      },
      {
        "case_tag": "battery",
        "year": 2014,
        "value": 2,
        "label": "2014"
      },
      {
        "case_tag": "battery",
        "year": 2020,
        "value": 2,
        "label": "2020"
      },
      {
        "case_tag": "graphene",
        "year": 2004,
        "value": 1,
        "label": "2004"
      },
      {
        "case_tag": "graphene",
        "year": 2005,
        "value": 2,
        "label": "2005"
      },
      {
        "case_tag": "graphene",
        "year": 2007,
        "value": 1,
        "label": "2007"
      },
      {
        "case_tag": "graphene",
        "year": 2008,
        "value": 1,
        "label": "2008"
      },
      {
        "case_tag": "graphene",
        "year": 2009,
        "value": 2,
        "label": "2009"
      },
      {
        "case_tag": "graphene",
        "year": 2010,
        "value": 1,
        "label": "2010"
      },
      {
        "case_tag": "graphene",
        "year": 2011,
        "value": 1,
        "label": "2011"
      },
      {
        "case_tag": "graphene",
        "year": 2012,
        "value": 1,
        "label": "2012"
      },
      {
        "case_tag": "graphene",
        "year": 2013,
        "value": 2,
        "label": "2013"
      },
      {
        "case_tag": "mRNA",
        "year": 2005,
        "value": 1,
        "label": "2005"
      },
      {
        "case_tag": "mRNA",
        "year": 2011,
        "value": 1,
        "label": "2011"
      },
      {
        "case_tag": "mRNA",
        "year": 2014,
        "value": 1,
        "label": "2014"
      },
      {
        "case_tag": "mRNA",
        "year": 2015,
        "value": 1,
        "label": "2015"
      },
      {
        "case_tag": "mRNA",
        "year": 2016,
        "value": 1,
        "label": "2016"
      },
      {
        "case_tag": "mRNA",
        "year": 2018,
        "value": 1,
        "label": "2018"
      },
      {
        "case_tag": "mRNA",
        "year": 2020,
        "value": 4,
        "label": "2020"
      },
      {
        "case_tag": "mRNA",
        "year": 2021,
        "value": 3,
        "label": "2021"
      }
    ],
    "topKeywords": [
      {
        "case_tag": "ai_for_science",
        "rank": 1,
        "label": "artificial intelligence",
        "value": 8
      },
      {
        "case_tag": "ai_for_science",
        "rank": 2,
        "label": "manufacturing engineering",
        "value": 4
      },
      {
        "case_tag": "ai_for_science",
        "rank": 3,
        "label": "machine learning",
        "value": 4
      },
      {
        "case_tag": "ai_for_science",
        "rank": 4,
        "label": "mathematics",
        "value": 3
      },
      {
        "case_tag": "ai_for_science",
        "rank": 5,
        "label": "materials processing",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 6,
        "label": "informatics",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 7,
        "label": "domain (mathematical analysis)",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 8,
        "label": "fingerprint (computing)",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 9,
        "label": "property (philosophy)",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 10,
        "label": "materials informatics",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 11,
        "label": "computation",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 12,
        "label": "software deployment",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 13,
        "label": "pace",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 14,
        "label": "automation",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 15,
        "label": "robotics",
        "value": 2
      },
      {
        "case_tag": "battery",
        "rank": 1,
        "label": "lithium",
        "value": 16
      },
      {
        "case_tag": "battery",
        "rank": 2,
        "label": "battery",
        "value": 16
      },
      {
        "case_tag": "battery",
        "rank": 3,
        "label": "cathode",
        "value": 10
      },
      {
        "case_tag": "battery",
        "rank": 4,
        "label": "energy storage",
        "value": 10
      },
      {
        "case_tag": "battery",
        "rank": 5,
        "label": "electrochemistry",
        "value": 9
      },
      {
        "case_tag": "battery",
        "rank": 6,
        "label": "electrode",
        "value": 8
      },
      {
        "case_tag": "battery",
        "rank": 7,
        "label": "anode",
        "value": 7
      },
      {
        "case_tag": "battery",
        "rank": 8,
        "label": "energy density",
        "value": 6
      },
      {
        "case_tag": "battery",
        "rank": 9,
        "label": "power (physics)",
        "value": 5
      },
      {
        "case_tag": "battery",
        "rank": 10,
        "label": "inorganic chemistry",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 11,
        "label": "voltage",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 12,
        "label": "electrolyte",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 13,
        "label": "ion",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 14,
        "label": "renewable energy",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 15,
        "label": "intercalation (chemistry)",
        "value": 3
      },
      {
        "case_tag": "graphene",
        "rank": 1,
        "label": "graphene",
        "value": 24
      },
      {
        "case_tag": "graphene",
        "rank": 2,
        "label": "quantum mechanics",
        "value": 8
      },
      {
        "case_tag": "graphene",
        "rank": 3,
        "label": "optoelectronics",
        "value": 7
      },
      {
        "case_tag": "graphene",
        "rank": 4,
        "label": "condensed matter physics",
        "value": 6
      },
      {
        "case_tag": "graphene",
        "rank": 5,
        "label": "band gap",
        "value": 6
      },
      {
        "case_tag": "graphene",
        "rank": 6,
        "label": "composite material",
        "value": 5
      },
      {
        "case_tag": "graphene",
        "rank": 7,
        "label": "electron",
        "value": 5
      },
      {
        "case_tag": "graphene",
        "rank": 8,
        "label": "graphene nanoribbons",
        "value": 5
      },
      {
        "case_tag": "graphene",
        "rank": 9,
        "label": "carbon fibers",
        "value": 4
      },
      {
        "case_tag": "graphene",
        "rank": 10,
        "label": "dirac (video compression format)",
        "value": 4
      },
      {
        "case_tag": "graphene",
        "rank": 11,
        "label": "quantum hall effect",
        "value": 4
      },
      {
        "case_tag": "graphene",
        "rank": 12,
        "label": "monolayer",
        "value": 4
      },
      {
        "case_tag": "graphene",
        "rank": 13,
        "label": "semiconductor",
        "value": 4
      },
      {
        "case_tag": "graphene",
        "rank": 14,
        "label": "transistor",
        "value": 3
      },
      {
        "case_tag": "graphene",
        "rank": 15,
        "label": "chemical physics",
        "value": 3
      },
      {
        "case_tag": "mRNA",
        "rank": 1,
        "label": "covid-19",
        "value": 19
      },
      {
        "case_tag": "mRNA",
        "rank": 2,
        "label": "immunology",
        "value": 12
      },
      {
        "case_tag": "mRNA",
        "rank": 3,
        "label": "virology",
        "value": 12
      },
      {
        "case_tag": "mRNA",
        "rank": 4,
        "label": "coronavirus",
        "value": 11
      },
      {
        "case_tag": "mRNA",
        "rank": 5,
        "label": "sars-cov-2",
        "value": 9
      },
      {
        "case_tag": "mRNA",
        "rank": 6,
        "label": "immunity",
        "value": 7
      },
      {
        "case_tag": "mRNA",
        "rank": 7,
        "label": "pandemic",
        "value": 7
      },
      {
        "case_tag": "mRNA",
        "rank": 8,
        "label": "gene",
        "value": 6
      },
      {
        "case_tag": "mRNA",
        "rank": 9,
        "label": "mrna",
        "value": 6
      },
      {
        "case_tag": "mRNA",
        "rank": 10,
        "label": "outbreak",
        "value": 6
      },
      {
        "case_tag": "mRNA",
        "rank": 11,
        "label": "immunotherapy",
        "value": 5
      },
      {
        "case_tag": "mRNA",
        "rank": 12,
        "label": "disease",
        "value": 5
      },
      {
        "case_tag": "mRNA",
        "rank": 13,
        "label": "computational biology",
        "value": 4
      },
      {
        "case_tag": "mRNA",
        "rank": 14,
        "label": "sars-cov",
        "value": 4
      },
      {
        "case_tag": "mRNA",
        "rank": 15,
        "label": "tumor-infiltrating lymphocytes",
        "value": 4
      }
    ],
    "topAuthors": [
      {
        "case_tag": "ai_for_science",
        "rank": 1,
        "label": "Kristin A. Persson",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 2,
        "label": "Muratahan Aykol",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 3,
        "label": "Anubhav Jain",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 4,
        "label": "Shyue Ping Ong",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 5,
        "label": "Geoffroy Hautier",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 6,
        "label": "Wei Chen",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 7,
        "label": "William D. Richards",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 8,
        "label": "Stephen Dacek",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 9,
        "label": "Shreyas Cholia",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 10,
        "label": "Dan Gunter",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 11,
        "label": "David Skinner",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 12,
        "label": "Gerbrand Ceder",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 13,
        "label": "Rampi Ramprasad",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 14,
        "label": "Rohit Batra",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 15,
        "label": "Ghanshyam Pilania",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 1,
        "label": "John B. Goodenough",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 2,
        "label": "J. M. Tarascon",
        "value": 2
      },
      {
        "case_tag": "battery",
        "rank": 3,
        "label": "M. Stanley Whittingham",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 4,
        "label": "Koichi Mizushima",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 5,
        "label": "P. C. Jones",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 6,
        "label": "Philip J. Wiseman",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 7,
        "label": "Michel Armand",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 8,
        "label": "Kyu‐Sung Park",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 9,
        "label": "Jing Xie",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 10,
        "label": "Yi‐Chun Lu",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 11,
        "label": "Clare P. Grey",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 12,
        "label": "David S. Hall",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 13,
        "label": "Bruce Dunn",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 14,
        "label": "Haresh Kamath",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 15,
        "label": "Jean‐Marie Tarascon",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 1,
        "label": "Kostya S. Novoselov",
        "value": 5
      },
      {
        "case_tag": "graphene",
        "rank": 2,
        "label": "A. K. Geǐm",
        "value": 5
      },
      {
        "case_tag": "graphene",
        "rank": 3,
        "label": "I. V. Grigorieva",
        "value": 3
      },
      {
        "case_tag": "graphene",
        "rank": 4,
        "label": "С. В. Морозов",
        "value": 2
      },
      {
        "case_tag": "graphene",
        "rank": 5,
        "label": "Da Jiang",
        "value": 2
      },
      {
        "case_tag": "graphene",
        "rank": 6,
        "label": "S. V. Dubonos",
        "value": 2
      },
      {
        "case_tag": "graphene",
        "rank": 7,
        "label": "А. А. Firsov",
        "value": 2
      },
      {
        "case_tag": "graphene",
        "rank": 8,
        "label": "Y. Zhang",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 9,
        "label": "M. I. Katsnelson",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 10,
        "label": "Yuanbo Zhang",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 11,
        "label": "Yan‐Wen Tan",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 12,
        "label": "H. L. Störmer",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 13,
        "label": "Philip Kim",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 14,
        "label": "Francesco Bonaccorso",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 15,
        "label": "Zhongyuan Sun",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 1,
        "label": "Drew Weissman",
        "value": 3
      },
      {
        "case_tag": "mRNA",
        "rank": 2,
        "label": "Shuo Feng",
        "value": 2
      },
      {
        "case_tag": "mRNA",
        "rank": 3,
        "label": "Katalin Karikó",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 4,
        "label": "Michael Buckstein",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 5,
        "label": "Houping Ni",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 6,
        "label": "Michael Kormann",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 7,
        "label": "Günther Hasenpusch",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 8,
        "label": "Manish K. Aneja",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 9,
        "label": "Gabriela Nica",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 10,
        "label": "Andreas W. Flemmer",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 11,
        "label": "Susanne Herber-Jonat",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 12,
        "label": "Marceline Huppmann",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 13,
        "label": "Lauren E. Mays",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 14,
        "label": "Marta Illenyi",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 15,
        "label": "Andrea Schams",
        "value": 1
      }
    ],
    "topInstitutions": [
      {
        "case_tag": "ai_for_science",
        "rank": 1,
        "label": "Lawrence Berkeley National Laboratory",
        "value": 9
      },
      {
        "case_tag": "ai_for_science",
        "rank": 2,
        "label": "Harvard University",
        "value": 7
      },
      {
        "case_tag": "ai_for_science",
        "rank": 3,
        "label": "Google (United States)",
        "value": 6
      },
      {
        "case_tag": "ai_for_science",
        "rank": 4,
        "label": "Massachusetts Institute of Technology",
        "value": 5
      },
      {
        "case_tag": "ai_for_science",
        "rank": 5,
        "label": "University of Connecticut",
        "value": 4
      },
      {
        "case_tag": "ai_for_science",
        "rank": 6,
        "label": "RELX Group (Netherlands)",
        "value": 4
      },
      {
        "case_tag": "ai_for_science",
        "rank": 7,
        "label": "University of Oxford",
        "value": 4
      },
      {
        "case_tag": "ai_for_science",
        "rank": 8,
        "label": "Leiden University Medical Center",
        "value": 4
      },
      {
        "case_tag": "ai_for_science",
        "rank": 9,
        "label": "Leiden University",
        "value": 3
      },
      {
        "case_tag": "ai_for_science",
        "rank": 10,
        "label": "Vrije Universiteit Amsterdam",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 11,
        "label": "Dutch Institute for Healthcare Improvement",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 12,
        "label": "Erasmus MC",
        "value": 2
      },
      {
        "case_tag": "ai_for_science",
        "rank": 13,
        "label": "Fritz Haber Institute of the Max Planck Society",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 14,
        "label": "Toyota Research Institute",
        "value": 1
      },
      {
        "case_tag": "ai_for_science",
        "rank": 15,
        "label": "Secretaría de Energía",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 1,
        "label": "The University of Texas at Austin",
        "value": 7
      },
      {
        "case_tag": "battery",
        "rank": 2,
        "label": "University of Oxford",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 3,
        "label": "Georgia Institute of Technology",
        "value": 4
      },
      {
        "case_tag": "battery",
        "rank": 4,
        "label": "Chinese University of Hong Kong",
        "value": 2
      },
      {
        "case_tag": "battery",
        "rank": 5,
        "label": "University of Cambridge",
        "value": 2
      },
      {
        "case_tag": "battery",
        "rank": 6,
        "label": "ExxonMobil (United States)",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 7,
        "label": "Laboratoire de Réactivité et Chimie des Solides",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 8,
        "label": "Université de Montréal",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 9,
        "label": "University of California, Los Angeles",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 10,
        "label": "Electric Power Research Institute",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 11,
        "label": "Collège de France",
        "value": 1
      },
      {
        "case_tag": "battery",
        "rank": 12,
        "label": "Centre National de la Recherche Scientifique",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 1,
        "label": "University of Manchester",
        "value": 14
      },
      {
        "case_tag": "graphene",
        "rank": 2,
        "label": "University of California, Riverside",
        "value": 7
      },
      {
        "case_tag": "graphene",
        "rank": 3,
        "label": "Institute of Microelectronics Technology and High Purity Materials",
        "value": 6
      },
      {
        "case_tag": "graphene",
        "rank": 4,
        "label": "Boston University",
        "value": 5
      },
      {
        "case_tag": "graphene",
        "rank": 5,
        "label": "École Polytechnique Fédérale de Lausanne",
        "value": 5
      },
      {
        "case_tag": "graphene",
        "rank": 6,
        "label": "University of Cambridge",
        "value": 4
      },
      {
        "case_tag": "graphene",
        "rank": 7,
        "label": "Columbia University",
        "value": 2
      },
      {
        "case_tag": "graphene",
        "rank": 8,
        "label": "National University of Singapore",
        "value": 2
      },
      {
        "case_tag": "graphene",
        "rank": 9,
        "label": "Radboud University Nijmegen",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 10,
        "label": "Manchester School of Architecture",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 11,
        "label": "Lancaster University",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 12,
        "label": "Texas Instruments (United States)",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 13,
        "label": "AstraZeneca (United Kingdom)",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 14,
        "label": "Robert Bosch (Germany)",
        "value": 1
      },
      {
        "case_tag": "graphene",
        "rank": 15,
        "label": "Samsung (South Korea)",
        "value": 1
      },
      {
        "case_tag": "mRNA",
        "rank": 1,
        "label": "University of Maryland, Baltimore",
        "value": 37
      },
      {
        "case_tag": "mRNA",
        "rank": 2,
        "label": "University of Oxford",
        "value": 35
      },
      {
        "case_tag": "mRNA",
        "rank": 3,
        "label": "University of London",
        "value": 19
      },
      {
        "case_tag": "mRNA",
        "rank": 4,
        "label": "La Jolla Institute for Immunology",
        "value": 17
      },
      {
        "case_tag": "mRNA",
        "rank": 5,
        "label": "Ludwig-Maximilians-Universität München",
        "value": 12
      },
      {
        "case_tag": "mRNA",
        "rank": 6,
        "label": "SUNY Upstate Medical University",
        "value": 12
      },
      {
        "case_tag": "mRNA",
        "rank": 7,
        "label": "Charité - Universitätsmedizin Berlin",
        "value": 10
      },
      {
        "case_tag": "mRNA",
        "rank": 8,
        "label": "Institut de Recherche Vaccinale",
        "value": 9
      },
      {
        "case_tag": "mRNA",
        "rank": 9,
        "label": "University of Pennsylvania",
        "value": 8
      },
      {
        "case_tag": "mRNA",
        "rank": 10,
        "label": "Johns Hopkins University",
        "value": 8
      },
      {
        "case_tag": "mRNA",
        "rank": 11,
        "label": "University of the Witwatersrand",
        "value": 7
      },
      {
        "case_tag": "mRNA",
        "rank": 12,
        "label": "Dana-Farber Cancer Institute",
        "value": 6
      },
      {
        "case_tag": "mRNA",
        "rank": 13,
        "label": "UCL Biomedical Research Centre",
        "value": 6
      },
      {
        "case_tag": "mRNA",
        "rank": 14,
        "label": "Universität der Bundeswehr München",
        "value": 5
      },
      {
        "case_tag": "mRNA",
        "rank": 15,
        "label": "Brigham and Women's Hospital",
        "value": 5
      }
    ]
  },
  "aiBio": {
    "domains": [
      {
        "name": "医学影像与智能诊断",
        "count": 5
      },
      {
        "name": "蛋白质设计与结构生物学",
        "count": 4
      },
      {
        "name": "基因组学与RNA生物学",
        "count": 4
      },
      {
        "name": "AI药物发现与递送系统",
        "count": 1
      }
    ],
    "journals": [
      {
        "name": "Nature Biomedical Engineering",
        "count": 6
      },
      {
        "name": "Nature Methods",
        "count": 3
      },
      {
        "name": "Nature Biotechnology",
        "count": 2
      },
      {
        "name": "Science",
        "count": 1
      },
      {
        "name": "Nature Cancer",
        "count": 1
      },
      {
        "name": "Nature Machine Intelligence",
        "count": 1
      }
    ],
    "papers": [
      {
        "index": "1",
        "domain": "蛋白质设计与结构生物学",
        "ai_type": "生物酶从头设计",
        "problem": "利用生成模型或结构模型进行蛋白质设计与功能重构",
        "data_type": "蛋白质序列、核糖体相关蛋白、蛋白结构预测数据、细胞功能实验数据",
        "method": "ESM2+MSATransformer+ProteiinMPNN+AlphaFold2；生成式蛋白设计模型 + 深度学习结构预测模型组合",
        "model": "ESM2+MSATransformer+ProteiinMPNN+AlphaFold2",
        "journal": "Science",
        "doi": "10.1126/science.aeb5171",
        "title": "Toward life with a 19–amino acid alphabet through generative artificial intelligence design"
      },
      {
        "index": "2",
        "domain": "蛋白质设计与结构生物学",
        "ai_type": "蛋白质结构预测",
        "problem": "提高蛋白质或RNA结构预测的准确性与泛化能力",
        "data_type": "蛋白质序列、cryo-EM、cryo-ET、X-ray crystallography实验结构数据",
        "method": "ROCKET；AlphaFold2增强模型",
        "model": "ROCKET",
        "journal": "Nature Methods",
        "doi": "10.1038/s41592-026-03047-4",
        "title": "AlphaFold as a prior: experimental structure determination conditioned on a pretrained neural network"
      },
      {
        "index": "3",
        "domain": "基因组学与RNA生物学",
        "ai_type": "基因启动子增强子活性预测",
        "problem": "预测细胞类型特异性调控元件活性并解释序列语法",
        "data_type": "scATAC-seq染色质可及性数据、基因组序列、天然与合成增强子序列",
        "method": "CREsted；序列型深度学习工具包；包含数据预处理；模型训练；增强子语法解释和合成增强子设计模块",
        "model": "CREsted",
        "journal": "Nature Methods",
        "doi": "10.1038/s41592-026-03057-2",
        "title": "CREsted: modeling genomic and synthetic cell-type-specific enhancers across tissues and species"
      },
      {
        "index": "4",
        "domain": "基因组学与RNA生物学",
        "ai_type": "RNA结构预测",
        "problem": "提高蛋白质或RNA结构预测的准确性与泛化能力",
        "data_type": "成熟RNA转录本序列、剪接异构体、同源基因转录本",
        "method": "Orthrus；Mamba架构RNA foundation model",
        "model": "Orthrus",
        "journal": "Nature Methods",
        "doi": "10.1038/s41592-026-03064-3",
        "title": "Orthrus: toward evolutionary and functional RNA foundation models"
      },
      {
        "index": "5",
        "domain": "蛋白质设计与结构生物学",
        "ai_type": "指定配体的蛋白质从头设计",
        "problem": "利用生成模型或结构模型进行蛋白质设计与功能重构",
        "data_type": "蛋白质序列、结构、配体结合域、生物传感器实验响应数据",
        "method": "RIFdock + LigandMPNN + AlphaFold2；扩散模型+图神经网络+消息传递神经网络",
        "model": "RIFdock + LigandMPNN + AlphaFold2",
        "journal": "Nature Biotechnology",
        "doi": "10.1038/s41587-026-03081-9",
        "title": "Artificial allosteric protein switches with machine-learning-designed receptors"
      },
      {
        "index": "6",
        "domain": "AI药物发现与递送系统",
        "ai_type": "多元数据用于临床疾病诊断预后",
        "problem": "利用多模态或影像基础模型提升疾病识别与临床评估",
        "data_type": "小分子化学结构、ADMET性质、BBB通透性、自噬活性、AD疾病模型数据",
        "method": "DeepDrugDiscovery；机器学习/深度学习ADMET和BBB通透性预测模块",
        "model": "DeepDrugDiscovery",
        "journal": "Nature Biomedical Engineering",
        "doi": "10.1038/s41551-026-01667-x",
        "title": "DeepDrugDiscovery identifies blood–brain barrier permeable autophagy enhancers for Alzheimer’s disease"
      },
      {
        "index": "7",
        "domain": "蛋白质设计与结构生物学",
        "ai_type": "蛋白质生化性质预测（除互作之外）",
        "problem": "利用多模态或影像基础模型提升疾病识别与临床评估",
        "data_type": "错义突变、蛋白语言模型特征、蛋白互作网络、蛋白结构域、医学知识图谱、电子健康记录、临床表型",
        "method": "PheMART；深度对比学习",
        "model": "PheMART",
        "journal": "Nature Biomedical Engineering",
        "doi": "10.1038/s41551-026-01636-4",
        "title": "Phenotypic prediction of missense variants via deep contrastive learning"
      },
      {
        "index": "8",
        "domain": "医学影像与智能诊断",
        "ai_type": "多元数据用于临床疾病诊断预后",
        "problem": "利用多模态或影像基础模型提升疾病识别与临床评估",
        "data_type": "乳腺超声图像、乳腺结构与病理特征影像数据",
        "method": "BUSGen；深度学习；基础生成模型",
        "model": "BUSGen",
        "journal": "Nature Biomedical Engineering",
        "doi": "10.1038/s41551-026-01639-1",
        "title": "A foundation generative model for breast ultrasound image analysis"
      },
      {
        "index": "9",
        "domain": "医学影像与智能诊断",
        "ai_type": "多元数据用于临床疾病诊断预后",
        "problem": "利用多模态或影像基础模型提升疾病识别与临床评估",
        "data_type": "胸部CT影像、肺结节图像、病理确诊标签",
        "method": "DeepFAN；图卷积网络（GCN）",
        "model": "DeepFAN",
        "journal": "Nature Cancer",
        "doi": "10.1038/s43018-026-01147-w",
        "title": "DeepFAN, a transformer-based model for human–artificial intelligence collaborative assessment of incidental pulmonary nodules in CT scans: a multireader, multicase trial"
      },
      {
        "index": "10",
        "domain": "医学影像与智能诊断",
        "ai_type": "多元数据用于临床疾病诊断预后",
        "problem": "利用多模态或影像基础模型提升疾病识别与临床评估",
        "data_type": "头颅CT三维影像",
        "method": "FM-HCT；深度学习模型",
        "model": "FM-HCT",
        "journal": "Nature Biomedical Engineering",
        "doi": "10.1038/s41551-026-01668-w",
        "title": "3D foundation model for generalizable disease detection in head computed tomography"
      },
      {
        "index": "11",
        "domain": "医学影像与智能诊断",
        "ai_type": "多元数据用于临床疾病诊断预后",
        "problem": "利用多模态或影像基础模型提升疾病识别与临床评估",
        "data_type": "四维fMRI体数据、脑功能影像时间序列",
        "method": "NeuroSTORM；时空优化与表征建模",
        "model": "NeuroSTORM",
        "journal": "Nature Biomedical Engineering",
        "doi": "10.1038/s41551-026-01666-y",
        "title": "Towards a general-purpose foundation model for functional MRI analysis"
      },
      {
        "index": "12",
        "domain": "医学影像与智能诊断",
        "ai_type": "多元数据用于临床疾病诊断预后",
        "problem": "利用多模态或影像基础模型提升疾病识别与临床评估",
        "data_type": "3D OCT体数据、2D en face图像、红外眼底图像、眼底自发荧光图像",
        "method": "OCTCube-M / OCTCube / OCTCube-IR / OCTCube-EF；COEP多模态对比学习",
        "model": "OCTCube-M / OCTCube / OCTCube-IR / OCTCube-EF",
        "journal": "Nature Biomedical Engineering",
        "doi": "10.1038/s41551-026-01662-2",
        "title": "A three-dimensional multi-modal foundation model for optical coherence tomography"
      },
      {
        "index": "13",
        "domain": "基因组学与RNA生物学",
        "ai_type": "难以归属",
        "problem": "通过AI优化药物发现、筛选或递送系统设计",
        "data_type": "可电离脂质结构、脂质物理化学描述符、细胞类型分辨转染数据、mRNA递送效率数据",
        "method": "MOLEA；基于图的深度学习系统",
        "model": "MOLEA",
        "journal": "Nature Biotechnology",
        "doi": "10.1038/s41587-026-03109-0",
        "title": "A multiobjective AI model for LNP engineering enhances tissue-selective mRNA delivery"
      },
      {
        "index": "14",
        "domain": "基因组学与RNA生物学",
        "ai_type": "RNA结构预测",
        "problem": "提高蛋白质或RNA结构预测的准确性与泛化能力",
        "data_type": "RNA序列、MSA多序列比对、RNA二级结构、RNA 3D结构基准数据",
        "method": "trRosettaRNA2；基于深度学习的端到端方法",
        "model": "trRosettaRNA2",
        "journal": "Nature Machine Intelligence",
        "doi": "10.1038/s42256-026-01223-x",
        "title": "Predicting RNA 3D structure and conformers using a pre-trained secondary structure model and structure-aware attention"
      }
    ]
  },
  "documents": [
    {
      "title": "论文带引用版（Markdown）",
      "path": "./documents/重大科学与技术领域形成演化与社会影响研究_论文带引用版.md",
      "tag": "主文稿",
      "description": "当前最适合继续扩写与修改的论文版本，已包含参考文献。"
    },
    {
      "title": "论文带引用版（Word）",
      "path": "./documents/重大科学与技术领域形成演化与社会影响研究_论文带引用版.docx",
      "tag": "主文稿",
      "description": "便于直接交付或继续格式化排版的 Word 版本。"
    },
    {
      "title": "文献综述初稿",
      "path": "./documents/重大科学与技术领域形成演化与社会影响研究_文献综述初稿.md",
      "tag": "综述",
      "description": "聚焦科学演化、创新扩散与方法论的综述草稿。"
    },
    {
      "title": "下一步工作清单",
      "path": "./documents/重大科学与技术领域形成演化与社会影响研究_下一步工作清单.md",
      "tag": "计划",
      "description": "后续扩展案例、补文献与完善指标体系的任务清单。"
    },
    {
      "title": "参考文献与检索方向",
      "path": "./documents/重大科学与技术领域形成演化与社会影响研究_参考文献与检索方向.md",
      "tag": "检索",
      "description": "种子文献之外的理论脉络和检索建议。"
    },
    {
      "title": "真实文献数据导入说明",
      "path": "./documents/真实文献数据导入说明.md",
      "tag": "数据流程",
      "description": "OpenAlex / Crossref 导入、扩展与复跑方式说明。"
    },
    {
      "title": "四个主案例核心论文名单",
      "path": "./documents/四个主案例_首批核心论文名单.md",
      "tag": "案例",
      "description": "四个主案例的核心种子文献与用途说明。"
    },
    {
      "title": "AI 生物学结构化文献表",
      "path": "./documents/ai_bio_literature_structured.csv",
      "tag": "AI 生物学",
      "description": "14 篇 AI 生物学论文的领域、问题、数据和算法结构化结果。"
    },
    {
      "title": "扩展导入审计报告",
      "path": "./documents/audit_report.md",
      "tag": "数据质检",
      "description": "56 篇扩展导入文献的总体规模与质量检查结果。"
    },
    {
      "title": "清洗后数据分析报告",
      "path": "./documents/analysis_report.md",
      "tag": "分析",
      "description": "43 篇清洗样本的案例分布、高频关键词和作者机构概览。"
    }
  ],
  "dataAssets": [
    {
      "title": "paper.csv",
      "path": "./datasets/paper.csv",
      "description": "清洗后的论文主表，用于时间、期刊、标题与摘要层面的分析。"
    },
    {
      "title": "paper_author.csv",
      "path": "./datasets/paper_author.csv",
      "description": "作者与机构关系表，用于共同体和人才结构研究。"
    },
    {
      "title": "paper_keyword.csv",
      "path": "./datasets/paper_keyword.csv",
      "description": "关键词主表，用于共词网络与主题聚类。"
    },
    {
      "title": "paper_reference.csv",
      "path": "./datasets/paper_reference.csv",
      "description": "引文关系表，用于主路径分析和知识扩散研究。"
    },
    {
      "title": "normalized_keywords.csv",
      "path": "./datasets/normalized_keywords.csv",
      "description": "关键词归一化结果，适合继续做主题和网络计算。"
    },
    {
      "title": "coword_edges.csv",
      "path": "./datasets/coword_edges.csv",
      "description": "共词网络边表，可直接导入 Gephi、NetworkX 等工具。"
    }
  ],
  "figures": [
    {
      "title": "四案例年度演化趋势",
      "path": "./figures/figure_1_year_trends.png",
      "description": "比较四个主案例在不同年份的论文分布与演化节奏。"
    },
    {
      "title": "四案例高频关键词",
      "path": "./figures/figure_2_top_keywords.png",
      "description": "展示各案例的知识核心与主导问题域。"
    },
    {
      "title": "核心机构分布",
      "path": "./figures/figure_3_top_institutions.png",
      "description": "用于观察不同案例的机构集中度与共同体结构。"
    },
    {
      "title": "AI for Science 共词网络",
      "path": "./figures/figure_coword_ai_for_science.png",
      "description": "算法、平台、数据与材料信息学之间的关系结构。"
    },
    {
      "title": "锂电共词网络",
      "path": "./figures/figure_coword_battery.png",
      "description": "围绕电化学、正极材料与储能的长期工程主题。"
    },
    {
      "title": "石墨烯共词网络",
      "path": "./figures/figure_coword_graphene.png",
      "description": "基础物理、二维材料与光电子应用之间的连接。"
    },
    {
      "title": "mRNA 共词网络",
      "path": "./figures/figure_coword_mRNA.png",
      "description": "平台技术、免疫机制与公共卫生问题牵引的知识聚集。"
    }
  ],
  "tools": [
    {
      "name": "tools/extract_literature.py",
      "path": "./scripts/extract_literature.py",
      "purpose": "按 DOI / 标题抓取文献元数据并生成结构化 CSV。"
    },
    {
      "name": "tools/expand_seed_from_openalex.py",
      "path": "./scripts/expand_seed_from_openalex.py",
      "purpose": "基于 OpenAlex 从种子文献向外扩展同领域文献池。"
    },
    {
      "name": "tools/fill_missing_abstracts.py",
      "path": "./scripts/fill_missing_abstracts.py",
      "purpose": "补摘要缺失，改善主题建模和文本分析的可用性。"
    },
    {
      "name": "tools/normalize_keywords_and_build_coword.py",
      "path": "./scripts/normalize_keywords_and_build_coword.py",
      "purpose": "标准化关键词并构建共词网络。"
    },
    {
      "name": "tools/render_charts.py",
      "path": "./scripts/render_charts.py",
      "purpose": "把分析结果渲染为论文可用图表。"
    },
    {
      "name": "tools/extract_ai_bio_literature.py",
      "path": "./scripts/extract_ai_bio_literature.py",
      "purpose": "从 AI 生物学整理表中提取领域、问题、数据和算法信息。"
    }
  ],
  "nextSteps": [
    "补齐摘要与全文层数据，增强主题模型和引文主路径分析。",
    "继续扩展专利、企业、人才和政策表，补上全链条数据层。",
    "把四个主案例从文献级分析推进到“论文—专利—企业—市场”的链式网络。",
    "对 AI 生物学 14 篇文献继续做 PDF 级抽取，补摘要、实验规模和模型细节。",
    "如需对外展示，可进一步接入搜索、图谱交互和在线图表组件。"
  ]
};

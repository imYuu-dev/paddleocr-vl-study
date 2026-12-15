# -*- coding: utf-8 -*-
"""V5 Part 0 Prerequisite Modules (m0a, m0b): OCR Basics, Evolution, PaddleOCR Ecosystem, and Paper Setup."""
from build_v4_helpers import p, note, table, sec, jump_box, slides_meta


def _exp_fig(src, title, caption):
    return (
        '<figure class="paper-figure">'
        f'<button type="button" class="zoom-image" data-zoom="{src}" data-caption="{title} · {caption}">'
        f'<img src="{src}" alt="{title}" loading="lazy"><span>放大查看 ↗</span></button>'
        f'<figcaption><b>{title}</b>　{caption}</figcaption></figure>'
    )


def build_prereq():
    out = {}

    # ---------------- M0a: OCR Basics & Evolution ----------------
    out["m0a"] = {
        "id": "m0a",
        "num": "01",
        "part": "零基础前导篇 · OCR 与体系",
        "shortTitle": "OCR 基础与技术演进",
        "duration": "约 8 分钟",
        "ppt": "新版 P01–P03、P05",
        "pptIs": "P01–P03、P05",
        "pptMl": "P01（前导补齐）",
        "slides": [1, 2, 3, 5],
        "slidesIs": slides_meta("is", [1, 2, 3, 5]),
        "slidesMl": slides_meta("ml", [1]),
        "title": "OCR 究竟是什么？从认出单行字到读懂整页文档的演进",
        "lead": "没有做过计算机视觉的同学常以为 OCR 是把图片直接变成文字。这节用实验室真机跑出的真实检测框，一步步带你分清“找字的位置”和“认框里的字”，再看清 OCR 为什么一步步走向视觉语言模型。",
        "goal": "能向零基础同学讲清文本检测与文本识别的分工，并用四阶段演进说清每代方法解决了什么问题、又留下了什么瓶颈。",
        "sections": [
            sec(
                "一、先破除误区：OCR 不是“图片直接变文字”，而是分步协作",
                note("<b>30 秒名词与看图速查：</b><b>OCR</b> = 让电脑从图片里认字；<b>文本检测</b> = 先拿荧光笔圈出每行字的位置框；<b>文本识别</b> = 把裁出的单行小图翻译成文字串；<b>VLM（视觉语言模型）</b> = 同时能看图和按文字指令回答的多模态模型。", "30 秒名词与看图速查"),
                p("<b>OCR（Optical Character Recognition，光学字符识别）</b>的目标是把图片里的文字转成计算机可以搜索、编辑的文本。但计算机拿到一张照片或扫描件时，看到的并不是汉字或字母，而是一大堆红绿蓝像素数字。"),
                p("因此，现代通用 OCR 通常把任务拆成前后衔接的五个动作：<b>原始图片 → 文本检测（找到每一行字在哪里，画框）→ 按框裁剪成细长小图 → 文本识别（把单行像素翻译成字符）→ 输出带坐标的文字行</b>。"),
                '<div class="process-strip"><div><b>① 原始图片</b><span>RGB 像素矩阵</span></div><i>→</i><div><b>② 文本检测</b><span>框出每行文字位置</span></div><i>→</i><div><b>③ 裁剪 + 识别</b><span>单行图读成字符</span></div><i>→</i><div><b>④ 文本行输出</b><span>零散纯文字串</span></div></div>',
                p("下面三张图不是画出来的示意图，而是本次实验室 RTX 3090 运行普通文字识别模型 <code>PP-OCRv5</code> 处理公开论文首页时的真实步骤产物："),
                _exp_fig("assets/experiment/crops/ocr_demo_orig.jpg", "步骤 1 · 原始输入图像局部", "计算机只看到像素亮度与颜色分布，还不知道哪里是文字、哪里是空白。"),
                _exp_fig("assets/experiment/crops/ocr_demo_det.jpg", "步骤 2 · 文本检测输出（真实绿框）", "检测模型先像荧光笔一样把每一行文字圈出来，输出四点坐标；此时模型还不知道框里写了什么字。"),
                _exp_fig("assets/experiment/crops/ocr_demo_line.jpg", "步骤 3 · 按框裁剪单行 → 识别为字符串", "裁出第一行标题后交给识别模块，输出 \"Boosting Document Parsing Effi ciency and Performance\"。"),
                note("<b>一句话分清两者分工：</b>文本检测（Text Detection）负责回答“文字在哪里”，文本识别（Text Recognition）负责回答“框里写了什么”。普通 OCR 做到这里就结束了，交出的只是一行行彼此独立的文字，并不知道哪行属于表格、左右两栏谁先读。", "零基础核心概念"),
            ),
            sec(
                "二、OCR 技术的四阶段演进：每解决一个难题，就会撞上下一个瓶颈",
                p("很多同学以为 AI 发展就是不断把模型堆大，其实 OCR 几十年的演进非常务实——每代技术都瞄准上一代最痛的短板，一步步从“认单个字”走向“理解整页复杂文档”："),
                table(
                    ["演进阶段", "代表思路", "解决了什么问题？", "留下的核心难题"],
                    [
                        ["① 传统规则与手工特征 OCR", "二值化、投影切字、手工纹理特征加浅层分类器", "实现干净白纸印刷体单栏文档的自动录入", "遇到阴影、弯曲、粘连字体或复杂排版极易失效"],
                        ["② 深度学习检测 + 识别", "DBNet 等检测文字行 + CRNN / SVTR 等识别字符", "自然场景、倾斜牌照、多语种与低质图片认字很稳", "仍停留在单行文字粒度，没有整页版面与公式表格结构"],
                        ["③ 版面分析 + 多模型串联", "布局检测 + OCR + 表格识别 + 公式识别拼流水线", "初步具备整页文档转 Markdown 的结构化能力", "模块多、接口脆弱，前一级漏框或错类会一路放大"],
                        ["④ 视觉语言模型（VLM）", "视觉编码器 + 语言模型按统一语义接口理解整页", "复杂公式、合并表格与跨语种理解能力大幅跃升", "整页高清输入视觉 Token 激增，算力重且长页易乱序"],
                    ],
                ),
                jump_box("#m1", "接着去 M1：看为什么“字全认对了，整页照样可能是错文档”", "想立刻用真实双栏页面体会普通 OCR 和完整文档解析的差距？"),
            ),
        ],
        "takeaway": "普通 OCR 由“文本检测找框 + 裁剪 + 文本识别读字”组成，只交付零散文本行；OCR 演进的主线是从单字、单行走向整页结构与语义理解。",
        "talk": "新版 P03 指着真实论文页眉的三步图，用“荧光笔圈行再剪纸认字”讲清检测和识别的分工；P05 顺着四列讲清每代解决了什么、留下什么瓶颈，自然引出下一节 PaddleOCR 家族布局。",
        "practice": "不看页面，用 45 秒向没接触过计算机视觉的同学解释：文本检测和文本识别有什么区别？为什么普通 OCR 不能直接拿来解析复杂论文？",
        "refs": ["本次实验室 RTX 3090 运行 PP-OCRv5 真实检测与识别产物（样本 01）", "CVPR 2026 正文 §1–2 技术背景综述"],
        "rehearsalRubric": [
            "能用大白话说清原始图片 → 文本检测 → 裁剪 → 文本识别 → 输出文本的流程。",
            "能准确区分文本检测（找位置）与文本识别（认字符）的职责。",
            "能概括 OCR 从传统规则到深度学习、多模块串联、再到 VLM 的演进动因。",
            "能点明普通 OCR 止步于零散文本行，无法直接恢复整页结构和阅读顺序。",
        ],
        "bridge": "理清了 OCR 基础和演进脉络，下一节 M0-2 我们先认全百度开源的 PaddleOCR 家族，再正式引出这篇 CVPR 2026 论文。",
        "quiz": [
            {
                "q": "在标准通用 OCR 流程里，文本检测（Text Detection）与文本识别（Text Recognition）的正确分工是？",
                "opts": [
                    "文本检测直接输出整页 Markdown，文本识别只负责排版",
                    "文本检测先框出每行文字在图中的位置坐标，裁剪后再由文本识别把像素读成字符",
                    "两者完全一样，只是不同论文的不同叫法",
                ],
                "a": 1,
                "why": "检测模块负责定位文字区域（画框），识别模块只看裁出的单行小图把图像像素翻译成字符序列，二者前后协作。",
                "wrongReasons": [
                    "普通文本检测只输出坐标框，不负责生成结构化 Markdown。",
                    "",
                    "检测输出位置坐标，识别输出字符内容，职责完全不同。",
                ],
            },
            {
                "q": "从“版面分析 + 多模型串联”演进到“视觉语言模型（VLM）文档解析”时，新引入的主要挑战是？",
                "opts": [
                    "VLM 完全看不懂数学公式和表格",
                    "整页高分辨率直接输入会产生大量视觉 Token，计算开销大且长文档容易乱序",
                    "VLM 只能识别英文，无法扩展到多语言",
                ],
                "a": 1,
                "why": "通用 VLM 语义理解很强，但直接吞整页高清图会让视觉输入长度暴涨、算力成本高，且密集页自回归生成容易错序或重复。",
                "wrongReasons": [
                    "VLM 恰恰在复杂公式与表格语义理解上显著优于传统串联。",
                    "",
                    "例如本文 PaddleOCR-VL-0.9B 支持 109 种语言，多语言并非 VLM 的天生瓶颈。",
                ],
            },
        ],
    }

    # ---------------- M0b: PaddleOCR Ecosystem & Paper Identity ----------------
    out["m0b"] = {
        "id": "m0b",
        "num": "02",
        "part": "零基础前导篇 · OCR 与体系",
        "shortTitle": "PaddleOCR 体系与论文立题",
        "duration": "约 8 分钟",
        "ppt": "新版 P06–P07",
        "pptIs": "P06–P07",
        "pptMl": "P01（体系补齐）",
        "slides": [6, 7],
        "slidesIs": slides_meta("is", [6, 7]),
        "slidesMl": slides_meta("ml", [1]),
        "title": "PaddleOCR 是什么？理清产品能力体系与本文研究边界",
        "lead": "很多初学者把 PP-OCRv5、PP-Structure 和 PaddleOCR-VL 当成“新版淘汰旧版”的单线升级，其实它们面向不同任务、并行互补。这节按官方资料把名称、时间线和 CVPR 2026 论文正式立题一次讲清楚。",
        "goal": "能准确区分 PaddleOCR、PP-OCR、PP-Structure、PP-OCRv5、PaddleOCR-VL 与 PaddleOCR-VL-0.9B 的关系，并清晰说出 CVPR 2026 论文标题与三项核心贡献。",
        "sections": [
            sec(
                "一、一张表分清 PaddleOCR 家族的 6 个常见名字（非单线替代！）",
                p("<b>PaddleOCR</b> 是百度飞桨开源的 OCR 与文档智能工具体系（2020 年起持续演进，2025 年中推出 <b>PaddleOCR 3.0</b> 统一架构，对应技术报告 <code>arXiv:2507.05595</code>）。它下面并行维护着面向不同场景的能力线，绝不是“出了新名字就把旧模型全淘汰”："),
                table(
                    ["名称", "所属角色与官方时间线", "核心解决什么任务？", "能力边界（不擅长什么）"],
                    [
                        ["<b>PaddleOCR</b>", "顶层开源平台与工具套件（2020 起，2025 年中升级 3.0）", "统一封装文字识别、版面结构化与多模态文档解析", "它是整个开源生态总称，不是某一个具体模型权重"],
                        ["<b>PP-OCR 系列</b>", "轻量文字识别线（2020–2022 推出 PP-OCR / v2 / v3）", "端到端轻量文字检测与单行字符识别，部署门槛极低", "只负责认出文字行，不管整页阅读顺序和表格结构"],
                        ["<b>PP-OCRv5</b>", "PP-OCR 线主力版本（2025 年中随 3.0 推出，含 mobile/server 档）", "极速多语种文字行检测与识别，适合票据、喷码与自然场景", "遇到复杂跨栏论文和合并单元格大表会输出散碎文字行"],
                        ["<b>PP-Structure 系列</b>", "传统多模块文档线（PP-Structure / V2 → 2025 年中 V3）", "组合布局、OCR、表格、公式等独立小模型还原文档结构", "多模块串联易产生误差传递；本文也用 V3 辅助生成伪标注初稿"],
                        ["<b>PaddleOCR-VL</b>", "视觉语言文档解析系统（2025 年 10 月开源原版 v1，arXiv:2510.14528）", "粗到细架构 + 紧凑 VLM，专攻复杂多语言整页文档高精度解析", "原生单页解码需秒级，不适配产线毫秒级在线喷码检测（注：2026 年 1 月官方已演进出 v1.5）"],
                        ["<b>PaddleOCR-VL-0.9B</b>", "PaddleOCR-VL 内部的细阶段识别组件（0.9B 参数）", "接收裁剪区域图与类别指令，输出正文、LaTeX、OTSL 表格与图表数据", "只是识别组件，不包含粗阶段布局与排序模型 PP-DocLayoutV2 的参数"],
                    ],
                ),
                note("<b>答辩必防混淆点：</b>第一，PP-OCRv5 和 PaddleOCR-VL 是面向不同任务的平行工具，前者重高速文字行提取，后者重复杂整页结构化；第二，PaddleOCR-VL 是整套系统，PaddleOCR-VL-0.9B 只是里面的细读模型。", "官方体系核实"),
            ),
            sec(
                "二、正式认识这篇 CVPR 2026 论文：标题、作者与核心贡献",
                p("本次精读的对象是百度与西安交通大学团队发表在 <b>CVPR 2026</b>（pp. 16655–16665）的正式论文：<i>Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing</i>（直译：通过「粗到细」视觉处理，同步提升文档解析的效率与精度）。"),
                table(
                    ["易混项", "准确表述（核对自 paper.pdf 与公开检索）"],
                    [
                        ["CVPR 2026 正式标题", "Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing（突出“粗到细”方法论）"],
                        ["arXiv 技术报告标题", "PaddleOCR-VL: Boosting Multilingual Document Parsing via a 0.9B Ultra-Compact Vision-Language Model（arXiv:2510.14528，突出开源系统与 0.9B）"],
                        ["三项核心贡献", "① 架构解耦：粗阶段定框/分类/排序，细阶段 0.9B 按指令细读；② 0.9B 小模型在主评测以 92.62 超过 72B 通用大模型，支持 109 语种与消费级单卡部署；③ 3,000 万级自动伪标注、精修过滤与难例定向合成数据管线。"],
                    ],
                ),
                jump_box("#m1", "进入核心精读 M1：为什么 OCR 不等于文档解析 & 三条旧路线局限", "背景和家族关系全部理清，现在正式拆解这篇论文解决的具体问题！"),
            ),
        ],
        "takeaway": "PaddleOCR 下属 PP-OCR（通用认字）、PP-Structure（传统多模块文档）与 PaddleOCR-VL（视觉语言文档解析）三条并行能力线；PaddleOCR-VL-0.9B 仅指系统内的细阶段识别模型。",
        "talk": "新版 P06 用“顶层平台 + 三条平行分支”讲清家族分工，重点纠偏“单线替代”误区并区分系统名和 0.9B 组件；P07 正式亮出 CVPR 2026 标题与三项核心贡献，顺滑切入 P08 现有路线瓶颈。",
        "practice": "合上网页，用 60 秒回答：PP-OCRv5、PP-StructureV3、PaddleOCR-VL 和 PaddleOCR-VL-0.9B 四个名字分别指什么？为什么不能把它们画成单线升级图？",
        "refs": ["PaddlePaddle/PaddleOCR 官方仓库与升级说明文档", "PaddleOCR 3.0 技术报告（arXiv:2507.05595）", "CVPR 2026 正文 p.1 与 arXiv:2510.14528"],
        "rehearsalRubric": [
            "能准确说出 PaddleOCR 平台与 PP-OCR / PP-Structure / PaddleOCR-VL 三条线的分工关系。",
            "能明确区分 PaddleOCR-VL（完整系统）与 PaddleOCR-VL-0.9B（细阶段识别组件）。",
            "能区分 CVPR 2026 正式论文标题与 arXiv 技术报告标题。",
            "能概括本文在架构解耦、0.9B 紧凑能力与数据提纯上的三项核心贡献。",
        ],
        "bridge": "理清家族体系和论文立题后，接下来进入 M1，结合真实双栏页面彻底看懂“为什么字全认对了仍可能解析失败”，以及现有三条文档解析路线的具体局限。",
        "quiz": [
            {
                "q": "关于 PaddleOCR 生态中 PP-OCRv5、PP-StructureV3 与 PaddleOCR-VL 的关系，最准确的说法是？",
                "opts": [
                    "PaddleOCR-VL 发布后已经完全取代 PP-OCRv5，所有高速场景都应直接换用 0.9B VLM",
                    "它们是 PaddleOCR 平台下分工不同的能力线：PP-OCRv5 主打高速文字行提取，PP-StructureV3 是多模块串联方案，PaddleOCR-VL 专注复杂整页 VLM 解析",
                    "这三个名字指的其实是完全同一个模型权重",
                ],
                "a": 1,
                "why": "三条能力线面向不同的精度、结构与速度边界，并行互补而非单线替代（例如高速喷码仍需轻量 PP-OCR 思路）。",
                "wrongReasons": [
                    "0.9B 自回归 VLM 原生单页耗时秒级，无法直接替代毫秒级高速单行 OCR。",
                    "",
                    "三者在模型架构、输出格式和适用场景上都有明显差异。",
                ],
            },
            {
                "q": "以下关于名称对应关系的说法，哪一项是严谨准确的？",
                "opts": [
                    "PaddleOCR-VL-0.9B 包含了布局检测网络 PP-DocLayoutV2 和识别模型的全部参数",
                    "PaddleOCR-VL 指整套两阶段文档解析系统，而 PaddleOCR-VL-0.9B 仅指细阶段负责内容识别的视觉语言模型组件",
                    "CVPR 2026 正式论文标题与 arXiv 报告标题完全一字不差",
                ],
                "a": 1,
                "why": "整套系统由粗阶段布局排序模块（论文称 VRFM，官方 v1 为 PP-DocLayoutV2）和细阶段 PaddleOCR-VL-0.9B 组成，0.9B 不含布局网络参数。",
                "wrongReasons": [
                    "0.9B 仅指右侧识别 VLM，不含左侧布局与排序模块。",
                    "",
                    "CVPR 正式标题强调 Coarse-to-Fine Visual Processing，arXiv 报告标题主打 PaddleOCR-VL 与 0.9B。",
                ],
            },
        ],
    }

    return out

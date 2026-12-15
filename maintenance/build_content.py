# -*- coding: utf-8 -*-
"""Build the 14 PaddleOCR-VL lessons and the two presentation guides."""
import json
import sys
from pathlib import Path
from bs4 import BeautifulSoup

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))

from build_v5_prereq import build_prereq
from build_v6_lessons import revise_lessons, revise_slide_guide
from build_v4_m1_m4 import build_m1_m4
from build_v4_m5_m8 import build_m5_m8
from build_v4_m9_m10 import build_m9_m10
from build_v4_m11_m12 import build_m11_m12

base_modules = json.loads((ROOT / "maintenance/base-modules.json").read_text(encoding="utf-8"))

# Preserve V3.1 M1–M9 quiz explanations & wrongReasons (exact original option indices kept for localStorage compatibility)
v31_quiz_explanations = {
    "m1": [
        "表格得把每个值放回正确的行和列。双栏文章还得把各段按顺序接起来。只认对字，解决不了这两件事。",
        "这篇论文要恢复整页的内容和版面关系，方便后续重建。字符提取只读取文字，摘要则会省掉原文细节。",
        "先找出需要精细处理的范围，再把裁图交给识别器。这样可以少处理空白，同时保留区域内的小字和公式。",
    ],
    "m2": [
        "正文 §1 讨论的是页面面积。39.3% 指 PPT 中有效视觉区域占页面面积的比例。",
        "空白留在识别器的输入里，也会占图像块的位置。先定位可以少送一些这类区域。",
        "如果第一步漏了表格，识别器就拿不到那块图。筛掉无关区域的同时，要尽量找全有效内容。",
    ],
    "m3": [
        "裁图程序用框找到原图里的像素，再按类别选任务指令。阅读顺序等识别结束后用于拼回整页。",
        "0.9B 包括区域识别模型里的视觉编码器、Projector 和语言模型。VRFM 的参数不计入这个数字。",
    ],
    "m4": [
        "table 标签表示找到了表格区域。要知道里面有哪些行、列和单元格，还要识别裁图。",
        "例如区域被分成公式，系统就可以给识别模型发公式指令。看到类别之后才知道该用哪种任务。",
    ],
    "m5": [
        "左右栏的上段可能一样高。只按高度排，左栏上段后面就可能接了右栏。正确的路径要看区域之间的关系。",
        "Pointer Network 比较成对区域的先后，再由后处理得到整页排列。每块写了什么留给识别模型。",
    ],
    "m6": [
        "Projector 收到视觉向量，再把它们变成语言模型能接收的表示。它的输出仍是向量。",
        "0.3B 是语言模型部分的参数规模。加上视觉编码器和 Projector 等组件，区域识别 VLM 的标称规模是 0.9B。",
        "长条正文和近方形表格可以按不同尺寸处理。模型仍要切图块，也可能为满足像素预算而缩放。",
    ],
    "m7": [
        "先训练 RT-DETR 检测核心，再把这部分参数固定下来，只更新 Pointer Network。",
        "已有权重直接处理新页面并接受评测，这叫推理或评测复现。汇报时用实际输出和评测记录说明完成范围。",
    ],
    "m8": [
        "Overall 汇总文字、公式和表格三项。阅读顺序另报 Reading Order Edit。",
        "92.62 来自三个分项的综合计算。要回答有多少页全部解析正确，需要另按完整页面统计。",
        "这组实验保留识别模型，换了整套布局方案。2.66 分反映这次替换的差异，不能归给排序网络单项。",
        "吞吐受显卡、后端和输入设置等条件影响。论文用 A100 和 vLLM 0.10.2，本机的 3090 要另测。",
    ],
    "m9": [
        "180 页或 8 页都属于小样本/子集推理验证，汇报时必须交代抽样范围，不能说成全量复现或训练复现。",
        "识别器只能利用拿到的裁图。如果布局阶段漏掉整张表，系统需要先找回该区域，才有图像可供识别。",
    ],
}

v31_reasons = {
    "m1": [["文字正确不能保证行列关系与阅读顺序正确。", "", "参数变大不自动补回错误结构，仍需检验具体流程。"], ["OCR 只涵盖其中一类内容识别。", "摘要会省略原始细节，与结构化解析目标不同。", ""], ["", "该方法仍然依赖图像，裁剪后继续视觉编码。", "统一压缩可能损失小字细节，未利用有效区域分布。"]],
    "m2": [["", "Token 还受缩放和表示合并影响，面积不能直接等同 Token 数。", "耗时还包含检测、解码和调度，不能由面积直接推出。"], ["", "区域识别后仍需要页面顺序才能正确重建。", "VLM 可以处理整图，作者关心的是效率与细节之间的取舍。"], ["盲目减少区域可能漏掉有效内容。", "", "细阶段仍需要足够分辨率看清内容。"]],
    "m3": [["整页摘要与元素级解析不是同一个输出目标。", "", "推理时使用已有参数，不需要为每页重新训练。"], ["0.9B 不包含 VRFM 等所有系统组件。", "VRFM 是另一套布局模块。", ""]],
    "m4": [["table 只是类型标签，不含单元格结构与文字。", "", "提高置信度也不会把类型标签变成表格内容。"], ["", "类别可以帮助选择任务，不等于直接改变输入分辨率。", "训练集大小由数据构建决定，与当前预测标签不同。"]],
    "m5": [["", "检测阶段已经给出了区域坐标。", "双栏的困难是区域关系，OCR 并非天然不支持双栏。"], ["表格内容交给后续 VLM 识别。", "", "字符检测与区域级顺序预测是不同任务。"]],
    "m6": [["表格外框由布局检测给出，Projector 负责映射视觉表示。", "", "页面顺序由 VRFM 给出。"], ["0.9B 才是整个 VLM 的标称规模。", "", "参数量与当前输入 Token 数是不同量。"], ["动态分辨率仍受预算限制，并可能调整尺寸。", ""]],
    "m7": [["整个模块都冻结就无法训练排序网络。", "", "VLM 不属于这个 VRFM 排序训练阶段。"], ["没有重复大规模训练，不能这样命名。", "", "使用预训练参数进行推理，没有从零学习权重。"]],
    "m8": [["Overall 的计算公式只有文字、公式和表格三项，没有阅读顺序。", "", "阅读顺序被单独报告，Overall 中没有这一项。"], ["综合分并非完全正确页面的比例。", "", "阅读顺序用独立 Edit 指标报告。"], ["更换的是布局方案，不能分离出排序网络的单独收益。", "", "这里 Token 从 2347 增至 2561，分数也提高。"], ["同一厂商的显卡仍有性能、内存和架构差别。", "", "参数量相同也不保证不同硬件和后端的吞吐相同。"]],
    "m9": [["没有覆盖完整测试集与训练过程。", "", "此过程使用现有权重，没有训练模型。"], ["未输入的表格图像没有被观察，无法保证恢复。", "", "更大的语言模型也不能保证补回没有收到的真实数据。"]],
}

parts = {}
parts.update(build_prereq())
parts.update(build_m1_m4(base_modules))
parts.update(build_m5_m8(base_modules))
parts.update(build_m9_m10(base_modules[8]))
parts.update(build_m11_m12())

modules = [parts[mid] for mid in ["m0a", "m0b"] + [f"m{i}" for i in range(1, 13)]]
for idx, m in enumerate(modules, 1):
    m["num"] = f"{idx:02d}"

# Apply preserved V3.1 quiz wording fixes & explanations for M1–M9
for m in modules:
    mid = m["id"]
    m["example"] = ""
    if mid in v31_quiz_explanations:
        m["quiz"] = [
            {**q, "why": why, "wrongReasons": wr}
            for q, why, wr in zip(m["quiz"], v31_quiz_explanations[mid], v31_reasons[mid], strict=True)
        ]
        if mid == "m8":
            m["quiz"][-1]["opts"][1] = "不可以，论文使用 A100、vLLM 0.10.2 和特定批量处理设置"
        if mid == "m1":
            m["quiz"][2]["q"] = "作者提出“先定位、再精细识别”（Coarse-to-Fine）的直接动机是什么？"
        if mid == "m3":
            m["quiz"][0]["opts"][2] = "为当前页面重新训练布局检测模型"
        if mid == "m4":
            m["quiz"][1]["q"] = "有了类别标签，系统下一步最直接能做什么？"
        if mid == "m5":
            m["quiz"][0]["q"] = "为什么复杂双栏页面不能简单按 y 坐标（上下方向的位置）从上到下排序？"
        if mid == "m7":
            m["quiz"][1]["q"] = "如果只使用官方预训练权重在 3090 上运行推理与评测，这项实验应怎样命名？"
    m["facts"] = "；".join(m["refs"])
    m["analysis"] = "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"

revise_lessons(parts, ROOT / "assets/course/experiment-data.js")

# Balance displayed option positions while keeping original saved option indices intact
answer_counts = [0, 0, 0]
for m in modules:
    for q in m["quiz"]:
        target = min(range(len(q["opts"])), key=lambda i: answer_counts[i])
        order = [n for n in range(len(q["opts"])) if n != q["a"]]
        order.insert(target, q["a"])
        q["displayOrder"] = order
        answer_counts[target] += 1

# Per-slide coaching data for the 25-slide《智能信息系统》PPT in Rehearsal Modal
IS_SLIDES_GUIDE = {
    1: {"title": "封面：PaddleOCR-VL", "task": "报题目、课程名与汇报人，说明今天先铺基础再讲方法与实测。", "cue": "老师同学们好，今天汇报 CVPR 2026 文档解析论文 PaddleOCR-VL，先从自己课题出发帮大家补齐 OCR 基础再讲方法与实测。", "key": "不念英文长标题，25–30 秒自然切 P02。", "qa": "无追问，快速切 P02。"},
    2: {"title": "从工业喷码识别到整页复杂文档理解", "task": "由产线单行喷码自然引出整页复杂文档与智能信息系统 RAG 知识入口。", "cue": "平时做工业喷码是把一行受反光断墨干扰的字认准；扩到一整页含公式、跨栏表格的报告，正好对应知识库与 RAG 入口。", "key": "不涉密、讲清汇报四段主线。", "qa": "工业喷码和整页文档解析有什么共同点？→ 大背景里找小有效区 + 细小易混字符识别。"},
    3: {"title": "OCR 究竟是什么？文本检测与文本识别分步协作", "task": "用实验室真实 PP-OCRv5 图讲清原图→检测画框→裁剪→识别字符。", "cue": "电脑眼里图片只是像素数字；先由文本检测像荧光笔一样圈出每行位置，再裁出单行交给文本识别读成字符。", "key": "明确检测管位置、识别管认字，普通 OCR 止步于零散文本行。", "qa": "检测阶段是不是已经把字认出来了？→ 没有，检测只输出坐标框。"},
    4: {"title": "为什么 OCR 不等于文档解析？", "task": "用真实双栏页讲清文字、版面、阅读顺序与结构化恢复四件事。", "cue": "哪怕字全认对了，左栏第一行硬接右栏第一行语义照样断裂，合并表头打碎知识库照样读错行列。", "key": "建立“字全对≠整页可用”的核心认知。", "qa": "PDF 不是自带文字层吗？→ 扫描件无文本层，电子 PDF 也常丢双栏顺序和合并单元格。"},
    5: {"title": "OCR 技术的发展与演进", "task": "四阶段讲清每代解决了什么问题、留下了什么瓶颈。", "cue": "从投影切字→深度学习认自然场景单行→多模块拼整页（误差传递）→VLM 语义跃升（高算力与乱序难题）。", "key": "强调演进主线是从认字走向理解整页，不是盲目堆参数。", "qa": "为什么不用传统多模块串联继续打补丁？→ 上游漏框或错类误差会逐级放大，多语言与复杂公式泛化受限。"},
    6: {"title": "PaddleOCR 开源体系：分工明确的能力线", "task": "厘清 PaddleOCR、PP-OCRv5、PP-StructureV3、PaddleOCR-VL 与 0.9B 的平行分工。", "cue": "三条能力线并行互补而非单线替代：PP-OCRv5 管极速认字，PP-StructureV3 管多模块文档，PaddleOCR-VL 专攻复杂整页 VLM 解析。", "key": "区分系统名 PaddleOCR-VL 与识别组件 PaddleOCR-VL-0.9B。", "qa": "PaddleOCR-VL 推出后 PP-OCRv5 是不是被淘汰了？→ 不是，高速单行与产线场景仍需轻量 PP-OCR。"},
    7: {"title": "本文研究什么？CVPR 2026 论文与三项核心贡献", "task": "正式亮出 CVPR 标题、区别 arXiv 标题，交代三项贡献。", "cue": "CVPR 正式标题强调粗到细视觉处理；三项贡献：解耦架构、0.9B 超 72B 且单卡可跑、3,000 万级数据提纯。", "key": "区分 CVPR 正式标题与 arXiv 技术报告标题。", "qa": "为什么 0.9B 小模型值得在顶会单独发一篇论文？→ 核心价值在把算力分配结构化，实现精度与效率双赢。"},
    8: {"title": "现有文档解析三条路线及其局限", "task": "三栏拆解传统串联、通用大模型、专用文档模型各自卡点。", "cue": "串联怕误差放大、通用大模型视觉 Token 过长易乱序、专用模型在压缩糊小字和保高清高算力间难两全。", "key": "为 P09 有效面积统计做足悬念铺垫。", "qa": "72B 通用大模型为什么还会输给 0.9B 专用模型？→ 整页高清序列过长易漂移，且缺乏千万级文档结构精调。"},
    9: {"title": "核心矛盾：有效面积不到一半与分辨率两难", "task": "用 Fig. 2 的 39.3% / 45.1% / 60.3%（均值 42.5%）引出视觉 Token 与粗到细动机。", "cue": "白话解释视觉 Token 就是图像切块向量；整页高清把近六成空白也算进去，整页缩小又糊掉下标小字。", "key": "口径严谨：42.5% 是面积均值，不等同直接省 57.5% 耗时。", "qa": "视觉 Token 到底是什么？→ 图像切成小方格再编码成的特征向量，类似文字词元。"},
    10: {"title": "本文任务定义与输入输出", "task": "用真实样本 08 对齐整页图像输入与四维结构化输出。", "cue": "输入一整页复杂混排图，系统同时交付框+25类标签、阅读顺序、精细内容（文本/LaTeX/HTML表/图表）以及 Markdown/JSON。", "key": "轻快收束第一部分，拉起第二部分架构拆解。", "qa": "Markdown 和 JSON 为什么都要输出？→ Markdown 方便人读和 RAG 切块，JSON 带坐标方便程序高亮回溯原图。"},
    11: {"title": "整体架构：先定位排序，再按需细读，最后重建", "task": "沿 Fig. 3 顶上 1/2/3 号标导览粗阶段、细阶段与输出拼装。", "cue": "粗阶段 VRFM（官方 v1 为 PP-DocLayoutV2）定框分类排顺序；细阶段 0.9B 裁图切指令细读；最后按序组装。", "key": "明确 0.9B 仅指右侧识别模型，不含左侧布局网络。", "qa": "为什么不让单一大模型把框、顺序和字全包了？→ 整页高清太贵、长解码易乱序且密集页坐标易漂移。"},
    12: {"title": "第一步：RT-DETR 一次前向找位置与类别", "task": "讲清 RT-DETR（PP-DocLayout Plus-L 初始化）输出框、25 类与按类别阈值过滤的 score。", "cue": "一次前向出框（裁图）和 25 类标签（选指令）；检测 score 按 PaddleX 各类别阈值（部分 0.4、部分 0.5）过滤。", "key": "此刻字还没读、顺序还没排。", "qa": "框出 table 后是不是就认出表格内容了？→ 不是，此时只有矩形坐标和类型标签。"},
    13: {"title": "第二步：Pointer Network 两两比较排阅读顺序", "task": "固定 1左上/2左下/3右上/4右下，对照横向误扫与两两关系矩阵列和排名。", "cue": "横向扫读成 1→3→2→4 串句，Pointer Network 用 6 层 Transformer 算两两先后，列和 Σ 越小越先读，恢复 1→2→3→4。", "key": "注明 0/1 矩阵是教学示意，开源代码保留连续概率累加。", "qa": "为什么排序要同时输坐标和类别？→ 同在页顶，通栏标题与双栏正文顺序逻辑不同。"},
    14: {"title": "第三步：0.9B 视觉语言模型按指令细读内容", "task": "用“眼睛-翻译桥-轻量大脑”讲清 NaViT、2 层 MLP、ERNIE-4.5-0.3B、3D-RoPE 与 OTSL。", "cue": "NaViT 保原生宽高比切块（仍受 S/M/L 像素预算约束）→ 2 层 MLP → ERNIE-4.5-0.3B 按指令输出 4 类结构化内容。", "key": "区分 OTSL（训练紧凑表示）与最终给用户看的 HTML 表格/Markdown。", "qa": "0.9B 和 0.3B 什么关系？→ 0.9B 是整个细阶段 VLM，0.3B 只是里面的语言模型。"},
    15: {"title": "串联完整 Pipeline：样本 08 真机全流程追踪", "task": "脱离抽象图，用实验室样本 08 实测产物从头走完 4 步。", "cue": "整页输入→PP-DocLayoutV2 框出 17 块→Pointer Network 连 1–17 路径→裁 #03 表格出 colspan HTML、裁 #15 公式出 LaTeX→拼装。", "key": "顺手埋下 #15 公式下标错读伏笔，呼应第四部分 P24。", "qa": "局部裁图是模型原生保存的吗？→ 默认不存中间裁片，教学查看器按真实 JSON bbox 从原图确定性裁出。"},
    16: {"title": "模型如何训练出来？双链路解耦与数据提纯", "task": "讲清 VRFM 与 VLM 双独立泳道、冻结策略及伪标注精修管线。", "cue": "VRFM 先检 100 轮再冻结训排序 200 轮；VLM 先 29M 对齐 1 轮再 2.7M 微调 2 轮；数据由 PP-StructureV3 打初稿 + 大 VLM 精修过滤。", "key": "两链路无权重传递；29M 与 2.7M 不可相加成 31.7M 不重复样本。", "qa": "为什么训排序时要冻结检测核心？→ 避免排序梯度破坏已经训稳的定位框精度。"},
    17: {"title": "实验设计：围绕三个递进问题验证", "task": "先交代 OmniDocBench v1.5（1,355 页、9 类），再拆精度/消融/效率三问。", "cue": "不干报数字，先看作者怎么立靶子：整体准不准（主实验）→是不是粗到细的功劳（消融）→算力划不划算（效率）。", "key": "为后面四页实验搭建清晰的审稿人视角。", "qa": "为什么选 OmniDocBench v1.5？→ 覆盖 9 类真实复杂文档与四维细粒度指标，目前最具代表性。"},
    18: {"title": "评价指标：文字、公式、表格与阅读顺序四维打分", "task": "结合真实局部图与典型错例讲懂 4 类指标及 Overall 公式。", "cue": "文字看编辑距离↓，公式渲染后看 CDM↑，表格看行列树 TEDS↑，阅读顺序单独算 Edit↓；Overall 仅平均前三项。", "key": "强调阅读顺序不计入 Overall，92.62 不是页面全对率。", "qa": "公式为什么不直接比 LaTeX 字符串？→ 同一公式有多种等价写法，渲染后比视觉符号和位置更公平。"},
    19: {"title": "主实验结果：92.62 分领先同类", "task": "讲清 92.62 领先幅度、S/M/L 同权重三档、109 语种/图表优势与纯结构短板。", "cue": "L 档 92.62 领先 MinerU2.5 1.95 分、超 72B 大模型超 5.6 分；S 档不到两千 Token 也达 91.55；坦诚表格块 TEDS-S 0.942 略低于 MinerU2.5。", "key": "区分 CVPR 92.62 与早期榜单 92.86。", "qa": "S/M/L 是三个不同模型吗？→ 同一套 0.9B 权重，仅调推理像素上限。"},
    20: {"title": "消融实验：固定识别器后 VRFM 净涨 2.66 分", "task": "解读补充材料 Table S2，讲清并非少看像素且划清归因边界。", "cue": "锁死 0.9B，VRFM 比 PP-DocLayout 高 2.66 分且 Token 多 214 个；配 8B 模型仅 90.37；但整套替换无法单拆检测与排序各自贡献。", "key": "主动说明消融来自补充材料 Table S2，正文未单列。", "qa": "为什么 Token 反而多了 214 个还更好？→ 找全了旧布局漏掉的细小区域，把预算花在有效内容上。"},
    21: {"title": "效率实验：A100 吞吐快 53.1% 与消费级单卡", "task": "讲清 Table 7 吞吐/显存对象辨析与 Table S4 消费级单卡。", "cue": "A100+vLLM batch 512 快 53.1%，显存与 MinerU2.5 持平（省 46% 是对 dots.ocr 78.5 GB）；4090D/5070/3060 单卡可跑。", "key": "A100 批处理不等同本地单页速度，自然引出自己 3090 实测。", "qa": "0.9B 为什么在 A100 上也占 42 GB？→ vLLM batch 512 并发缓存和显存池预留占大头。"},
    22: {"title": "我的复现实验：动机、环境锁定与三个真实排障", "task": "讲清为什么自己跑、怎么锁死原版 v1 及排除 Paddle/BOS/NumPy 三坑。", "cue": "RTX 3090 独立 Conda 环境锁 paddleocr 3.3.2，查 YAML 与权重 SHA256 确认原版 v1，依次排掉版本冲突、BOS 源和 NumPy 2.4 兼容坑。", "key": "划清 8 页小样本推理验证边界，非重训也非全量评测。", "qa": "怎么确认真用了 GPU 没回退 CPU？→ 日志 cuda:True、显存跃升至 5.6 GB、单页秒级完成。"},
    23: {"title": "真实运行结果：8 页全跑通与 PP-OCRv5 同页对照", "task": "展示全部 8 页数据、双因素耗时规律（样本 07 反例）与 PP-OCRv5 任务边界。", "cue": "峰值 5.6 GB，均值 16.1 s；样本 07 字少却慢于样本 04，因原生 batch=1 串行跑 27 块；PP-OCRv5 1.27 s 碎文本 vs 26.5 s 完整 HTML 合并表，任务不同。", "key": "强调无人工 GT 不算准确率，不拿速度比综合优劣。", "qa": "为什么原生单页 16.1 秒比论文 1.62 页/秒慢那么多？→ 硬件、vLLM 批处理、原生 batch=1 和官方默认像素上限四项全不同。"},
    24: {"title": "真实案例解剖：成功在哪里，失败在哪里", "task": "展示样本 01/08 成功案例及亲手抓到的 3 处真实缺陷与 JSON 字段边界。", "cue": "样本 01 #10 空块是跨栏自动合并；右看样本 08 公式 x_{l+1}→x_{l+l}（观察与根因分离）、样本 04 花体漏字、默认关图表与默认 JSON 无 VLM 识别置信度。", "key": "点清检测阈值按类别（0.4/0.5）过滤且无 VLM 识别置信度。", "qa": "x_{l+1} 认错一定是分辨率不够吗？→ 不能武断，需核对裁图、像素预算和解码先验做受控验证。"},
    25: {"title": "总结：论文贡献、局限与个人工程判断", "task": "收束五段误差链、v1→v1.5 演进、工业喷码与档案系统质检判断。", "cue": "核心价值在把算力分配结构化，代价是上游错下游救不回；工业喷码迁移粗定位+原比例+难例合成不照搬在线 VLM；档案质检需业务规则+结构校验+人工抽检。", "key": "严守本次未实现 Token Logprobs 且其不等于校准概率的边界。", "qa": "默认 JSON 能直接做档案质量复核吗？→ 不能，缺 VLM 识别置信度，需结合业务字段规则、结构一致性校验与人工抽检。"},
}

out_js = ROOT / "assets/course/modules.js"
revise_slide_guide(IS_SLIDES_GUIDE)
out_js.write_text(
    "const modules = "
    + json.dumps(modules, ensure_ascii=False, indent=2)
    + ";\nconst IS_SLIDES_GUIDE = "
    + json.dumps(IS_SLIDES_GUIDE, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)

review_dir = ROOT / "maintenance/review"
review_dir.mkdir(exist_ok=True)
for m in modules:
    s = f"# {m['id']}｜{m['title']}\n\n对应 PPT：{m['ppt']}\n\n{m['lead']}\n\n"
    for x in m["sections"]:
        s += "## " + x["title"] + "\n\n" + BeautifulSoup(x["body"], "html.parser").get_text("\n", strip=True) + "\n\n"
    s += "## 回到课堂\n" + m["talk"] + "\n\n## 脱稿练习\n" + m["practice"] + "\n\n## 测验\n"
    for q in m["quiz"]:
        s += q["q"] + "\n" + "\n".join(f"{chr(65+j)}. {v}" for j, v in enumerate(q["opts"])) + "\n答案：" + q["opts"][q["a"]] + "\n" + q["why"] + "\n\n"
    (review_dir / f"{m['id']}.md").write_text(s, encoding="utf-8")

total_q = sum(len(m["quiz"]) for m in modules)
print(f"Built V6: {len(modules)} modules, {total_q} quizzes (display balance: {answer_counts}), 25-slide IS + 14-slide ML mapping -> {out_js} ({out_js.stat().st_size:,} bytes)")

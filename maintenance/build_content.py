# -*- coding: utf-8 -*-
"""Build PaddleOCR-VL V4 (12 modules: Part I Paper M1–M8 + Part II Experiment M9–M12) and dual-PPT rehearsal data."""
import json
import sys
from pathlib import Path
from bs4 import BeautifulSoup

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))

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
parts.update(build_m1_m4(base_modules))
parts.update(build_m5_m8(base_modules))
parts.update(build_m9_m10(base_modules[8]))
parts.update(build_m11_m12())

modules = [parts[f"m{i}"] for i in range(1, 13)]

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

# Balance displayed option positions while keeping original saved option indices intact
answer_counts = [0, 0, 0]
for m in modules:
    for q in m["quiz"]:
        target = min(range(len(q["opts"])), key=lambda i: answer_counts[i])
        order = [n for n in range(len(q["opts"])) if n != q["a"]]
        order.insert(target, q["a"])
        q["displayOrder"] = order
        answer_counts[target] += 1

# Per-slide coaching data for the new 16-slide《智能信息系统》PPT in Rehearsal Modal
IS_SLIDES_GUIDE = {
    1: {"title": "封面：PaddleOCR-VL", "task": "报题目、课程名与汇报人，停留 2–3 秒翻页。", "cue": "老师同学们好，今天汇报 CVPR 2026 的 PaddleOCR-VL，先从我自己的研究方向说起。", "key": "不念英文长标题，直接进入 P02。", "qa": "无追问，快速切 P02。"},
    2: {"title": "从工业喷码识别到整页复杂文档解析", "task": "交代自己的 CV/OCR 方向、工业喷码背景与选题动机。", "cue": "平时做工业喷码是把一行受反光和断墨干扰的字认准；扩到一整页含公式、跨栏表格的报告，正好对应智能信息系统知识库和 RAG 的数据入口。", "key": "不涉密、讲清 RAG 为什么依赖准确文档解析、顺带提 0.9B 轻到能在 3090 亲手跑通。", "qa": "工业喷码和整页论文有什么共同点？→ 大背景里找小有效区 + 细小易混字符识别。"},
    3: {"title": "文档解析不仅要认字，还要恢复结构与阅读顺序", "task": "用真实双栏页讲透 OCR vs 文档解析与三条旧路卡点。", "cue": "指着左图 1–4 号框讲三件事：读内容、认元素（表格合并单元格/公式）、恢复双栏阅读顺序；再一句话概括传统串联、通用大模型和专用模型的瓶颈。", "key": "让外行同学一眼明白“字全认对了，整页照样可能没法用”。", "qa": "PDF 不是能直接复制文字吗，为什么还要从图像解析？→ 扫描件无文本层，电子 PDF 也常丢跨栏顺序和合并表格结构。"},
    4: {"title": "整页高分辨率浪费过半算力，缩小又会糊掉细节", "task": "用九类有效面积（均值 42.5%）引出分辨率两难与粗到细思路。", "cue": "PPT 有效面积 39.3%，论文 45.1%，报纸最高也才 60.3%。整页高清会让大量视觉 Token 落在空白上；直接缩小又会糊掉小字和下标。", "key": "【口播注意】主动补一句：42.5% 有效面积不等于直接节省 57.5% 推理耗时，面积、Token 和解码时间是不同概念。", "qa": "视觉 Token 是什么？→ 图像切小块（patch）再压缩编码成的特征向量，类似文字词元。"},
    5: {"title": "两阶段粗到细架构：先定结构与顺序，再逐块细读", "task": "沿 Figure 3 建立全局地图，分清 VRFM / PP-DocLayoutV2 与 0.9B。", "cue": "左粗右细：粗阶段 VRFM（官方 v1 代码叫 PP-DocLayoutV2）定框、类别和顺序；细阶段 0.9B VLM 拿裁图和指令读内容；最后按顺序拼成 Markdown/JSON。", "key": "0.9B 仅指右侧识别组件，不含左侧布局网络。", "qa": "为什么不让一个大模型端到端把框、顺序和字全包了？→ 整页高清太贵、长解码易乱序且密集页坐标易漂移。"},
    6: {"title": "第一步找位置与类别：RT-DETR 一次输出框和标签", "task": "讲清 RT-DETR 的输入、一次前向两路输出及下游用途。", "cue": "整页图进 RT-DETR（PP-DocLayout Plus-L 初始化），一次前向出边界框（用来裁图）和 25 类标签（用来选下游指令）。此刻还没读字也没排顺序。", "key": "点明输出还带框级检测置信度 score，按各类别实际配置的阈值（部分 0.4、部分 0.5）过滤。", "qa": "框出 table 以后是不是已经读懂表格了？→ 不是，此时只有矩形坐标和标签，像素里的文字还没识别。"},
    7: {"title": "第二步排阅读顺序：两两比较替代易错的横向扫描", "task": "讲清双栏横向串行错误与 Pointer Network 列和排名直觉。", "cue": "【口播修正】固定四块位置为 1 左上、2 左下、3 右上、4 右下：横向扫会读成 1→3→2→4 串句，按栏才是 1→2→3→4。Pointer Network 像全班两两比高矮，矩阵行=先读、列=后读，按列和 Σ 从小到大排。", "key": "主动说明 0/1 矩阵是教学示意，开源实现用连续概率累加（win-accumulation）。", "qa": "为什么排序网络要同时输入坐标和类别？→ 同在页顶，通栏标题和双栏正文顺序逻辑不同。"},
    8: {"title": "第三步细读内容：0.9B 视觉语言模型按指令输出", "task": "用“眼睛—翻译桥—轻量大脑”讲清 VLM 三零件与 OTSL。", "cue": "NaViT 按原比例切小块保留小字（仍受像素预算约束）→ 2 层 MLP 翻译桥 → ERNIE-4.5-0.3B 按指令输出文本、LaTeX、OTSL 表格或图表数据表。", "key": "解释 OTSL 是紧凑表格标记，转 HTML 保住 rowspan/colspan 后直接内嵌在 .md 中。", "qa": "0.9B 和 0.3B 有什么区别？→ 0.9B 是整个识别 VLM，0.3B 只是里面的语言模型。"},
    9: {"title": "两条链路分开训练，多源数据经精修与过滤提纯", "task": "讲清解耦训练、冻结策略与伪标注精修数据管线。", "cue": "VRFM 先训检测 100 轮再冻结检测核心单训排序 200 轮；VLM 先 29M 对齐预训练 1 轮再 2.7M 微调 2 轮。数据靠 PP-StructureV3 打初稿 + 大 VLM 精修过滤。", "key": "两条线无权重传递；29M 与 2.7M 不能相加成 31.7M 不重复样本。", "qa": "为什么要冻结检测核心再训排序？→ 防止更新排序损失时破坏已经学稳的定位精度。"},
    10: {"title": "四类指标分别检查文字、公式、表格与阅读顺序", "task": "用错例讲懂四指标，并强调 Overall 不含阅读顺序。", "cue": "文字看编辑距离↓，公式渲染后看 CDM↑，表格看行列树 TEDS↑，阅读顺序单独算编辑距离↓。Overall 是前三项等权平均，不含阅读顺序。", "key": "92.62 是综合分，不是 92.62% 页面全对。", "qa": "公式为什么不直接比 LaTeX 字符串？→ 同一公式有多种等价 LaTeX 写法，渲染后比视觉字符与位置更公平。"},
    11: {"title": "主评测达 92.62 分，兼顾 109 语种与独有图表解析", "task": "讲清 92.62 领先幅度、S/M/L 同权重三档、多语言/图表优势与纯结构短板。", "cue": "OmniDocBench v1.5 上 L 档 92.62 领先 MinerU2.5 1.95 分；S/M/L 共用同一套权重仅改像素上限；补充 109 语种与独有图表解析，并坦诚纯表格结构 TEDS-S 略逊 MinerU2.5。", "key": "区分论文 92.62 与早期榜单 92.86 口径。", "qa": "S/M/L 是三个不同大小模型吗？→ 不是，都是同一套 0.9B 权重，只调预处理像素上限。"},
    12: {"title": "消融验证：固定识别器后，VRFM 仍带来 2.66 分提升", "task": "控制变量解读 Table S2，主动划清归因边界。", "cue": "锁死 0.9B 识别模型，VRFM 比 PP-DocLayout 高 2.66 分且 Token 多 214 个，说明不是靠硬砍像素；换更大 Qwen3-VL-8B 反倒只有 90.37 分。", "key": "不能据此单独拆分 Pointer Network 贡献了多少分。", "qa": "为什么换更大的 8B 模型分数反而低了？→ 专用文档 0.9B 经过 30M 级文档指令精调，且与 VRFM 裁剪分布深度适配。"},
    13: {"title": "论文效率：A100 吞吐快 53%，并可部署消费级单卡", "task": "讲清 A100 吞吐优势、显存对比对象与消费级单卡 Table S4。", "cue": "A100+vLLM batch 512 下比 MinerU2.5 快 53.1%，显存基本持平（省 46% 显存是比 dots.ocr）；补充消费级 RTX 4090D/3060 也能跑，自然引出自己的 3090 实测。", "key": "980 页是表格乘积反推，A100 吞吐不能直接类比本地单页。", "qa": "为什么 0.9B 模型在 A100 上显存也占到 42 GB？→ vLLM batch 512 并发缓存和显存池预留占大头，不是权重本身有 42 GB。"},
    14: {"title": "实验室 RTX 3090 实测：跑通原版完整文档解析流水线", "task": "展示真实隔离环境、8 页实测与 PP-OCRv5 同页对照。", "cue": "独立建隔离环境解决 Paddle 3.0/BOS 源/NumPy 2.4 三个坑，锁死原版 PP-DocLayoutV2+0.9B 跑通 8 页公开文档：峰值显存 5.6 GB，原生均值 16.1 秒。对照 PP-OCRv5 1.27 秒碎文本，凸显结构化价值。", "key": "【口播补充】8 页全貌见学习站 M11，耗时由生成长度与分块次数共同影响；强调 PP-OCRv5 任务不同；无人工 GT 不算准确率。", "qa": "怎么证明你跑的是原版而不是新版？→ 锁死 paddleocr 3.3.2，查 YAML 为 PP-DocLayoutV2，并核对权重体积与 SHA256。"},
    15: {"title": "真实案例观察：规范版面稳健还原，细节与长解码仍见边界", "task": "展示双栏合并/大表成功案例与亲手抓到的真实错误裁图。", "cue": "左看样本 01 双栏续段自动合并和样本 08 17 块准确分离；右看亲手抓到的样本 08 公式 x_{l+1}→x_{l+l}、样本 04 LaTeX 花体漏字和默认关图表边界。", "key": "严谨区分“观察到错误”与“待验证的裁剪/分辨率/解码根因”，并说明官方默认像素上限与论文 L 档不同。", "qa": "公式 x_{l+1} 认错肯定是分辨率太低吗？→ 不能直接断定，需核对裁图边距、改变像素预算与检查解码先验才能定位。"},
    16: {"title": "架构局限、版本演进与面向实际系统的工程启发", "task": "收束误差传播链、v1→v1.5 演进与工业喷码/档案系统思考。", "cue": "上游漏框或裁歪下游救不回来（v1.5 因此升级多边形 PP-DocLayoutV3）；工业喷码可迁移“粗定位+原比例细读+难例合成”，不照搬 0.9B 跑高速产线；档案入库还需跨页合并与识别置信度复核。", "key": "一句收尾：把大模型“在哪里花算力”变成可显式设计的结构问题。", "qa": "默认 JSON 能直接做档案质量人工复核吗？→ 不能。默认 JSON 只有检测框 score、无 VLM 识别置信度（本次未实现 Token Logprobs）；部分底层后端虽可能支持采集 Token Logprobs，但须先核实接口能力且不等于校准后的正确概率，仍要结合业务字段规则、结构一致性校验与人工抽检。"},
}

out_js = ROOT / "assets/course/modules.js"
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
print(f"Built V4: {len(modules)} modules, {total_q} quizzes (display balance: {answer_counts}), 16-slide IS + 14-slide ML mapping -> {out_js} ({out_js.stat().st_size:,} bytes)")

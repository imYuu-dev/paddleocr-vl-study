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
from build_v6_lessons import revise_lessons
from build_v7_course import BACKUP_PAGES, revise_for_final_talk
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

experiment_path = ROOT / "assets/course/experiment-data.js"
revise_lessons(parts, experiment_path)
reading_order = revise_for_final_talk(parts, experiment_path)
modules = [parts[mid] for mid in reading_order]
for idx, module in enumerate(modules, 1):
    module["num"] = f"{idx:02d}"

# Balance displayed option positions while keeping original saved option indices intact
answer_counts = [0, 0, 0]
for m in modules:
    for q in m["quiz"]:
        target = min(range(len(q["opts"])), key=lambda i: answer_counts[i])
        order = [n for n in range(len(q["opts"])) if n != q["a"]]
        order.insert(target, q["a"])
        q["displayOrder"] = order
        answer_counts[target] += 1

out_js = ROOT / "assets/course/modules.js"
out_js.write_text(
    "const modules = "
    + json.dumps(modules, ensure_ascii=False, indent=2)
    + ";\nconst BACKUP_PAGES = "
    + json.dumps(BACKUP_PAGES, ensure_ascii=False, indent=2)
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
print(f"Built course: {len(modules)} modules, {total_q} quizzes (display balance: {answer_counts}), 20-slide main talk + 4 backups + 14-slide ML mapping -> {out_js} ({out_js.stat().st_size:,} bytes)")

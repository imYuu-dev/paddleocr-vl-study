"""Lead with the observed page, and use the final talk to pace the reading."""
import json
from html import escape

from build_v4_helpers import detail, exp_fig, fig, p, sec, table
from build_v6_lessons import CROP, PAGE, flow, widget

FORMULA = "assets/experiment/crops/08_real_mixed_page_b15.jpg"
ORDER = "assets/experiment/layout/08_real_mixed_page_order.jpg"
BOXES = "assets/experiment/layout/08_real_mixed_page_det.jpg"
OCR_LINE = "assets/experiment/crops/ocr_demo_line.jpg"

# Physical slide numbers 21–24 are hidden in the source deck. They are listed
# separately so they never enter the main-talk rehearsal or progress flow.
TALK_GROUPS = [
    ("开场与问题", "0–4 分钟", "m0a", "为什么认完字，还是读不回一页论文？", "P01–P06"),
    ("方法", "4–12 分钟", "m3", "沿一块表格，从找框走到拼回整页。", "P07–P14"),
    ("论文实验", "12–16 分钟", "m8", "分别回答分数、布局对照和速度能说明什么。", "P15–P17"),
    ("实测与收束", "16–20 分钟", "m11", "对照同页输出，用一个错下标交代局限。", "P18–P20"),
]
BACKUP_PAGES = [
    ("B1", "阅读顺序的计算细节", "#reading-order-math"),
    ("B2", "训练超参数与数据规模", "#training-settings"),
    ("B3", "分辨率预算与补充实验", "#paper-extra"),
    ("B4", "3090 配置与完整八页数据", "#m9"),
]

# Title and rehearsal cue follow the final deck. Figures reuse the course's
# public evidence, so the rehearsal can be published without the full deck.
SLIDES = [
    ("m0a", "粗到细的复杂文档解析", "先说今天要解决的任务，再进入那页混排论文。", None),
    ("m0a", "从单行工业喷码，到一整页复杂论文", "喷码只需找准并认清一行。指着右侧案例问：一整页还需要哪些关系？", PAGE),
    ("m0a", "OCR 如何识别一行文字？", "把画框和读字说成两个输出。指出裁出来的一行怎样变成字符串。", OCR_LINE),
    ("m1", "字都认对了，为什么文档仍会读错？", "请听众挑一处合并表头，解释只有文字时缺了哪个关系。", CROP),
    ("m0b", "PaddleOCR 的三条技术路线", "按输出区分 PP-OCR、PP-Structure 和 PaddleOCR-VL。课件写 v6，实测用 v5，论文研究 VL v1。", None),
    ("m2", "整页高清与缩小输入的矛盾", "42.5% 是九类文档的有效面积均值。用小下标说明为什么简单缩图容易损失细节。", "assets/paper/figure-2.png"),
    ("m3", "PaddleOCR-VL 总体架构", "从整页沿 Figure 3 走一遍：定位排序、区域细读、按序重建。把 0.9B 指给听众看。", "assets/paper/figure-3.png"),
    ("m4", "如何找到有效区域？", "让听众看同一页的框。坐标告诉程序从哪裁，类别决定用哪种识别任务。", BOXES),
    ("m5", "为什么双栏文章容易读乱？", "比较 A→B→C→D 和 A→C→B→D，解释 B 与 C 为什么要换位置。", None),
    ("m5", "两两比较如何恢复阅读顺序？", "从 A 先于 B 的 0.82 起步，说出反向 0.18，再解释列和表示前面有多少区域。", "assets/paper/figure-4.png"),
    ("m6", "图像如何变成语言模型能懂的向量？", "从公式图讲起：图块变成一串数字，投影器把它接到语言模型的输入位置。", FORMULA),
    ("m6", "同一个模型如何识别不同内容？", "用合并表头说明表格指令决定输出形式。公式用 LaTeX，表格最后交付 HTML。", CROP),
    ("m10", "一页文档的完整解析过程", "样本 08 的检测结果有 20 框，最终列表有 17 块。用 #03 和 #15 看识别后怎样交付。", ORDER),
    ("m7", "模型如何获得这些能力？", "先区分两个训练对象，再用一个下标错例讲模型如何从参考答案中学习。", None),
    ("m8", "怎样评价一份解析结果？", "用文字、公式、表格、阅读顺序各举一种错。前三项组成 Overall。", None),
    ("m8", "主实验与布局模块对照", "92.62 是基准综合分。识别器固定后布局对照多 2.66 分，这一分差来自整套布局替换。", "assets/paper/table-2.png"),
    ("m8", "效率与部署成本", "说出 1.62 与 1.06 的比较条件。再转场到另一项问题：3090 原生单页能否跑通？", None),
    ("m11", "RTX 3090 实测与普通 OCR 对照", "对着样本 05 比较文字行与带合并关系的表格，再交代八页计时的范围。", "assets/experiment/crops/05_complex_table_main_b06.jpg"),
    ("m12", "一处成功的还原与一个识错的下标", "指出哪一个 1 变成了 l。追问原因时，说出先核对裁图、再控制像素预算的检查方法。", FORMULA),
    ("m12", "论文贡献、局限与个人研究启发", "回到开场问题，说清两阶段怎样分配计算量，以及上游漏框会怎样传到下游。", None),
]


def backup_detail(anchor, title, body):
    return f'<details class="optional-detail" id="{anchor}"><summary>{title}</summary>{body}</details>'


def set_primary(parts):
    for mid, module in parts.items():
        module["slidesIs"] = [
            {"n": n, "title": title, "cue": cue, "img": img}
            for n, (owner, title, cue, img) in enumerate(SLIDES, 1)
            if mid == owner
        ]
        module["ppt"] = "、".join(f"P{slide['n']:02d}" for slide in module["slidesIs"]) or "备用 B4"


def revise_for_final_talk(m, experiment_path):
    """Edit the default reading path while retaining full derivations on demand."""
    set_primary(m)
    page_data = json.loads(experiment_path.read_text(encoding="utf-8").partition("=")[2].strip().rstrip(";"))
    sample = next(s for s in page_data["samples"] if s["num"] == "08")
    b03, b15 = (next(b for b in sample["blocks"] if b["idx"] == n) for n in (3, 15))
    nav = [
        ("m0a", "OCR 怎样读一行", "开场与问题"),
        ("m1", "为什么要解析整页", "开场与问题"),
        ("m0b", "PaddleOCR 三条路线", "开场与问题"),
        ("m2", "为什么先找区域", "开场与问题"),
        ("m3", "全流程先看一遍", "方法"),
        ("m4", "定位与分类", "方法"),
        ("m5", "双栏怎样排序", "方法"),
        ("m6", "区域怎样变成文字与结构", "方法"),
        ("m10", "用真实页面串起流程", "方法"),
        ("m7", "模型怎么学会", "方法"),
        ("m8", "论文实验说明什么", "论文实验"),
        ("m11", "3090 实测与同页对照", "实测与收束"),
        ("m12", "错例、总结与答辩", "实测与收束"),
        ("m9", "实测环境与复现细节", "备用"),
    ]
    for mid, name, part in nav:
        m[mid].update(shortTitle=name, part=part)

    m["m0a"]["lead"] = "把照片上的字变成可复制的文字，要先回答「字在哪里」，再回答「写了什么」。"
    m["m0a"]["sections"][1] = sec("从一行走到一页",
        p("喷码入库时，往往只需要这一串字符。换成论文页，就算每一行都认对了，还得知道左栏读完才接右栏，以及表头管哪几列。"),
        detail("OCR 怎样从单行走向整页",
            p("深度学习让 OCR 能读更多字体和场景。整页文档需要额外记录版面和阅读顺序；把这些步骤串起来，才有了完整的文档解析流程。")))
    m["m0a"]["bridge"] = "用一页真实论文看看：字全对以后，哪些地方还是会读错？"

    m["m1"].update(title="字都认对了，为什么文档仍会读错？",
        lead="先在真实混排页上找一张表格和一行公式，再看机器需要把哪些关系一同交出来。")
    m["m1"]["sections"] = [
        sec("同一页里，表头和下标告诉我们什么？",
            p("样本 08 来自一页公开论文。先在原页找出框出的两处，再用按钮切换局部。读表格时，列标题告诉我们数字属于哪一列。读公式时，字符的位置也带着含义。"),
            widget("case-spread")),
        sec("一份可用的解析结果要交付什么？",
            flow(["框在哪里", "框里是哪种内容", "各块先后怎样", "内容和内部结构"], "第一页只需记住这四件事。后面会在同一张图上逐项核对。"),
            p("程序把这些结果存成可读的文档和可查的记录。Markdown 方便读者浏览，JSON 方便程序按坐标回到原图。表格里哪些行列被合并，也要能从结果中恢复。"),
            detail("几类文档解析方案怎样分工", m["m1"]["sections"][3]["body"])),
    ]
    m["m1"]["bridge"] = "任务已经明确，接下来用同一张分工表记住 PaddleOCR 家族里的三个工具。"

    about = m["m0b"]["sections"][1]
    m["m0b"].update(title="先分任务，再看 PaddleOCR 的版本",
        lead="要一串字、要规则版面的结构，还是要读含公式和跨栏表格的论文？先从你需要的输出选工具。")
    m["m0b"]["sections"] = [
        sec("三条能力线各自交付什么？", table(["我需要什么", "对应工具", "例子"], [
            ["文字行与坐标", "PP-OCR（代表版本 v6）", "读取喷码或票面文字"],
            ["多模块输出的结构化文档", "PP-StructureV3", "处理规则版面和表格"],
            ["用视觉语言模型细读复杂页面", "PaddleOCR-VL（官方产线 VL-1.8）", "还原混排论文里的公式和表格"],
        ]), p("本课精读 CVPR 2026 论文研究的 PaddleOCR-VL v1。第 18 页的文字行对照用此前实测的 PP-OCRv5。认清这三个版本标签，就能顺着课继续读。"),
        detail("核对官方版本与论文出处",
            m["m0b"]["sections"][0]["body"] + about["body"])),
    ]
    m["m0b"]["bridge"] = "接下来先看论文遇到了什么取舍：保住下标等细节，又让模型少算整页空白。"

    area, budget, solution = m["m2"]["sections"]
    m["m2"].update(title="为什么要先找区域，再放大细读？",
        lead="图像缩得越小，计算通常越轻，但最先看不清的往往是小字和下标。论文把找位置与看细节交给两步完成。")
    m["m2"]["sections"] = [
        sec("同一处公式，整页上和局部里有多大？",
            exp_fig(FORMULA, "样本 08 的公式局部", "对应前面整页里下方的公式框。留意 x 的下标，想象把纸面继续缩小后还能否分清 1 和 l。"),
            p("把图片分成小方格后，每格都要转换成模型可用的一排数字。留白也会占格；整页缩小又会压掉小笔画。论文在九类文档上记录的有效面积均值为 42.5%，这个数字量的是面积。"),
            detail("查看 Figure 2 的面积统计", area["body"])),
        sec("先在整页找位置，再取原图区域",
            flow(["整页快速找范围", "回原图取表格、公式等裁片", "按区域预算细读"], "先定位使精细识别能集中到裁片上。区域一旦漏掉，后面就收不到它的像素。"),
            detail("手算图块数量与视觉位置预算", budget["body"]),
            detail("核对缩放与推理预算", solution["body"])),
    ]

    arch, names, _ = m["m3"]["sections"]
    m["m3"].update(title="用一块表格读懂整个系统", lead="先认清三棒接力，再回头学每一棒内部怎么算。")
    m["m3"]["sections"] = [
        sec("从输入到成品，依次交接什么？",
            '<ol class="handoff-list">'
            '<li><b>整页找区域</b><p>布局模块 VRFM 收到整页，交出区域框、类别与阅读排列。</p></li>'
            '<li><b>按区域细读</b><p>系统从原图裁出第 3 块，发出表格指令。0.9B 识别器交出表格内容和合并关系。</p></li>'
            '<li><b>按序拼回整页</b><p>把每块的识别结果放回它的阅读位置，交付 Markdown 与 JSON。</p></li></ol>',
            fig("figure-3", "Figure 3", "在图上依次找左侧的整页、右侧的区域裁图和最右边的成品。0.9B 对应细读模型。")),
        sec("核对一次每一步的交接",
            p("沿着下方简图点五步。每步用一句话说明程序收到了什么、接着交给谁。"),
            widget("pipeline"),
            detail("论文模块名和发布组件名怎么对应", names["body"])),
    ]

    detect, queries, check = m["m4"]["sections"]
    m["m4"].update(title="第一步：从整页找到区域与类别",
        lead="先在原页找表格和公式，再看检测器怎样把这些位置交给裁图程序。")
    m["m4"]["sections"] = [
        sec("框决定裁哪里，类别决定怎么读",
            exp_fig(BOXES, "样本 08 的布局检测图", "跟踪页上方的表格和下方的独立公式。候选检测图与最终块列表属于不同阶段。"),
            p("边界框就是原图上一个矩形。左上角和右下角的坐标决定裁出的范围。预测类别是「表格」时，系统发出表格识别指令。框偏了会切掉表头，类型选错也会影响后续输出。"),
            detail("查看第 3 块坐标、裁图与检测分数", detect["body"])),
        sec("检测器如何找到候选区域？",
            p("先把像素变成多种尺度的特征。粗尺度容易看见大轮廓，细尺度容易保留边缘。检测器 RT-DETR 让一组候选读取特征，再为每个候选预测位置和类别。你可以把候选想成一张待填的「区域卡片」。"),
            detail("对照 Figure 4：候选查询怎样更新", queries["body"]),
            detail("试答：检测出表格之后，还差什么？", check["body"])),
    ]

    order, scoring, matrix = m["m5"]["sections"]
    m["m5"].update(title="第二步：比较两块谁先读，再排整页",
        lead="双栏文章里，同一高度的两段未必相邻。先看错序，再跟一对区域学会如何得到整页顺序。")
    m["m5"]["sections"] = [
        sec("眼睛为什么会先读完左栏？", order["body"],
            p("网页编号 1、2、3、4 分别对应课件的 A、C、B、D。记住框的位置即可。接下来只拿左上和右上，也就是 1 与 3 来算。")),
        sec("先比较一对，再看一列",
            p("把每块的坐标与类别变成一排数字。排序模型先让区域参考整页上下文，再给两个区域的先后关系打分。教学例里，1 先于 3 的分数是 0.82，反向就是 0.18。"),
            p("矩阵里一列收集的是「有多少其他区域应排在这一块之前」。把这些分数加起来，越小就越靠前。用下方控件走一遍矩阵填值和列和；先对照 1 所在的列。"),
            widget("matrix"),
            backup_detail("reading-order-math", "手算 0.82：Embedding、注意力、点积与 Sigmoid", scoring["body"]),
            detail("矩阵读法、洗牌与真实导出字段", matrix["body"].replace(widget("matrix"), ""))),
    ]

    vision, projection, generation, encoding = m["m6"]["sections"]
    m["m6"].update(title="第三步：同一个模型怎样细读公式和表格？",
        lead="以样本 08 的公式裁图为起点。先学图像怎样进入语言模型，再看任务指令怎样改变输出形式。")
    m["m6"]["sections"] = [
        sec("从公式图到语言模型的输入",
            exp_fig(FORMULA, "样本 08 · 公式裁图", "先看小下标与正文的相对位置。模型仅读取已送入的区域。"),
            p("一小格图像叫 Patch。视觉编码器把格子里的像素变成一排数字，并结合周围图块。这样，一个位置可以带着「这是靠下的小笔画」之类的线索。"),
            flow(["区域图像", "小块像素", "视觉向量", "适配为语言模型输入"], "最后一步用投影器（Projector）。它先合并相邻 2×2 的表示，再把它们改成语言模型需要的向量宽度。"),
            p("语言模型的输入里同时有这些视觉向量和指令的文字向量。它依据指令和已生成的内容，一个 Token 接一个 Token 地写出答案。"),
            detail("进阶：动态图块预算、宽高比与 Figure 3 局部", vision["body"]),
            detail("进阶：投影器 1152 → 4608 → 1024 怎样算", projection["body"])),
        sec("换任务指令，就换输出形式",
            p("同一套 0.9B 权重可以读不同类型的区域。切到「公式」看 LaTeX 如何写上下标，切到「表格」看输出怎样保留行列。"),
            widget("vlm"),
            detail("逐步查看公式 Token 是怎样接续的", generation["body"].replace(widget("vlm"), ""))),
        sec("有了表头文字，怎样保留它覆盖的三列？",
            p("在样本 08，第 3 块的 <i>generalized residual blocks</i> 属于三列。HTML 用 <code>colspan=&quot;3&quot;</code> 保存这个跨度。先记住这个真实输出，再按需要了解训练使用的紧凑编码 OTSL。"),
            detail("动手把两行两列的教学例还原成 HTML", encoding["body"])),
    ]
    m["m6"]["sections"][-1]["anchor"] = "table-encoding"
    m["m6"]["bridge"] = "回到样本 08 实际跑出的框、顺序和成品，核对刚才学到的每一步。"

    trace, raw_json, cross_col = m["m10"]["sections"]
    m["m10"]["sections"] = [
        sec("沿真实解析结果走完四步",
            flow(["样本 08 整页", f'{sample["detBoxes"]} 个检测框', f'{sample["numBlocks"]} 个最终区域块', "Markdown 与 JSON"],
                "以下数字取自样本 08 的实际输出。检测框经过后处理后，最终块列表可以更短。"),
            p(f'在查看器里选第 {b03["idx"]} 块，找跨三列的表头。再选第 {b15["idx"]} 块，核对识别器写出的 LaTeX。'),
            widget("real-pipeline")),
        sec("答辩时怎样解释这些字段？",
            detail("从坐标追回原图、读取检测分数与 block_order", raw_json["body"]),
            detail("跨栏段落合并后，为什么会出现空块？", cross_col["body"])),
    ]
    m["m10"]["bridge"] = "同一页上为什么表头能还原，小下标却会认错？先看模型如何从参考答案中学习。"

    update, settings, labels = m["m7"]["sections"]
    m["m7"].update(title="模型怎样从参考答案学会定位、排序和识别？",
        lead="拿一个下标误读当训练示例，先区分训练与推理，再区分模型在学的两类任务。")
    m["m7"]["sections"] = [
        sec("训练时比较答案，推理时使用已学到的参数",
            p("假设正确下标是 1，模型却更倾向写 l。训练用损失衡量它给正确答案的分数。梯度告诉优化器怎样微调参数，让下一次给正确答案更高分。推理处理新页时直接使用已学好的参数。"),
            widget("training-example")),
        sec("两边分别学什么",
            flow(["布局模块先学框和类别，再学先后", "识别模块先学图文对应，再练按指令作答"], "两条训练线分别获得能力，运行时靠框、类别、顺序与裁图衔接。"),
            p("训练区域识别需要有答案的裁图。论文用现有工具打初稿，较大的模型精修和过滤，再为较难的情况补样本。"),
            backup_detail("training-settings", "B2 · 冻结、29M 与 2.7M、训练参数", settings["body"] + labels["body"])),
    ]

    _, metrics, accuracy, extra, ablation, efficiency = m["m8"]["sections"]
    m["m8"].update(title="论文实验分别回答了什么？",
        lead="先学怎样判一页对错，再分别看效果、布局替换和运行速度。")
    m["m8"]["sections"] = [
        sec("先判错：漏字、错下标、错表头、读乱顺序",
            p("按四个按钮比较标注和预测。在样本 08，小下标读错影响公式指标，合并表头读错影响表格指标。双栏接错由阅读顺序单独统计。"),
            widget("metrics"),
            p("Overall 平均文字、公式和表格三项。例如文字得分 90、公式 80、表格 70，综合分就是 80。阅读顺序另报。"),
            detail("核对指标公式与计分口径", metrics["body"].replace(widget("metrics"), ""))),
        sec("主实验：92.62 是怎样的领先？",
            p("OmniDocBench v1.5 有 1,355 页。论文表中，PaddleOCR-VL-L 综合分 92.62，MinerU2.5 为 90.67，Qwen2.5-VL-72B 为 87.02。下面可以切换分项，看看哪些能力拉开了差距。"),
            widget("results"),
            detail("核对 Table 2 与 S/M/L 设置", accuracy["body"].replace(widget("results"), ""))),
        sec("对照实验：固定识别器，换一套布局",
            widget("ablation"),
            p("这样可以把变化定位到整套布局方案。要知道排序单独贡献多少，还要固定检测框、类别和识别结果，只换排序。"),
            detail("查看 Table S2 与进一步追问", ablation["body"])),
        sec("效率：先对齐设备与运行方式",
            p("在单张 A100 上用 vLLM 批处理，论文比较为约 1.62 页/秒对 1.06 页/秒。显存约 42.1 GB 对 41.9 GB。速度与显存分别读，随后再看 3090 的原生单页实测。"),
            widget("efficiency"),
            detail("查看运行条件与论文原表", efficiency["body"].replace(widget("efficiency"), ""))),
        sec("B3 · 更多论文结果",
            extra["body"].replace("<details ", '<details id="paper-extra" ', 1)),
    ]
    m["m8"]["bridge"] = "论文测的是统一基准。接下来换成实际部署问题：3090 处理八页公开文档时交出了什么？"

    gallery, latency, compare = m["m11"]["sections"]
    m["m11"].update(title="本地实测：同一页，普通 OCR 和文档解析交付什么？",
        lead="先对照样本 05 的合并表头，再用八页实测解释部署开销和现有证据。")
    m["m11"]["sections"] = [
        sec("同一张表，谁能把数字放回表头下？",
            p("样本 05 上，PP-OCRv5 在 1.27 秒交付 298 条文字行；VL v1 在约 26.50 秒交付带合并关系的表格等整页内容。先看合并表头的还原，再看这些输出可以做什么。"),
            widget("ocr-compare"),
            detail("查看原始同页对照记录", compare["body"].replace(widget("ocr-compare"), ""))),
        sec("八页跑通，耗时还受什么影响？",
            p("RTX 3090 原生推理的八页均值为 16.129 秒，采样显存峰值为 5764 MiB。样本 07 输出字符少于 04，却用了更久。八页没有人工标注，记录可以用来核对输出与部署开销。"),
            detail("查看八页原始记录与耗时图", gallery["body"] + latency["body"]),
            p('<a href="#m9">B4 · 查看环境与完整实测</a>')),
    ]
    m["m11"]["bridge"] = "最后挑一个成功例和一个失败例。结论要能指回具体页面和输出。"

    plan, failure, versions, migration, defense = m["m12"]["sections"]
    m["m12"].update(title="从一个错下标，讲清方法的价值与局限",
        lead="同一套流程能还原合并表头，也会读错小字符。先观察错在哪里，再决定该追问哪个阶段。")
    m["m12"]["sections"] = [
        sec("同一页上的成功与失败",
            exp_fig(FORMULA, "样本 08 · 公式局部", "看左侧 x 的下标。原图是 l+1，模型输出为 l+l；同一行右侧对应的 r 下标识别正确。"),
            p("第 3 块表格保留了合并关系，第 15 块公式仍有字符误读。定位原因时先查原图与裁片，再固定同一裁片改变像素预算，观察识别结果是否随之改变。"),
            detail("在真实错例里练一次排查", failure["body"])),
        sec("把结论接回开场",
            p("本文让小型模型集中精力细读有内容的区域。在论文基准上，这套布局加区域识别的方案兼顾了效果与效率。它也依赖前一步框得准、排得好。"),
            p("迁回喷码任务，可以先裁准字符行，再给细笔画留足分辨率。选什么识别器取决于业务要交付的是文字串，还是复杂结构。"),
            detail("更多工程追问", migration["body"]),
            detail("论文 v1、后续版本与实测版本", versions["body"])),
        sec("20 分钟汇报路线",
            '<ol class="handoff-list">' + "".join(
                f'<li><a href="#{mid}"><b>{label}</b></a><span class="talk-time">{minutes} · {pages}</span><p>{cue}</p></li>'
                for label, minutes, mid, cue, pages in TALK_GROUPS
            ) + '</ol>' + detail("四张隐藏备用页对应的知识点",
                '<ul>' + "".join(f'<li><a href="{url}">{number} · {escape(title)}</a></li>' for number, title, url in BACKUP_PAGES) + '</ul>')),
        sec("用追问和陌生文档检验理解",
            detail("练习台下可能问的 8 个问题", defense["body"])),
    ]
    m["m12"]["sections"][2]["anchor"] = plan["anchor"]
    m["m12"]["talk"] = "先指出真实错下标，再说明需要什么证据才能判断原因。最后把两阶段的资源分配接回工业喷码。"

    scope, *appendix = m["m9"]["sections"]
    m["m9"].update(title="B4 · 实测数据与复现环境", lead="被问到这八页是怎么跑的时，用这里的配置与原始记录回答。")
    m["m9"]["sections"] = [
        sec("八页实测与运行条件",
            p("这里使用 RTX 3090 和论文原版 v1 组件，采用 Paddle 原生后端逐页推理。下面可以查看每页的输入、输出与计时。"),
            widget("exp-gallery")),
        sec("复现细节", detail("范围与目的", scope["body"]),
            *(detail(item["title"], item["body"]) for item in appendix)),
    ]
    m["m9"]["bridge"] = "需要回到主讲时，从课件对照选择 P18，继续讲同页结果。"
    return [mid for mid, _, _ in nav]

"""Apply the teaching revision to the existing modules and slide coach."""
import json

from build_v4_helpers import detail, exp_fig, fig, note, p, sec, table

NATIVE = "https://github.com/PaddlePaddle/PaddleX/blob/v3.3.12/paddlex/inference/"
PAGE = "assets/experiment/samples/08_real_mixed_page.jpg"
CROP = "assets/experiment/crops/08_real_mixed_page_b03.jpg"


def widget(name):
    return f'<div data-widget="{name}"></div>'


def question(title, answer):
    return detail("可能追问 · " + title, p(answer))


def flow(labels, caption):
    steps = "".join(f"<li>{label}</li>" for label in labels)
    return f'<figure class="teaching-flow"><ol>{steps}</ol><figcaption>{caption}</figcaption></figure>'


def case(stage, explanation):
    return p(f'<b>贯穿案例 · 样本 08 · {stage}</b>　{explanation} '
             '<a href="#m10">查看同一页实测产物 →</a>')


def retained(section):
    return detail(section["title"], section["body"])


def revise_lessons(parts, experiment_path):
    m = parts
    data = json.loads(experiment_path.read_text(encoding="utf-8").partition("=")[2].strip().rstrip(";"))
    sample = next(s for s in data["samples"] if s["num"] == "08")
    block = next(b for b in sample["blocks"] if b["idx"] == 3)

    m["m0a"]["title"] = "OCR 入门：先找文字，再读文字"
    m["m0a"]["lead"] = "用一次真实识别看懂检测、裁剪和识别。然后想一想，遇到两栏文字或合并表头时还缺哪些信息。"
    intro, history = m["m0a"]["sections"]
    intro["body"] = intro["body"][intro["body"].index("</div>") + len("</div>"):] if intro["body"].startswith('<div class="evidence-note">') else intro["body"]
    m["m0a"]["sections"] = [
        sec("一行文字，先定位再识别",
            p("假设你只想抄下论文页眉的一行话。程序先决定要裁哪里，再决定框里写了什么。框偏了会漏字，框正确也可能认错字符。看下面同一张图的两步结果，再想想一页里还有表格时要额外保留什么。"),
            intro["body"]),
        sec("一页里还有什么要还原",
            p("文字行识别解决录入问题。复杂文档还需要知道哪几行属于同一栏，哪个数字在什么单元格里。进入 M1 前，先记住输出需要由后续用途决定。"),
            retained(history)),
    ]
    ecosystem, identity = m["m0b"]["sections"]
    m["m0b"]["sections"] = [
        sec("按任务理解 PaddleOCR 的能力线",
            '<div class="family-tree"><b>PaddleOCR 工具体系</b><ul>'
            '<li><strong>PP-OCRv5</strong> · 定位与识别文字行</li>'
            '<li><strong>PP-StructureV3</strong> · 组合多个专用模块恢复整页结构</li>'
            '<li><strong>PaddleOCR-VL 原版系统</strong> · PP-DocLayoutV2 做布局，PaddleOCR-VL-0.9B 细读区域</li>'
            '</ul></div>',
            p("这三个入口并行分工。之后看到 0.9B 时，先看它指的是右半程区域识别模型的参数规模。"),
            retained(ecosystem)),
        identity,
    ]
    m["m1"]["sections"][1]["body"] = case("原页与结构", "先看表头覆盖哪些列，以及第 15 块公式中的下标。单行字符串没有保存这些关系。") + exp_fig(PAGE, "样本 08 · 原始混排页", "后面会持续追踪同页第 3 块表格与第 15 块公式。") + p("这里只看样本 08 的任务差异。真实 PP-OCRv5 同页对照使用两种工具都跑过的样本 05，在 M11 比较输出。") + m["m1"]["sections"][1]["body"]
    m["m2"]["sections"][1]["body"] = (
        p("屏幕上看到的图像是像素网格。把相邻像素按固定边长分组，每组就是一个 <b>Patch</b>。Patch 经可学习变换得到一排数字，模型再结合相邻图块形成视觉表示。下游收到多少个位置，还取决于它如何合并这些表示。")
        + widget("patch-budget")
        + case("先找区域", "整页空白和表格内的小字面对不同的分辨率需求。样本 08 在粗阶段先定位，再把各裁图交给细阶段。图中算例只说明几何关系，原始裁片的预算由推理配置决定。")
        + note("Figure 2 的有效面积统计描述版面。它没有计量 Patch、解码步数、检测耗时或设备调度。", "论文事实与解释"))
    m["m2"]["sections"][2]["body"] = m["m2"]["sections"][2]["body"].replace(
        "PPT P04 标题为了简短写成了", "若课件标题写成了").replace("同步修正提醒（对应新版 P04）", "课堂口径")
    m["m3"]["sections"][0]["body"] = (
        p("读 Figure 3 时先追一条箭头。左侧整页图像进入 VRFM，输出区域框、类别和阅读关系。裁图程序回到原图取像素，类别决定给右侧识别器什么指令。组装阶段把结果接回整页。")
        + fig("figure-3", "Figure 3", "从左侧整页输入追到右侧的区域识别与整页重建。每一步核对上游交了哪些数据。")
        + case("定位 → 识别 → 重建", f"第 3 块为 <code>table</code>，框为 <code>{[int(x) for x in block['bbox']]}</code>。成品包含跨列及跨行的 HTML 单元格。")
        + flow(["整页图像", "区域框、类别、页面关系", "区域裁图与任务指令", "单块结果", "整页结构化文档"], "教学导图 · 展开 Figure 3 的主数据流。")
        + widget("pipeline"))
    m["m4"]["sections"] = [
        sec("用真实框解释位置、类别与检测分数",
            case("区域检测", "从样本 08 找到第 3 块表格。框决定下一步裁哪些像素，类别决定走表格识别。"),
            exp_fig(CROP, "样本 08 · 第 3 块", "本站依据最终输出框从原页重建裁片。实际送入模型还会经过预处理。"),
            p(f"框为 <code>{[int(v) for v in block['bbox']]}</code>。站点数据按框 IoU 在检测列表中匹配到的分数为 <b>{block['detScore']:.4f}</b>。它衡量检测候选，JSON 里的识别文本没有对应的字符置信度。")),
        sec("从像素到候选区域",
            p("<b>特征图</b>把原始像素换成更容易判断的线索，网格上的每个位置存着一排数字。较细的尺度能保留边界和小字，较粗的尺度看得到表格轮廓。RT-DETR 把不同尺度的信息组织起来交给候选区域处理。"),
            flow(["纸面像素与线条", "多尺度特征", "筛选初始候选查询", "解码器读取对应局部特征", "预测类别与框"], "教学简化 · RT-DETR 的流程。Figure 4 主要展示它与阅读顺序头的接口。"),
            p("<b>查询向量</b>是一个待确定区域的表示。检测解码器用它读取特征，更新候选位置及类别线索。输出头从同一个候选分别给出位置与类型。观察样本 08：如果类别猜成正文，系统可能发文字识别指令。若坐标少覆盖第一行，即使类别正确，下游裁图也缺一行。"),
            fig("figure-4-detection", "Figure 4 · 检测局部", "在 RT-DETR 的出口停下，看框和类别如何接到排序。")),
        sec("检查输出，再交给排序",
            question("RT-DETR 给出 table 后，还缺哪些结果？", "要确定页面中各区域的先后关系，并识别表格裁图以恢复单元格和内容。先核对框是否盖住表头，再看类别是否走对识别分支。"),
            p("上台时指着真实表格框，说明这个模块交出的三项信息与各自用途，再切换到区域排序。")),
    ]
    m5 = m["m5"]["sections"]
    m5[0]["title"] = "固定区域身份，再比较两种读法"
    m5[0]["body"] = p("固定四个框的空间身份。1 左上，2 左下，3 右上，4 右下。按行扫会得到 <code>1 → 3 → 2 → 4</code>，按栏读则是 <code>1 → 2 → 3 → 4</code>。数字是区域身份，在计算中保持不变。") + widget("order")
    m5[1] = sec("0.82 从哪里来",
        p("框坐标和类别先编码成一排数字，叫区域 <b>Embedding</b>。起初每个框只带自己的信息。6 层 Transformer 逐层更新这些表示，例如左栏正文可以参考左栏标题的位置及类别。"),
        detail("补一点前置 · Self-Attention 怎样读附近区域？",
            p("同一组区域各自生成三排数字。Query（Q）表示当前区域要找什么，Key（K）表示另一个区域可如何被匹配，Value（V）表示匹配后读取的内容。一个框可以同时参考多个框。")
            + p("把某个查询与两个候选的缩放后分数简化为 <code>[0, ln 3]</code>。Softmax 先取指数得 <code>[1,3]</code>，再除以总和得 <code>[0.25,0.75]</code>。假设两候选的 Value 用一个数代表，分别为 <code>2</code> 和 <code>6</code>，汇总即 <code>0.25×2+0.75×6=5</code>。真实层对向量逐维加权，各层持续更新区域表示。")),
        p("接下来换到排序关系头。它把更新后的每个区域表示分别投影出一对新的 Q、K，用来给区域成对打分。此处的输出是先后分数，计算到 Sigmoid 就能用于排序，不再汇总 Value。"),
        fig("figure-4", "Figure 4", "先看坐标、类别与 Transformer，再在下排沿关系头、点积、Sigmoid、补全和排序逐步追踪。"),
        flow(["框坐标和类别", "位置与类别 Embedding", "上下文化区域表示", "关系头 Q / K", "点积与 Sigmoid"], "原创教学导图 · Figure 4 中产生矩阵分数的路径。"),
        p("用教学向量 <code>q₁=[1,0.5]</code> 和 <code>k₃=[1,1]</code>。点积是对应项相乘再相加，得到 <code>1×1 + 0.5×1 = 1.5</code>。Sigmoid 把它变成 <code>1/(1+exp(−1.5))≈0.818</code>，显示为 0.82。用 1 减原分数得到约 0.18。"),
        question("为什么这里用 Sigmoid？", "每一对区域单独判断先后，区域 1 可以同时排在区域 2 和区域 3 之前。注意力里的 Softmax 则把一个查询对多个输入的分数化成总和为 1 的汇总权重。"))
    m5[2]["body"] = m5[2]["body"].replace("即便检测器吐出来的框顺序是乱的，最终算出来的阅读路径依然稳稳指向", "演示只重排同一套教学分数，没有重跑模型，因此路径仍为").replace("真实页面有时还可能出现极少数并列或循环冲突，需要后处理规则打破。", "真实成对分数可能冲突；这里的列和把局部关系汇总为一个排序分数。")
    m5[2]["body"] = m5[2]["body"].replace(
        "去 M10 看 RTX 3090 真实跑出的 17 块阅读顺序图与 JSON block_order", "到 M10 对照阅读顺序图与 JSON 字段")
    m5[2]["body"] += case("排序与导出", "样本 08 第 3 块表格在最终列表里有位置，导出的 <code>block_order</code> 却为 <code>null</code>。此字段只对配置选定的类别编号，不能用它还原内部 N×N 分数。")
    m["m6"]["lead"] = "顺着一块公式裁图，从像素分块走到 LaTeX。再回到样本 08 的第 3 块表格，看结构标记怎样还原合并单元格。"
    m["m6"]["sections"] = [
        sec("从公式像素到视觉向量",
            p("图片由像素组成。Patch Embedding 将每个小块的像素转换成一排可学习的数。视觉编码器用注意力把图块间的线索结合起来，例如某个小字符和基线之间的上下位置关系。"),
            widget("patch-budget"),
            p("固定方形尺寸容易改变细长公式的比例，直接把整页一律缩小会使小字难辨。论文使用 NaViT 风格动态分辨率。原版处理器按预算调整图像，尽量保留宽高比，再把宽高对齐到 14×2 的倍数。计算代价还取决于视觉编码器、区域数量和解码长度。"),
            fig("figure-3-vlm", "Figure 3 · 区域识别", "右半部把同一块裁图送入视觉编码器。正文 §3.1.2 补充了中间的投影器。")),
        sec("Projector 怎样把图像交给语言模型",
            p("语言模型在每个输入位置接收固定宽度的向量。原版视觉表示每个 Patch 有 1152 个值。公开实现先归一化，再把相邻 2×2 的四个位置合并成一组，得到 4608 维输入，经 <code>4608 → 4608 → 1024</code> 两层线性变换，中间用 GELU 做非线性变换。对应的视觉序列长度缩为四分之一。"),
            flow(["4 个视觉位置 × 1152 维", "2×2 归组 · 1 × 4608", "两层 MLP · 中间 GELU", "1 个语言输入位置 × 1024 维"], "原版公开实现的张量宽度。示例四个位置构成一个完整合并组。"),
            p("用小向量看两次计算。假设输入 <code>[1,2]</code>，第一层计算 <code>[1+2, 2×1−2]=[3,0]</code>。GELU 后约为 <code>[2.996,0]</code>。第二层把 <code>[a,b]</code> 映射到 <code>[a,b,a+b]</code>，输出约 <code>[2.996,0,2.996]</code>。这里 2→2→3 是教学维度，向量的数字和权重都是自设的。"),
            question("语言模型拿到的是图像、向量，还是文字？", "它在输入的图像占位处接收视觉向量，在指令位置接收文字 Token 的 Embedding。Projector 的出口仍是向量。"),
            p(f'<a href="{NATIVE}models/doc_vlm/modeling/paddleocr_vl/_projector.py">查原版 PaddleX 投影器</a> · <a href="https://huggingface.co/PaddlePaddle/PaddleOCR-VL/blob/main/config.json">查公开模型配置</a>')),
        sec("图像和任务指令共同决定下一步生成",
            p("公式任务把图像向量、<code>Formula Recognition:</code> 的文字向量和已生成前缀一起作为上下文。ERNIE 逐个预测后续 Token。3D-RoPE 给位置比较提供图像的行列等信息，本节只需要知道它帮助模型区分空间位置。"),
            widget("vlm"),
            widget("formula-prefix"),
            question("为什么同一套模型也能识别表格？", "系统依据区域类别切换任务指令。训练包含多类区域图与对应答案格式，因此同一模型可按要求生成不同类型的输出。")),
        sec("表格结构怎样进入最终 Markdown",
            exp_fig(CROP, "样本 08 · 合并表头", "观察横跨三列的表头和纵跨三行的首列。"),
            p("OTSL 用控制标记表示网格。用一张两行两列的缩小教学表，跟踪 <code>&lt;fcel&gt;</code> 起始单元格、<code>&lt;lcel&gt;</code> 延续左侧单元格、<code>&lt;nl&gt;</code> 换行，最后把它还原到 HTML。"),
            widget("table-structure"),
            p("复杂表格的行列合并由 HTML 的 <code>rowspan</code> 和 <code>colspan</code> 表达，最终可以直接嵌入 Markdown 文件。真实公开产物保留了 HTML，交互里的中间 OTSL 仅用于教学。"),
            case("真实输出", "查看第 3 块的原始 HTML 和渲染结果，再找出两个合并方向。")),
    ]
    m["m6"]["sections"][-1]["anchor"] = "table-encoding"
    m["m7"]["sections"] = [
        sec("一次训练更新和一次推理分别做什么",
            case("错例进入训练教学", "第 15 块的公式把下标里的 1 识成了 l。这里用已观察的错误构造一条示例训练样本。"),
            widget("training-example"),
            question("冻结检测器以后它还会工作吗？", "冻结指优化器不更新这部分参数。系统仍需获得检测结果供排序使用，检测的前向计算或预先缓存的结果仍有用途。")),
        sec("两条训练线分别在学什么",
            table(["训练对象", "阶段 1", "阶段 2"], [
                ["VRFM", "RT-DETR 核心从 PP-DocLayout Plus-L 初始化，学习定位与类别", "固定检测核心，训练 Pointer Network。用成对顺序标签与 GCE 计算排序损失"],
                ["0.9B 区域识别", "29M 图文样本做预适配，视觉编码器和语言模型用已有权重初始化", "2.7M 指令样本做任务微调，论文 Table 1 两阶段均写 All 可训练"],
            ]),
            p("成对排序和生成公式需要不同监督。GCE 是论文用于排序的损失，旨在减轻含噪标签的影响。29M 与 2.7M 是两阶段规模，独立样本总数需要另查重叠状况。"),
            detail("核对 Table 1 的训练设置",
                fig("table-1", "Table 1", "先看两阶段的训练对象与图块预算，再按需核对学习率、批次和上下文长度。")
                + p("论文中的三个阶段划分各有用途：系统推理分布局和识别，VRFM 训练分检测和排序，0.9B 训练分对齐和任务微调。"))),
        sec("真实答案怎样准备",
            p("PP-StructureV3 提供伪标注初稿，较大的 VLM 对照原图精修，再进行过滤。论文还针对手写、旋转表格等弱项补合成样本。训练用到的数据与最后测表现的数据有不同职责。"),
            detail("查看数据构建原图",
                fig("figure-s1", "Figure S1", "图示给出文本数据如何整合来源、自动标注与筛选。", source="补充材料"))),
    ]
    m8 = m["m8"]["sections"]
    m8[0]["title"] = "先问清楚做了哪三组对照"
    m8[0]["body"] = table(["研究问题", "看哪里", "对比口径"], [
        ["解析效果怎么样？", "正文 Table 2", "同一基准看综合分和分项，再读同权重 S/M/L"],
        ["替换布局模块后怎样？", "补充材料 Table S2", "固定 0.9B，比较 PP-DocLayout 与整套 VRFM"],
        ["在什么条件下更快？", "正文 Table 7、补充材料 Table S4", "吞吐、显存及运行设置一起读"],
    ])
    m8[1]["body"] += case("分项指标", "第 3 块若漏了合并格，先看表格结构指标。第 15 块认错下标可影响公式 CDM。双栏段落交换则看独立的 Reading Order Edit。") + p("教学算例：Text Edit=0.1、Formula CDM=80、Table TEDS=70 时，Overall 为 <code>(90+80+70)/3=80</code>。真实 92.62 对应论文的综合评测口径。")
    m8[2]["title"] = "精度 · 92.62 从哪些分项来"
    m8[3]["title"] = "按需核对 · 图表、语种与纯表格结构"
    m8[3]["body"] = detail("查看元素级结果与原表", m8[3]["body"])
    m8[4]["title"] = "布局对照 · 识别器固定时发生了什么"
    m8[4]["body"] = (
        p("固定 0.9B 识别器后，替换整套布局方案，得分从 <code>89.96 → 92.62</code>，视觉 Token 从 <code>2347 → 2561</code>。")
        + question("排序网络单独贡献了 2.66 分吗？",
            "这组实验一次替换了整套布局。若要量化排序的贡献，可以固定检测框、类别、裁图与识别输出，只换排序，再独立比较阅读顺序和最终解析。论文也没有报告 3D-RoPE、GCE 或投影 MLP 的单项消融。")
        + detail("查看 Table S2 原表", fig("table-s2", "Table S2", "看固定 0.9B 的两行，再和更换识别器的其他对照区分开。", source="补充材料"))
        + p("多出的 Token 可能来自更多或不同尺寸的裁图。找回细小区域需要区域召回与裁片级对照才能验证。"))
    m8[5]["title"] = "效率 · 先读设备、后端和批量条件"
    m["m9"]["sections"][1]["body"] = detail("查看本地软件栈", m["m9"]["sections"][1]["body"])
    m["m9"]["sections"][3]["body"] = detail("查看三次排障和判断依据", m["m9"]["sections"][3]["body"])
    m["m10"]["title"] = "追踪样本 08：框、合并表头与公式错例"
    m["m10"]["lead"] = "回到贯穿案例，用真实布局图、坐标和最终内容核对前面学过的每一步。"
    m10 = m["m10"]["sections"]
    m10[0]["title"] = "在同一页切换看框、排序与内容"
    m10[1]["title"] = "对着实验记录读 JSON"
    m10[2]["title"] = "跨栏段落合并后，为什么 #10 是空的？"
    m10[0]["body"] = (
        p("先点 #03 表格看合并格，再点 #15 公式找错读的下标。切到阅读顺序图查看模型公开的可视化结果。需要理解空文本块时，换到样本 01 比较 #09 和 #10。")
        + widget("real-pipeline")
        + p("区域裁片由原图按输出框加边距重建。真实模型输入还经过尺寸调整等预处理。"))
    m10[1]["body"] += p(f'<a href="{NATIVE}pipelines/paddleocr_vl/result.py">查看 PaddleX 3.3.12 导出实现</a>。<code>block_id</code> 是最终列表 0 起的索引，网页 <code>#03</code> 是从 1 起的显示编号。<code>block_order</code> 仅给选定类别顺次编号，表格等为 <code>null</code>。')
    m["m11"]["lead"] = "读完全部 8 页计时记录，再用样本 05、07 看不同页面为什么需要分别核对。真实同页对照保留两种工具的输出。"
    m11 = m["m11"]["sections"]
    m11[1] = sec("八页耗时能说明什么",
        table(["指标", "实测", "口径"], [
            ["初始化", "1.725 s", "权重已在本地缓存"],
            ["首帧预热", "13.617 s", "单独记录，稳态均值另算"],
            ["单页端到端", "8.604–26.498 s，均值 16.129 s", "RTX 3090，原生 Paddle，本地 batch=1"],
            ["显存采样峰值", "5764 MiB，约 5.63 GiB", "每 0.1 秒采样；采样值可能错过瞬时峰值"],
        ]),
        widget("latency-scatter"),
        p("样本 07 输出 5,710 字符、27 个非空后处理块，耗时 23.477 秒。样本 04 输出 6,550 字符、20 块，耗时 16.386 秒。字符量单独解释不了这个反例。非空块来自最终产物，不能当作 VLM 调用计数。"),
        detail("看这 8 页的相关性与敏感性", p("字符量与页耗时 Pearson r=0.828，非空块数与页耗时 r=0.400。暂去掉最长的样本 05，两者分别变成 0.699 和 0.848。八页样本很容易受单页影响。逐阶段计时、实际输入/生成 Token 和调度记录能帮助区分开销。")),
        question("怎样验证区域数的影响？", "固定硬件、后端、区域尺寸与生成设置，改变送入识别器的区域数，同时记录实际调用、视觉前向和解码时间。另做固定区域数的长度对照。"))
    m["m11"]["quiz"][0]["opts"][m["m11"]["quiz"][0]["a"]] = "样本 07 有更多非空块，区域开销是可检验的解释，现有的页级计时无法确定各因素贡献"
    m["m11"]["quiz"][0]["why"] = "字符量更少的样本也可能更慢。当前数据只支持观察与假设，需逐块计时和控制变量验证。"
    m["m11"]["takeaway"] = "八页都完成推理，端到端均值 16.129 秒。样本 07 提醒我们检查区域数与生成长度等因素。同页 OCR 和文档解析交付的结构不同。"
    m["m12"]["sections"][3]["body"] = p("选一道问题，先写下观察及证据，再给出一项能检验原因的操作。最后展开参考答案。") + widget("defense-trainer")
    for item in m["m12"]["challenge"]:
        item["answer"] = item["answer"].replace("排序给出该表格在整页的 block_order", "整页结果列表保留表格位置，样本 08 的表格 block_order 为 null，内部排序矩阵未导出").replace("耗时由生成长度与分块次数共同决定", "输出长度和非空块数是可能的影响因素，需分阶段计时验证")
    m["m12"]["sections"][0]["body"] = p("先比较样本 08 的公式裁图片段与 LaTeX 输出，再走一次反向检查。先查框，再查输入尺寸和笔画，最后用同一裁图做受控识别。复述时要带上已知信息和缺失证据。") + widget("error-inspector")

    report = sec("20 分钟汇报怎么讲",
        table(["时间", "讲到哪", "用什么支撑"], [
            ["0–3 分钟", '<a href="#m1">文档解析的问题</a>', "从样本 08 的合并表头问起，说明认字之外还要还原什么。"],
            ["3–10 分钟", '<a href="#m3">论文方法</a>', "沿 Figure 3 走框、类别、顺序、区域识别和拼装。手算一对排序分数，再展示一个合并格。"],
            ["10–14 分钟", '<a href="#m8">训练与论文证据</a>', "一句话说清布局、识别分别怎么训练。用 92.62、布局对照与效率回答三个不同的问题。"],
            ["14–18 分钟", '<a href="#m10">实测案例</a>', "从第 3 块成功例走到第 15 块错例，再交代 8 页 RTX 3090 的计时条件。"],
            ["18–20 分钟", "贡献与局限", "讲清先布局再细读的价值，以及布局漏检、公式细节和真实任务评估的边界。"],
        ]),
        question("这篇论文的创新主要在哪里？",
            "系统把区域定位排序和区域内容识别拆开，同时为两端分别设计 VRFM 与小型多任务 VLM。论文给出了整套系统的精度和效率结果，也给出了固定识别器时替换整套布局的对照。单个机制的贡献需要对应消融。"))
    report["anchor"] = "report-plan"
    m["m12"]["sections"].insert(0, report)

    talks = [
        "指着圈出的行框解释检测，再展示同一行的识别结果。接下来问跨栏和表格需要哪些额外信息。",
        "先分清 PaddleOCR 平台、三条任务线与 0.9B 组件，再交代这篇论文为什么采用先布局、后识别。",
        "用真实混排页提问：只给一串字，能否恢复表头和每栏的段落？再引出整页解析。",
        "用面积统计交代空白与细节的矛盾，用 2×2 合并后的位置数解释从 Patch 到视觉序列。",
        "沿 Figure 3 按顺序读完框、类别、裁图、识别结果和整页重建，再指给听众看样本 08 的同一块表格。",
        "拿样本 08 的框说明检测器给出的坐标、类别和分数，接着解释候选查询如何找区域。",
        "固定四块身份，用 1 和 3 做一次点积、Sigmoid、反向补全，再解释列和。最后区分内部排序与导出字段。",
        "沿公式裁图讲清 Patch、视觉编码、Projector、指令与生成。用合并表头说明结构输出何时进入 Markdown。",
        "用一个下标错例解释训练答案和损失。再区分检测核心冻结与 0.9B 两阶段适配。",
        "按精度、布局对照、效率三个问题读表。说明 92.62 的来源，指出可以独立归因的范围。",
        "讲清 3090、环境版本、原版组件与 8 页样本范围。把排障留作追问材料。",
        "用样本 08 第 3 块说明框、最终编号与 HTML 内容。导出 block_order 可为空，检测分数与识别质量要分别读。",
        "交代八页范围，比较样本 04 和 07，再说样本 05 的两种输出能力和各自耗时。性能根因留待阶段计时。",
        "用下标识别错例交代观察和验证办法，再回到喷码与档案入库如何选工具。",
    ]
    ids = ["m0a", "m0b", *(f"m{i}" for i in range(1, 13))]
    for module_id, talk in zip(ids, talks, strict=True):
        m[module_id]["talk"] = talk


def revise_slide_guide(guide):
    guide[15]["cue"] = "整页进入 PP-DocLayoutV2，得到区域并预测阅读顺序。看最终第 3 块 HTML 和第 15 块 LaTeX。表格 block_order 为 null，内部矩阵未导出。"
    guide[15]["key"] = "教学裁片按最终坐标加边距重建，最终列表位置、导出 block_order 与排序模型分数各有用途。"
    guide[9]["cue"] = "面积均值帮助解释背景开销。用 Patch 数和合并后的视觉位置数演示预算，实际耗时还需结合运行设置。"
    guide[20]["qa"] = "为什么 Token 增加而得分也提高？表中给出整体结果。漏检是否减少，需要用区域召回和裁图对照检查。"
    guide[23]["task"] = "说明 8 页实测的范围，用样本 07 讲字符量解释不了所有耗时，再比较 PP-OCRv5 和结构化解析的输出。"
    guide[23]["cue"] = "8 页均值 16.129 秒，采样峰值 5764 MiB。样本 07 输出字符少于 04 却更慢。块数是线索，调用次数和各阶段耗时待测。"

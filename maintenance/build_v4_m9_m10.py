# -*- coding: utf-8 -*-
"""V4 Part II Modules M9–M10: Real RTX 3090 setup, troubleshooting, and interactive real-pipeline tracer."""
from build_v4_helpers import p, note, detail, codeblock, table, sec, slides_meta


def build_m9_m10(base_m9):
    out = {}

    # ---------------- M9 ----------------
    m9 = dict(base_m9)
    m9.update(
        id="m9",
        num="09",
        part="第二篇 · 真机复现与工程",
        shortTitle="环境配置与原版复现",
        duration="约 15 分钟",
        ppt="新版 P22（旧版 P13）",
        pptIs="P22",
        pptMl="P13",
        slides=[22],
        slidesIs=slides_meta("is", [22]),
        slidesMl=slides_meta("ml", [13]),
        title="从零把论文模型跑起来：环境搭建、真实踩坑与原版验真",
        lead="看懂论文只是第一步，真正把模型在实验室 RTX 3090 上装起来、解决报错、亲眼看着它吐出结构化结果，这套能力以后复现任何计算机视觉论文都用得上。",
        goal="能用大白话讲清 Conda 隔离环境、驱动/框架/权重各自管什么、如何确认跑的是论文原版 v1 且真用了 GPU，并复盘本次遇到的三个真实环境坑。",
        sections=[
            sec(
                "一、为什么要自己动手跑？这次实验打算验证到哪一步？",
                p("在课堂汇报里，最容易显得虚的是“全程只念论文表格”。自己把模型跑通至少有三层真实价值：① 验证论文原版流水线在消费级单卡上到底能不能跑、吃多少显存、一页要等多久；② 亲眼看到原始 JSON 和 Markdown 输出长什么样，而不是只看论文挑出来的漂亮样例；③ 亲手抓出模型在真实页面上的失败边界，上台回答老师追问才硬气。"),
                p("同时我们必须<b>先划清实验边界</b>：本次在单张 RTX 3090 上，使用官方发布的原版 v1 权重，对 <b>8 页覆盖 5 类典型版面的公开文档</b>（全部来自公开论文页面，不含任何内部业务数据）运行完整推理，并增加普通文字识别模型 <b>PP-OCRv5</b> 作同页对照。这属于<b>原版模型小样本推理验证</b>，<b>不是</b>重新训练模型，也<b>没有</b>人工标注真值（GT），因此不宣称复现论文的 92.62 精度分。"),
            ),
            sec(
                "二、零基础看懂这套软件栈：每个零件负责什么？",
                p("很多同学一配深度学习环境就头大，其实把每一层的分工想成“盖房子”，就一点不神秘了："),
                table(
                    ["层级", "本次实测版本（脱敏记录）", "用大白话讲它在干嘛", "怎么确认它装对了？"],
                    [
                        ["GPU 显卡与驱动", "RTX 3090（24 GB）· 驱动 550.163.01", "干重活的算力车间；驱动负责让系统认出显卡，支持最高 CUDA 12.4。", "终端敲 <code>nvidia-smi</code> 能看到 RTX 3090 和 24576 MiB 显存。"],
                        ["独立 Conda 环境", "新建隔离环境 · Python 3.11.16", "给自己单独隔出一间实验室，装删包绝不会把师兄师姐正在跑的旧环境弄坏。", "敲 <code>which python</code> 指向自己的新环境目录，而非系统或他人环境。"],
                        ["深度学习框架", "PaddlePaddle-GPU 3.2.1（cu118）", "把矩阵乘法和神经网络送进显卡算的底层引擎（CUDA 12.4 驱动向下兼容 cu118）。", "Python 里 <code>paddle.is_compiled_with_cuda()</code> 返回 <code>True</code>。"],
                        ["流水线与上层 API", "PaddleX 3.3.12 + PaddleOCR 3.3.2", "把“加载布局模型 → 裁图 → 调 0.9B 识别 → 拼 Markdown”串好的管家。", "查 <code>PaddleOCR-VL.yaml</code> 确认默认加载原版两阶段组件。"],
                        ["模型权重文件", "PP-DocLayoutV2 + PaddleOCR-VL-0.9B", "真正学过海量文档的“大脑参数”，代码只是骨架，权重才是本领。", "核对本地缓存目录里的文件体积与 SHA256 指纹，确认完整无损。"],
                    ],
                ),
            ),
            sec(
                "三、如何证明跑的是论文原版 v1，而不是最新版默认 Pipeline？",
                p("这是答辩里极容易被追问的问题：百度官方仓库一直在更新，后续已经推出了 PaddleOCR-VL-1.5（把布局检测换成了多边形实例分割模型 <code>PP-DocLayoutV3</code>）。如果直接装最新版一路默认跑，就会把不同版本的架构混为一谈。"),
                p("我们用了三道实证把版本锁死在论文原版 v1：① 锁定 <code>paddleocr==3.3.2</code> 与 <code>paddlex==3.3.12</code>（该发布线默认配置即为原版 v1）；② 实际检查配置 <code>configs/pipelines/PaddleOCR-VL.yaml</code>，确认布局模块为 <code>PP-DocLayoutV2</code>、识别模块为 <code>PaddleOCR-VL-0.9B</code>；③ 记录实际下载并加载的权重文件体积与 SHA256 哈希前 16 位："),
                table(
                    ["模块角色", "官方模型名", "核心权重文件", "实测体积", "SHA256（前 16 位）"],
                    [
                        ["粗阶段布局与排序（对应论文 VRFM）", "PP-DocLayoutV2", "inference.pdiparams", "202.34 MB", "<code>45404a84c9fdf91d</code>"],
                        ["细阶段视觉语言识别", "PaddleOCR-VL-0.9B", "model.safetensors", "1,828.44 MB", "<code>3085f1042e184f68</code>"],
                        ["普通 OCR 基线对照（无版面/表格模块）", "PP-OCRv5_server_det/rec", "官方本地缓存", "—", "官方默认缓存"],
                    ],
                ),
                note("<b>核验细节（加分发现）：</b>检查已下载的 <code>PaddleOCR-VL/preprocessor_config.json</code> 发现，官方发布权重默认 <code>min_pixels = 147,384</code>、<code>max_pixels = 2,822,400</code>，与 CVPR 论文评测 L 档的 <code>[3,136, 627,200]</code> 并不完全相同。正因为亲手查了配置文件，我们才如实标明这是“原版模型默认推理验证”，而不夸大成“严格对齐论文 L 档评测”。", "原始配置实证"),
            ),
            sec(
                "四、真实踩过的 3 个工程坑（以及通用排查思路）",
                p("实验室复现很少一路顺风。下面这 3 个都是本次真实遇到的报错，记住排查思路，以后换任何论文都用得上："),
                table(
                    ["真实报错现象", "为什么会这样？", "怎么解决的？", "可迁移的通用习惯"],
                    [
                        ["<b>坑 1：</b>复用已有 Paddle 3.0.0 环境加载 <code>PP-DocLayoutV2</code> 报错 <code>Type of attribute: strides is not right</code>", "新发布的 PIR 静态图模型使用了新版算子属性格式，旧版 Paddle 3.0.0 不认识。", "<b>绝不改动已有旧环境</b>，新建独立 Python 3.11 Conda 环境，安装 <code>paddlepaddle-gpu==3.2.1</code>。", "遇算子/序列化报错先看框架版本下限；多人共用服务器永远先建隔离环境。"],
                        ["<b>坑 2：</b>下载权重一直卡住不动，终端没报错也没进度", "跳过源检测后程序默认连向 HuggingFace，服务器直连海外节点卡在 TCP 握手（<code>SYN-SENT</code>）。", "显式指定环境变量 <code>PADDLE_PDX_MODEL_SOURCE=BOS</code>，切回国内百度对象存储官方源高速拉取。", "下载卡死时用网络状态检查确认连向哪个地址，优先切官方国内镜像源。"],
                        ["<b>坑 3：</b>权重加载成功，首帧推理报错 <code>only 0-dimensional arrays can be converted to Python scalars</code>", "环境里装了较新的 <code>numpy 2.4.6</code>，移除了对 1 维单元素数组的隐式标量转换，与 PaddleX 3.3.12 冲突。", "在隔离环境里把 NumPy 降级到兼容版本 <code>numpy==1.26.4</code>，全部 8 页一次跑通。", "看到数组转标量/废弃 API 报错，第一时间查 <code>numpy.__version__</code> 是否误升 2.x。"],
                    ],
                ),
            ),
            sec(
                "五、核心代码只有 10 行 + 如何确认程序真在用 GPU？",
                p("别被庞大的仓库吓到，自己动手跑通一页文档并保存全部产物，核心代码其实只有下面这几行。你可以展开直接复制到实验室服务器上亲手跑一遍："),
                detail(
                    "展开：2 分钟亲手跑通命令与 10 行核心代码（可复制）",
                    codeblock(
                        "# 1. 激活隔离环境并锁定国内官方源\n"
                        "conda activate <你的隔离环境名>\n"
                        "export PADDLE_PDX_MODEL_SOURCE=BOS\n"
                        "export PADDLE_PDX_DISABLE_MODEL_SOURCE_CHECK=True\n\n"
                        "# 2. 一行命令确认 GPU 与环境可用\n"
                        "python -c \"import paddle, paddleocr, numpy; print(paddle.__version__, paddle.is_compiled_with_cuda(), paddleocr.__version__, numpy.__version__)\"",
                        "终端准备与环境自检命令",
                        "bash",
                    )
                    + codeblock(
                        "from paddleocr import PaddleOCRVL\n\n"
                        "# 实例化原版 v1 流水线（关闭无需的旋转分类与曲面去畸变，聚焦核心两阶段）\n"
                        "pipeline = PaddleOCRVL(\n"
                        "    use_doc_orientation_classify=False,\n"
                        "    use_doc_unwarping=False,\n"
                        "    use_layout_detection=True,   # 开启粗阶段 PP-DocLayoutV2\n"
                        "    use_chart_recognition=False, # 保持默认配置（M12 会专门分析这项影响）\n"
                        "    device=\"gpu:0\",\n"
                        ")\n\n"
                        "# 对一页文档执行完整解析并保存可视化图、JSON 与 Markdown\n"
                        "res = list(pipeline.predict(\"samples/08_real_mixed_page.png\"))[0]\n"
                        "res.save_to_img(\"out\")       # 布局检测框图 + 阅读顺序连线图\n"
                        "res.save_to_json(\"out\")      # 每块的 bbox、类别、顺序与内容\n"
                        "res.save_to_markdown(\"out\")  # 可直接阅读或导入知识库的 Markdown",
                        "最小可运行推理代码（10 行核心）",
                        "python",
                    ),
                ),
                p("<b>怎么确认它真在用 RTX 3090，而不是偷偷回退到 CPU？</b>看三处实证就够了：① 启动日志打印 <code>cuda: True</code> 与 <code>gpu_cnt: 1</code>；② 推理期间另开终端跑 <code>nvidia-smi</code>，会看到 GPU 显存占用从空闲约 700 MiB 跃升到 <b>5,528–5,764 MiB</b>（纯 CPU 推理显存不会涨）；③ 单页耗时约 9–26 秒（如果 0.9B VLM 掉到 CPU 跑，一页往往需要几分钟以上）。"),
            ),
            sec(
                "六、顺手算一笔时间账：为什么这次选 8 页而不是盲目跑 1,355 页？",
                p("我们用本地实测的原生均值 <b>16.1 秒/页</b> 填进下面估算器就会发现：在原生单页（<code>batch_size=1</code>、未搭 vLLM 服务）模式下，跑完 OmniDocBench v1.5 全量 1,355 页纯推理就要 <b>6 个多小时</b>，且还需另配官方评测环境与 XeLaTeX 算公式 CDM。因此针对课程汇报，优先用 8 页覆盖 5 类典型版面的公开文档跑通整套流程、留全证据并做普通 OCR 对照，是最务实的科研策略。"),
                '<div data-widget="reproduction" data-default-sec="16.1"></div>',
            ),
        ],
        takeaway="复现论文最值钱的不是最后那一行跑通命令，而是隔离环境、锁定原版架构与权重哈希、定位框架/网络/NumPy 冲突，以及用显存和日志证明 GPU 真在干活的整套工程习惯。",
        talk="新版 P14 开场花 20 秒自然带过自己建独立环境、解决 Paddle 3.0 / 国内 BOS 源 / NumPy 2.4 三个小坑的过程，立刻就能让老师听出来“这是学生真自己上手调通的，不是拿网图凑的”。",
        practice="不看提示，用 60 秒回答：“你怎么确认自己跑的是论文原版模型而不是新版？配环境时踩了哪几个坑？怎么确认程序真用了 GPU？”",
        refs=["实测原始运行日志 eval_run.log 与 eval_summary.json（2026-12-14）", "PaddleOCR 3.3.2 官方配置文件 PaddleOCR-VL.yaml 与权重 preprocessor_config.json"],
        rehearsalRubric=[
            "能说清为什么在多人服务器上要建独立 Conda 环境而不改旧环境。",
            "能说出通过锁定版本、检查 YAML 与核对权重哈希确认运行的是原版 v1。",
            "能流畅复述 Paddle 3.0 算子错、BOS 源切换、NumPy 2.4 降级中的至少两处真实排查。",
            "能说明如何用显存跳升（~5.6 GB）和日志确认程序真正跑在 RTX 3090 上。",
            "能诚实区分“8 页官方权重推理验证”与“完整训练复现 / 全量基准评测”。",
        ],
        bridge="环境彻底跑通了，权重也稳稳装进了 RTX 3090。下一节 M10，我们拿一张真实混排论文页，亲手点击模型框出来的每一个区域，追踪数据是怎么一步步变成 JSON 和 HTML 表格的。",
    )
    out["m9"] = m9

    # ---------------- M10 ----------------
    m10 = {
        "id": "m10",
        "num": "10",
        "part": "第二篇 · 真机复现与工程",
        "shortTitle": "追踪真实 Pipeline 运行",
        "duration": "约 16 分钟",
        "ppt": "新版 P15、P24（旧版 P13）",
        "pptIs": "P15、P24",
        "pptMl": "P13",
        "slides": [15, 24],
        "slidesIs": slides_meta("is", [15, 24]),
        "slidesMl": slides_meta("ml", [13]),
        "title": "点击真实区域框：亲眼追踪一页文档走完整条 Pipeline",
        "lead": "前面 M3–M6 看的都是教学示意图。这一节换上实验室 RTX 3090 跑出的真实原图、真实检测框、真实坐标和真实识别文件，点哪一块就看哪一块的完整前世今生。",
        "goal": "能沿着一张真实文档说出从原图到 JSON/Markdown 的每一步数据形态，能自己读懂预测 JSON 字段，并理解为什么跨栏合并会让 JSON 中某些块内容变空。",
        "sections": [
            sec(
                "一、真实交互查看器：点一个框，看它从像素走到结构化输出",
                p("下面默认加载的是 <b>样本 08（真实图文表公式混排页）</b>——这一页麻雀虽小五脏俱全，同时包含页眉、2 个小标题、3 张表格、2 张曲线图、2 段正文、1 条独立数学公式和 1 个公式编号，共 17 个有效块。你也可以在顶栏切换成 <b>样本 05（25×10 跨栏大表 Table 2）</b> 或 <b>样本 01（双栏学术首页）</b>。"),
                p("<b>试着这样做：</b>① 先点一下样本 08 里的 <b>#03 表格</b> 或 <b>#10 表格</b>，看看右侧怎么把原始 HTML 渲染成带合并单元格的真表格；② 再点一下 <b>#15 独立公式</b>，提前看看我们亲手抓到的 <code>x_{l+1} → x_{l+l}</code> 小错误；③ 切到 <b>样本 01</b>，对比点击 <b>#09</b> 和 <b>#10</b>，亲眼验证跨栏段落合并！"),
                '<div data-widget="real-pipeline"></div>',
                note("<b>透明说明（不造假）：</b>原图、检测可视化图、阅读顺序图、<code>block_bbox</code>、<code>block_label</code>、<code>block_order</code>、检测置信度 <code>score</code> 及识别文本全部来自 RTX 3090 真实落盘产物。PaddleOCR-VL 推理默认不把中间裁片单独存盘，查看器里的“局部裁图”是由真实原图按输出 JSON 中的 <code>block_bbox</code> 确定性裁出，方便对照检查裁剪边界。", "真实产物与确定性重建标注"),
            ),
            sec(
                "二、手把手教你读懂 PaddleOCR-VL 的真实 JSON 文件",
                p("以后自己跑任何文档解析模型，不能只看漂亮的可视化图，一定要会直接打开它保存的 <code>*_res.json</code>。下面是我们真实产物里最关键的两个列表——注意看清它们<b>到底存了什么、又缺了什么</b>："),
                table(
                    ["JSON 顶层字段", "存的是哪一阶段结果？", "里面有哪些关键键？", "最容易忽略的真相"],
                    [
                        ["<code>layout_det_res.boxes</code>", "<b>第一阶段（PP-DocLayoutV2）</b>原始检测输出", "<code>cls_id</code>、<code>label</code>、<code>score</code>（检测置信度）、<code>coordinate</code>", "<b>只有这里有检测置信度 <code>score</code>！</b>过滤阈值按类别配置（本次 PaddleX 中部分类别为 0.4、部分为 0.5），排查时须先读类别再查该类阈值。"],
                        ["<code>parsing_res_list</code>", "<b>两阶段合并后</b>的最终块列表（按阅读顺序排好）", "<code>block_id</code>、<code>block_order</code>、<code>block_label</code>、<code>block_bbox</code>、<code>block_content</code>、<code>group_id</code>", "<b>当前默认 JSON 不提供 VLM 识别置信度！</b>不能直接指望默认 JSON 告诉你模型对某个字有几成把握。"],
                        ["<code>model_settings</code>", "本次运行开关记录", "<code>use_layout_detection</code>、<code>use_chart_recognition</code> 等", "复查问题时第一眼查这里（比如确认图表是不是因为开关为 False 才没识别）。"],
                    ],
                ),
                note(
                    "<b>检测阈值按类别配置（不是全类别统一 0.5）：</b>在本次使用版本的 PaddleX 配置中，PP-DocLayoutV2 的过滤阈值按类别单独设置，部分类别为 0.4，部分类别为 0.5（因此样本 04/05 保留了 score 为 0.407–0.413 的行内公式框）。教学示例或工程排查的正确步骤是：<b>先读取框的类别 <code>label</code> → 再获取该类别实际使用的阈值 → 最后比较 <code>score</code></b>，切勿把某一个示例阈值当成所有类别的统一生产规则。",
                    "按类别阈值排查规则",
                ),
                note(
                    "<b>VLM 识别置信度与 Token Logprobs 的清晰边界：</b>当前默认 JSON 不提供 VLM 识别置信度，<b>本次实验也没有实现 Token Logprobs 置信度输出</b>。部分底层生成后端可以支持采集 Token Logprobs，但接入前必须核实实际接口是否提供该能力；同时，Token Logprobs 只是生成对数概率，<b>不等于经过校准的识别正确概率</b>，质量复核仍须结合业务字段规则、结构一致性校验和人工抽检。",
                    "识别置信度边界说明",
                ),
                detail(
                    "展开查看样本 08 的真实 JSON 片段（脱敏路径，原样保留字段）",
                    codeblock(
                        "{\n"
                        "  \"width\": 1393, \"height\": 1947,\n"
                        "  \"layout_det_res\": {\n"
                        "    \"boxes\": [\n"
                        "      { \"cls_id\": 21, \"label\": \"table\", \"score\": 0.9612, \"coordinate\": [564.1, 352.3, 1115.4, 479.0] }\n"
                        "    ]\n"
                        "  },\n"
                        "  \"parsing_res_list\": [\n"
                        "    {\n"
                        "      \"block_id\": 2, \"block_order\": 3, \"block_label\": \"table\",\n"
                        "      \"block_bbox\": [564, 352, 1115, 479],\n"
                        "      \"block_content\": \"<table><tr><td></td><td colspan=\\\"3\\\">generalized residual blocks</td></tr>...\"\n"
                        "    },\n"
                        "    {\n"
                        "      \"block_id\": 14, \"block_order\": 15, \"block_label\": \"display_formula\",\n"
                        "      \"block_bbox\": [427, 1648, 1246, 1719],\n"
                        "      \"block_content\": \" $$ \\\\mathbf{x}_{l+l}=\\\\sigma(W^{\\\\prime}_{l}\\\\mathbf{x}_{l})... $$ \"\n"
                        "    }\n"
                        "  ]\n"
                        "}",
                        "08_real_mixed_page_res.json 关键结构节选",
                        "json",
                    ),
                ),
            ),
            sec(
                "三、一个真实“假警报”案例：为什么样本 01 的 #10 文本块内容是空的？",
                p("我们在初审全部 8 页原始 JSON 时，曾经吓了一跳：样本 01 的 <code>#10</code>、样本 04 的 <code>#14</code>、样本 05 的 <code>#09</code>，都是标着 <code>text</code> 的正文块，但它们的 <code>block_content</code> 全是空字符串 <code>\"\"</code>！难道是 0.9B 模型随机漏读了？"),
                p("顺着坐标一查才恍然大悟：这三个空块<b>全都在右栏最顶部（<code>x ≈ 870</code>）</b>，而且它们的前一块（左栏最底部的正文块）恰好是一句没写完的跨栏长段！翻看 <code>PaddleOCR-VL.yaml</code> 里的配置项 <code>merge_layout_blocks: True</code>，真相大白：<b>后处理程序自动把跨栏续段拼进了左栏末尾的 <code>#09</code> 块里（长度 698 字符，完整收尾于“...major research focus.”），同时把被吸收掉的 <code>#10</code> 内容清空，避免在最终 Markdown 里重复输出同一段话！</b>"),
                note("这个核查过程非常有科研含金量：<b>永远不要只凭 JSON 里某个字段为空就匆忙下“模型漏识”的结论</b>，必须对照相邻块内容和最终 Markdown 交叉核验。", "真实排错复盘"),
            ),
        ],
        "takeaway": "把抽象架构落回真实 JSON 和可视化图后，每一步接口一目了然：layout_det_res 管检测框与检测置信度，parsing_res_list 管排好序的结构化内容，merge_layout_blocks 负责跨栏续段自动衔接。",
        "talk": "在课堂上讲 P14–P15 时，如果老师追问“模型实际输出长什么样、JSON 里有没有置信度”，你可以直接讲出 layout_det_res 有框级 score、parsing_res_list 无 VLM 识别置信度，以及跨栏续段自动合并的真实观察。",
        "practice": "在上面的查看器里选样本 08 的 #03 表格和样本 01 的 #09/#10，合上说明后口述：从原图到最终 Markdown，这个表格一共经历了哪几步？为什么 #10 在 JSON 里是空的？",
        "refs": ["RTX 3090 真实落盘 JSON：08_real_mixed_page_res.json / 05_complex_table_main_res.json / 01_dual_column_intro_res.json", "官方配置项 merge_layout_blocks: True"],
        "rehearsalRubric": [
            "能对着真实页面说出输入原图 → PP-DocLayoutV2 框+顺序 → 按框裁图 → 0.9B VLM 识别 → 拼装的完整数据变化。",
            "能区分 layout_det_res.boxes（有检测 score）与 parsing_res_list（无 VLM 识别置信度）。",
            "能读懂 HTML 表格里的 rowspan 和 colspan 分别代表跨行和跨列合并。",
            "能解释样本 01 中 #10 内容为空是跨栏段落自动合并，而非 VLM 漏读。",
            "能诚实说明局部裁图是由真实 bbox 确定性重建，不伪造未保存的中间特征。",
        ],
        "bridge": "看完单页从头到尾的运行细节，下一节 M11 我们把视野拉到全部 8 页实验：用真实散点图拆解耗时规律，再拿普通 PP-OCRv5 做同页硬碰硬对照！",
        "quiz": [
            {
                "q": "在本次 RTX 3090 实测产出的真实 JSON 文件中，关于置信度（score）字段的准确说法是？",
                "opts": [
                    "layout_det_res.boxes 和 parsing_res_list 都有逐字识别置信度",
                    "layout_det_res.boxes 记录了第一阶段检测框的置信度 score，但 parsing_res_list 默认没有 VLM 识别置信度",
                    "整个 JSON 文件里完全没有任何置信度分数",
                ],
                "a": 1,
                "why": "经真实 JSON 核验，检测框在 layout_det_res.boxes 中自带 score，并按本次 PaddleX 中各自分类的阈值过滤（部分类别为 0.4、部分类别为 0.5，因此样本 04/05 保留了 0.407–0.413 的框）；而 VLM 识别结果列表 parsing_res_list 默认不提供识别置信度。",
                "wrongReasons": [
                    "VLM 识别阶段默认不输出逐块或逐字置信度，不能把检测框 score 当成识别置信度。",
                    "",
                    "第一阶段 PP-DocLayoutV2 的 layout_det_res.boxes 确实保存了每个框的 score。",
                ],
            },
            {
                "q": "检查样本 01 的真实 JSON 时发现右栏顶部 #10 文本块的 block_content 为空字符串，核验后的真实原因是？",
                "opts": [
                    "0.9B 视觉语言模型随机漏读了整个右栏首段",
                    "因为开启了 merge_layout_blocks=True，跨栏续段被自动合并进左栏末段 #09，#10 被清空防重复",
                    "因为默认关闭了图表识别开关",
                ],
                "a": 1,
                "why": "核对 #09 全文与最终 Markdown 后发现，右栏顶部文字已完整接在 #09 末尾，说明是跨栏合并后处理所致，并非漏识。",
                "wrongReasons": [
                    "未对照相邻块与 Markdown 就判定漏识会得出错误结论。",
                    "",
                    "#10 是正文 text 块，与图表识别开关无关。",
                ],
            },
        ],
    }
    out["m10"] = m10

    return out

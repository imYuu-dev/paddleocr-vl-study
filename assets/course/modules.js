const modules = [
  {
    "id": "m0a",
    "num": "01",
    "part": "零基础前导篇 · OCR 与体系",
    "shortTitle": "OCR 基础与技术演进",
    "duration": "约 8 分钟",
    "ppt": "新版 P01–P03、P05",
    "pptIs": "P01–P03、P05",
    "pptMl": "P01（前导补齐）",
    "slides": [
      1,
      2,
      3,
      5
    ],
    "slidesIs": [
      {
        "n": 1,
        "img": "assets/slides-is/p01.jpg"
      },
      {
        "n": 2,
        "img": "assets/slides-is/p02.jpg"
      },
      {
        "n": 3,
        "img": "assets/slides-is/p03.jpg"
      },
      {
        "n": 5,
        "img": "assets/slides-is/p05.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 1,
        "img": "assets/slides/p01.jpg"
      }
    ],
    "title": "OCR 入门：先找文字，再读文字",
    "lead": "用一次真实识别看懂检测、裁剪和识别。然后想一想，遇到两栏文字或合并表头时还缺哪些信息。",
    "goal": "能向零基础同学讲清文本检测与文本识别的分工，并用四阶段演进说清每代方法解决了什么问题、又留下了什么瓶颈。",
    "sections": [
      {
        "title": "一行文字，先定位再识别",
        "body": "<p>假设你只想抄下论文页眉的一行话。程序先决定要裁哪里，再决定框里写了什么。框偏了会漏字，框正确也可能认错字符。看下面同一张图的两步结果，再想想一页里还有表格时要额外保留什么。</p><p><b>OCR（Optical Character Recognition，光学字符识别）</b>的目标是把图片里的文字转成计算机可以搜索、编辑的文本。但计算机拿到一张照片或扫描件时，看到的并不是汉字或字母，而是一大堆红绿蓝像素数字。</p><p>因此，现代通用 OCR 通常把任务拆成前后衔接的五个动作：<b>原始图片 → 文本检测（找到每一行字在哪里，画框）→ 按框裁剪成细长小图 → 文本识别（把单行像素翻译成字符）→ 输出带坐标的文字行</b>。</p><div class=\"process-strip\"><div><b>① 原始图片</b><span>RGB 像素矩阵</span></div><i>→</i><div><b>② 文本检测</b><span>框出每行文字位置</span></div><i>→</i><div><b>③ 裁剪 + 识别</b><span>单行图读成字符</span></div><i>→</i><div><b>④ 文本行输出</b><span>零散纯文字串</span></div></div><p>下面三张图不是画出来的示意图，而是本次实验室 RTX 3090 运行普通文字识别模型 <code>PP-OCRv5</code> 处理公开论文首页时的真实步骤产物：</p><figure class=\"paper-figure\"><button type=\"button\" class=\"zoom-image\" data-zoom=\"assets/experiment/crops/ocr_demo_orig.jpg\" data-caption=\"步骤 1 · 原始输入图像局部 · 计算机只看到像素亮度与颜色分布，还不知道哪里是文字、哪里是空白。\"><img src=\"assets/experiment/crops/ocr_demo_orig.jpg\" alt=\"步骤 1 · 原始输入图像局部\" loading=\"lazy\"><span>放大查看 ↗</span></button><figcaption><b>步骤 1 · 原始输入图像局部</b>　计算机只看到像素亮度与颜色分布，还不知道哪里是文字、哪里是空白。</figcaption></figure><figure class=\"paper-figure\"><button type=\"button\" class=\"zoom-image\" data-zoom=\"assets/experiment/crops/ocr_demo_det.jpg\" data-caption=\"步骤 2 · 文本检测输出（真实绿框） · 检测模型先像荧光笔一样把每一行文字圈出来，输出四点坐标；此时模型还不知道框里写了什么字。\"><img src=\"assets/experiment/crops/ocr_demo_det.jpg\" alt=\"步骤 2 · 文本检测输出（真实绿框）\" loading=\"lazy\"><span>放大查看 ↗</span></button><figcaption><b>步骤 2 · 文本检测输出（真实绿框）</b>　检测模型先像荧光笔一样把每一行文字圈出来，输出四点坐标；此时模型还不知道框里写了什么字。</figcaption></figure><figure class=\"paper-figure\"><button type=\"button\" class=\"zoom-image\" data-zoom=\"assets/experiment/crops/ocr_demo_line.jpg\" data-caption=\"步骤 3 · 按框裁剪单行 → 识别为字符串 · 裁出第一行标题后交给识别模块，输出 \"Boosting Document Parsing Effi ciency and Performance\"。\"><img src=\"assets/experiment/crops/ocr_demo_line.jpg\" alt=\"步骤 3 · 按框裁剪单行 → 识别为字符串\" loading=\"lazy\"><span>放大查看 ↗</span></button><figcaption><b>步骤 3 · 按框裁剪单行 → 识别为字符串</b>　裁出第一行标题后交给识别模块，输出 \"Boosting Document Parsing Effi ciency and Performance\"。</figcaption></figure><div class=\"evidence-note\"><span>零基础核心概念</span><b>一句话分清两者分工：</b>文本检测（Text Detection）负责回答“文字在哪里”，文本识别（Text Recognition）负责回答“框里写了什么”。普通 OCR 做到这里就结束了，交出的只是一行行彼此独立的文字，并不知道哪行属于表格、左右两栏谁先读。</div>"
      },
      {
        "title": "一页里还有什么要还原",
        "body": "<p>文字行识别解决录入问题。复杂文档还需要知道哪几行属于同一栏，哪个数字在什么单元格里。进入 M1 前，先记住输出需要由后续用途决定。</p><details class=\"optional-detail\"><summary>二、OCR 技术的四阶段演进：每解决一个难题，就会撞上下一个瓶颈</summary><p>很多同学以为 AI 发展就是不断把模型堆大，其实 OCR 几十年的演进非常务实——每代技术都瞄准上一代最痛的短板，一步步从“认单个字”走向“理解整页复杂文档”：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>演进阶段</th><th>代表思路</th><th>解决了什么问题？</th><th>留下的核心难题</th></tr></thead><tbody><tr><td>① 传统规则与手工特征 OCR</td><td>二值化、投影切字、手工纹理特征加浅层分类器</td><td>实现干净白纸印刷体单栏文档的自动录入</td><td>遇到阴影、弯曲、粘连字体或复杂排版极易失效</td></tr><tr><td>② 深度学习检测 + 识别</td><td>DBNet 等检测文字行 + CRNN / SVTR 等识别字符</td><td>自然场景、倾斜牌照、多语种与低质图片认字很稳</td><td>仍停留在单行文字粒度，没有整页版面与公式表格结构</td></tr><tr><td>③ 版面分析 + 多模型串联</td><td>布局检测 + OCR + 表格识别 + 公式识别拼流水线</td><td>初步具备整页文档转 Markdown 的结构化能力</td><td>模块多、接口脆弱，前一级漏框或错类会一路放大</td></tr><tr><td>④ 视觉语言模型（VLM）</td><td>视觉编码器 + 语言模型按统一语义接口理解整页</td><td>复杂公式、合并表格与跨语种理解能力大幅跃升</td><td>整页高清输入视觉 Token 激增，算力重且长页易乱序</td></tr></tbody></table></div><div class=\"exp-jump\"><b>实证联动：</b>想立刻用真实双栏页面体会普通 OCR 和完整文档解析的差距？ <a href=\"#m1\">接着去 M1：看为什么“字全认对了，整页照样可能是错文档” →</a></div></details>"
      }
    ],
    "takeaway": "普通 OCR 由“文本检测找框 + 裁剪 + 文本识别读字”组成，只交付零散文本行；OCR 演进的主线是从单字、单行走向整页结构与语义理解。",
    "talk": "指着圈出的行框解释检测，再展示同一行的识别结果。接下来问跨栏和表格需要哪些额外信息。",
    "practice": "不看页面，用 45 秒向没接触过计算机视觉的同学解释：文本检测和文本识别有什么区别？为什么普通 OCR 不能直接拿来解析复杂论文？",
    "refs": [
      "本次实验室 RTX 3090 运行 PP-OCRv5 真实检测与识别产物（样本 01）",
      "CVPR 2026 正文 §1–2 技术背景综述"
    ],
    "rehearsalRubric": [
      "能用大白话说清原始图片 → 文本检测 → 裁剪 → 文本识别 → 输出文本的流程。",
      "能准确区分文本检测（找位置）与文本识别（认字符）的职责。",
      "能概括 OCR 从传统规则到深度学习、多模块串联、再到 VLM 的演进动因。",
      "能点明普通 OCR 止步于零散文本行，无法直接恢复整页结构和阅读顺序。"
    ],
    "bridge": "理清了 OCR 基础和演进脉络，下一节 M0-2 我们先认全百度开源的 PaddleOCR 家族，再正式引出这篇 CVPR 2026 论文。",
    "quiz": [
      {
        "q": "在标准通用 OCR 流程里，文本检测（Text Detection）与文本识别（Text Recognition）的正确分工是？",
        "opts": [
          "文本检测直接输出整页 Markdown，文本识别只负责排版",
          "文本检测先框出每行文字在图中的位置坐标，裁剪后再由文本识别把像素读成字符",
          "两者完全一样，只是不同论文的不同叫法"
        ],
        "a": 1,
        "why": "检测模块负责定位文字区域（画框），识别模块只看裁出的单行小图把图像像素翻译成字符序列，二者前后协作。",
        "wrongReasons": [
          "普通文本检测只输出坐标框，不负责生成结构化 Markdown。",
          "",
          "检测输出位置坐标，识别输出字符内容，职责完全不同。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      },
      {
        "q": "从“版面分析 + 多模型串联”演进到“视觉语言模型（VLM）文档解析”时，新引入的主要挑战是？",
        "opts": [
          "VLM 完全看不懂数学公式和表格",
          "整页高分辨率直接输入会产生大量视觉 Token，计算开销大且长文档容易乱序",
          "VLM 只能识别英文，无法扩展到多语言"
        ],
        "a": 1,
        "why": "通用 VLM 语义理解很强，但直接吞整页高清图会让视觉输入长度暴涨、算力成本高，且密集页自回归生成容易错序或重复。",
        "wrongReasons": [
          "VLM 恰恰在复杂公式与表格语义理解上显著优于传统串联。",
          "",
          "例如本文 PaddleOCR-VL-0.9B 支持 109 种语言，多语言并非 VLM 的天生瓶颈。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      }
    ],
    "example": "",
    "facts": "本次实验室 RTX 3090 运行 PP-OCRv5 真实检测与识别产物（样本 01）；CVPR 2026 正文 §1–2 技术背景综述",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  },
  {
    "id": "m0b",
    "num": "02",
    "part": "零基础前导篇 · OCR 与体系",
    "shortTitle": "PaddleOCR 体系与论文立题",
    "duration": "约 8 分钟",
    "ppt": "新版 P06–P07",
    "pptIs": "P06–P07",
    "pptMl": "P01（体系补齐）",
    "slides": [
      6,
      7
    ],
    "slidesIs": [
      {
        "n": 6,
        "img": "assets/slides-is/p06.jpg"
      },
      {
        "n": 7,
        "img": "assets/slides-is/p07.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 1,
        "img": "assets/slides/p01.jpg"
      }
    ],
    "title": "PaddleOCR 是什么？理清产品能力体系与本文研究边界",
    "lead": "很多初学者把 PP-OCRv5、PP-Structure 和 PaddleOCR-VL 当成“新版淘汰旧版”的单线升级，其实它们面向不同任务、并行互补。这节按官方资料把名称、时间线和 CVPR 2026 论文正式立题一次讲清楚。",
    "goal": "能准确区分 PaddleOCR、PP-OCR、PP-Structure、PP-OCRv5、PaddleOCR-VL 与 PaddleOCR-VL-0.9B 的关系，并清晰说出 CVPR 2026 论文标题与三项核心贡献。",
    "sections": [
      {
        "title": "按任务理解 PaddleOCR 的能力线",
        "body": "<div class=\"family-tree\"><b>PaddleOCR 工具体系</b><ul><li><strong>PP-OCRv5</strong> · 定位与识别文字行</li><li><strong>PP-StructureV3</strong> · 组合多个专用模块恢复整页结构</li><li><strong>PaddleOCR-VL 原版系统</strong> · PP-DocLayoutV2 做布局，PaddleOCR-VL-0.9B 细读区域</li></ul></div><p>这三个入口并行分工。之后看到 0.9B 时，先看它指的是右半程区域识别模型的参数规模。</p><details class=\"optional-detail\"><summary>一、一张表分清 PaddleOCR 家族的 6 个常见名字（非单线替代！）</summary><p><b>PaddleOCR</b> 是百度飞桨开源的 OCR 与文档智能工具体系（2020 年起持续演进，2025 年中推出 <b>PaddleOCR 3.0</b> 统一架构，对应技术报告 <code>arXiv:2507.05595</code>）。它下面并行维护着面向不同场景的能力线，绝不是“出了新名字就把旧模型全淘汰”：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>名称</th><th>所属角色与官方时间线</th><th>核心解决什么任务？</th><th>能力边界（不擅长什么）</th></tr></thead><tbody><tr><td><b>PaddleOCR</b></td><td>顶层开源平台与工具套件（2020 起，2025 年中升级 3.0）</td><td>统一封装文字识别、版面结构化与多模态文档解析</td><td>它是整个开源生态总称，不是某一个具体模型权重</td></tr><tr><td><b>PP-OCR 系列</b></td><td>轻量文字识别线（2020–2022 推出 PP-OCR / v2 / v3）</td><td>端到端轻量文字检测与单行字符识别，部署门槛极低</td><td>只负责认出文字行，不管整页阅读顺序和表格结构</td></tr><tr><td><b>PP-OCRv5</b></td><td>PP-OCR 线主力版本（2025 年中随 3.0 推出，含 mobile/server 档）</td><td>极速多语种文字行检测与识别，适合票据、喷码与自然场景</td><td>遇到复杂跨栏论文和合并单元格大表会输出散碎文字行</td></tr><tr><td><b>PP-Structure 系列</b></td><td>传统多模块文档线（PP-Structure / V2 → 2025 年中 V3）</td><td>组合布局、OCR、表格、公式等独立小模型还原文档结构</td><td>多模块串联易产生误差传递；本文也用 V3 辅助生成伪标注初稿</td></tr><tr><td><b>PaddleOCR-VL</b></td><td>视觉语言文档解析系统（2025 年 10 月开源原版 v1，arXiv:2510.14528）</td><td>粗到细架构 + 紧凑 VLM，专攻复杂多语言整页文档高精度解析</td><td>原生单页解码需秒级，不适配产线毫秒级在线喷码检测（注：2026 年 1 月官方已演进出 v1.5）</td></tr><tr><td><b>PaddleOCR-VL-0.9B</b></td><td>PaddleOCR-VL 内部的细阶段识别组件（0.9B 参数）</td><td>接收裁剪区域图与类别指令，输出正文、LaTeX、OTSL 表格与图表数据</td><td>只是识别组件，不包含粗阶段布局与排序模型 PP-DocLayoutV2 的参数</td></tr></tbody></table></div><div class=\"evidence-note\"><span>官方体系核实</span><b>答辩必防混淆点：</b>第一，PP-OCRv5 和 PaddleOCR-VL 是面向不同任务的平行工具，前者重高速文字行提取，后者重复杂整页结构化；第二，PaddleOCR-VL 是整套系统，PaddleOCR-VL-0.9B 只是里面的细读模型。</div></details>"
      },
      {
        "title": "二、正式认识这篇 CVPR 2026 论文：标题、作者与核心贡献",
        "body": "<p>本次精读的对象是百度与西安交通大学团队发表在 <b>CVPR 2026</b>（pp. 16655–16665）的正式论文：<i>Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing</i>（直译：通过「粗到细」视觉处理，同步提升文档解析的效率与精度）。</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>易混项</th><th>准确表述（核对自 paper.pdf 与公开检索）</th></tr></thead><tbody><tr><td>CVPR 2026 正式标题</td><td>Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing（突出“粗到细”方法论）</td></tr><tr><td>arXiv 技术报告标题</td><td>PaddleOCR-VL: Boosting Multilingual Document Parsing via a 0.9B Ultra-Compact Vision-Language Model（arXiv:2510.14528，突出开源系统与 0.9B）</td></tr><tr><td>三项核心贡献</td><td>① 架构解耦：粗阶段定框/分类/排序，细阶段 0.9B 按指令细读；② 0.9B 小模型在主评测以 92.62 超过 72B 通用大模型，支持 109 语种与消费级单卡部署；③ 3,000 万级自动伪标注、精修过滤与难例定向合成数据管线。</td></tr></tbody></table></div><div class=\"exp-jump\"><b>实证联动：</b>背景和家族关系全部理清，现在正式拆解这篇论文解决的具体问题！ <a href=\"#m1\">进入核心精读 M1：为什么 OCR 不等于文档解析 & 三条旧路线局限 →</a></div>"
      }
    ],
    "takeaway": "PaddleOCR 下属 PP-OCR（通用认字）、PP-Structure（传统多模块文档）与 PaddleOCR-VL（视觉语言文档解析）三条并行能力线；PaddleOCR-VL-0.9B 仅指系统内的细阶段识别模型。",
    "talk": "先分清 PaddleOCR 平台、三条任务线与 0.9B 组件，再交代这篇论文为什么采用先布局、后识别。",
    "practice": "合上网页，用 60 秒回答：PP-OCRv5、PP-StructureV3、PaddleOCR-VL 和 PaddleOCR-VL-0.9B 四个名字分别指什么？为什么不能把它们画成单线升级图？",
    "refs": [
      "PaddlePaddle/PaddleOCR 官方仓库与升级说明文档",
      "PaddleOCR 3.0 技术报告（arXiv:2507.05595）",
      "CVPR 2026 正文 p.1 与 arXiv:2510.14528"
    ],
    "rehearsalRubric": [
      "能准确说出 PaddleOCR 平台与 PP-OCR / PP-Structure / PaddleOCR-VL 三条线的分工关系。",
      "能明确区分 PaddleOCR-VL（完整系统）与 PaddleOCR-VL-0.9B（细阶段识别组件）。",
      "能区分 CVPR 2026 正式论文标题与 arXiv 技术报告标题。",
      "能概括本文在架构解耦、0.9B 紧凑能力与数据提纯上的三项核心贡献。"
    ],
    "bridge": "理清家族体系和论文立题后，接下来进入 M1，结合真实双栏页面彻底看懂“为什么字全认对了仍可能解析失败”，以及现有三条文档解析路线的具体局限。",
    "quiz": [
      {
        "q": "关于 PaddleOCR 生态中 PP-OCRv5、PP-StructureV3 与 PaddleOCR-VL 的关系，最准确的说法是？",
        "opts": [
          "PaddleOCR-VL 发布后已经完全取代 PP-OCRv5，所有高速场景都应直接换用 0.9B VLM",
          "它们是 PaddleOCR 平台下分工不同的能力线：PP-OCRv5 主打高速文字行提取，PP-StructureV3 是多模块串联方案，PaddleOCR-VL 专注复杂整页 VLM 解析",
          "这三个名字指的其实是完全同一个模型权重"
        ],
        "a": 1,
        "why": "三条能力线面向不同的精度、结构与速度边界，并行互补而非单线替代（例如高速喷码仍需轻量 PP-OCR 思路）。",
        "wrongReasons": [
          "0.9B 自回归 VLM 原生单页耗时秒级，无法直接替代毫秒级高速单行 OCR。",
          "",
          "三者在模型架构、输出格式和适用场景上都有明显差异。"
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      },
      {
        "q": "以下关于名称对应关系的说法，哪一项是严谨准确的？",
        "opts": [
          "PaddleOCR-VL-0.9B 包含了布局检测网络 PP-DocLayoutV2 和识别模型的全部参数",
          "PaddleOCR-VL 指整套两阶段文档解析系统，而 PaddleOCR-VL-0.9B 仅指细阶段负责内容识别的视觉语言模型组件",
          "CVPR 2026 正式论文标题与 arXiv 报告标题完全一字不差"
        ],
        "a": 1,
        "why": "整套系统由粗阶段布局排序模块（论文称 VRFM，官方 v1 为 PP-DocLayoutV2）和细阶段 PaddleOCR-VL-0.9B 组成，0.9B 不含布局网络参数。",
        "wrongReasons": [
          "0.9B 仅指右侧识别 VLM，不含左侧布局与排序模块。",
          "",
          "CVPR 正式标题强调 Coarse-to-Fine Visual Processing，arXiv 报告标题主打 PaddleOCR-VL 与 0.9B。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      }
    ],
    "example": "",
    "facts": "PaddlePaddle/PaddleOCR 官方仓库与升级说明文档；PaddleOCR 3.0 技术报告（arXiv:2507.05595）；CVPR 2026 正文 p.1 与 arXiv:2510.14528",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  },
  {
    "id": "m1",
    "num": "03",
    "title": "从工业喷码到整页文档：为什么认出字还远远不够？",
    "ppt": "新版 P04、P08、P10（旧版 P01–P02）",
    "duration": "约 10 分钟",
    "slides": [
      4,
      8,
      10
    ],
    "lead": "平时做产线喷码识别，难点是把一行字符找准、认清；可一旦面对一整页包含双栏正文、公式和跨栏表格的文档，计算机还要把版面结构和阅读顺序一起找回来。",
    "goal": "能用自己的研究背景自然引出整页文档解析，讲清文档解析在智能信息系统（知识库、RAG）中的位置，以及三条旧路线的瓶颈。",
    "sections": [
      {
        "title": "先聊背景：我在做什么，为什么选这篇论文？",
        "body": "<p>我的日常研究集中在计算机视觉和 OCR（光学字符识别，也就是让计算机从图片里认字）。目前参与工业喷码检测项目，主要负责把包装或工件上的喷码位置框出来，再把里面的字符认清楚。</p><p>工业喷码看着只有一行字，但真实产线里背景反光、表面粗糙纹理、点阵断墨和轻微模糊都会让字很难辨认。顺着这个问题往前多走一步：如果输入不再是一行喷码，而是一整页密密麻麻的学术论文、财务报表或档案扫描件，计算机该怎么读懂？</p><p>这正好连上了《智能信息系统》的核心场景。企业建内部知识库、给档案做数字化，或者搭大模型问答系统时，最常用的技术叫 <b>RAG（检索增强生成）</b>——通俗说，就是先去文档库里把相关段落查出来，再交给大模型照着原文回答问题，防止大模型瞎编。可绝大多数专业资料都是 PDF 或扫描件，如果最前面这步文档解析把表格拆碎了、把双栏拼乱了，后面检索再准也会答非所问。</p><div class=\"evidence-note\"><span>研究背景衔接</span>此处仅以公开任务原理说明工业文字检测与文档解析的联系，不涉及任何工业项目内部数据。</div>"
      },
      {
        "title": "一页论文，人眼怎么读，程序又收到了什么？",
        "body": "<p><b>贯穿案例 · 样本 08 · 原页与结构</b>　先看表头覆盖哪些列，以及第 15 块公式中的下标。单行字符串没有保存这些关系。 <a href=\"#m10\">查看同一页实测产物 →</a></p><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/samples/08_real_mixed_page.jpg\" data-caption=\"真实实测图 · 样本 08 · 原始混排页\" aria-label=\"放大 样本 08 · 原始混排页\"><img src=\"assets/experiment/samples/08_real_mixed_page.jpg\" alt=\"样本 08 · 原始混排页\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 原始混排页</b>　后面会持续追踪同页第 3 块表格与第 15 块公式。</figcaption></figure><p>这里只看样本 08 的任务差异。真实 PP-OCRv5 同页对照使用两种工具都跑过的样本 05，在 M11 比较输出。</p><p>翻到一页学术论文，人眼几乎不用思考就能分清：最上面是标题，下面分成左右两栏（先读完左栏再看右栏），表格要顺着行头和列头对齐数字，公式里右上角的小字和右下角的下标意思完全不同。</p><p>但计算机拿到一页 PDF 渲染图或扫描件时，看到的只是一张纯像素图片。即使普通 OCR 把每个字都认对了，如果不知道哪个数属于哪一行、左右两栏谁先谁后，这页内容还是没法直接导入知识库。</p><p>看下面这张教学页，切换“只有文字”和“结构化结果”感受一下差别：比如表格里的 90，只有保住了行列结构，程序才知道它是 Region model 的得分。</p><div class=\"evidence-note\"><span>教学简化</span>这张合成页面、区域框和识别示例为教学手工制作；后面第二篇 M10–M11 会用实验室 RTX 3090 跑出的真实文档对照。</div><div data-widget=\"document\" data-stage=\"0\"></div>"
      },
      {
        "title": "把内容和关系一起存下来，才叫文档解析",
        "body": "<p><b>文档解析（Document Parsing）</b>要同时交出三样东西：① 读出每个字和符号；② 分清每块是什么元素（正文、标题、表格、公式、图表）；③ 恢复正确的阅读顺序。</p><p>最终一般保存成两种格式：<b>Markdown</b> 靠简洁符号排版，人看着舒服，也方便大模型按章节切块；<b>JSON</b> 把每块的坐标、类别、顺序和内容装进结构化字段里，方便程序检索和原图溯源高亮。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s5.png\" data-caption=\"补充材料 Figure S5 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S5\"><img src=\"assets/paper/figure-s5.png\" alt=\"补充材料 Figure S5\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S5</b>　补充材料给出的真实书籍、教材与论文解析案例：左边是原页和框线，右边是恢复后的 Markdown。</figcaption></figure><div class=\"exp-jump\"><b>实证联动：</b>想知道真实 25 行跨栏大表在普通 OCR 下会碎成什么样？ <a href=\"#m11\">去 M11 看普通 PP-OCRv5 与 PaddleOCR-VL 的真实同页对照 →</a></div>"
      },
      {
        "title": "过去的三条老路，各自卡在了哪里？",
        "body": "<p>论文把过去的做法分成三类，各有各的难处（Pipeline 指把多个小模型串成流水线；VLM 指视觉语言模型，既能看图又能按指令生成文本）：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>路线</th><th>怎么干活</th><th>论文指出的主要痛点</th></tr></thead><tbody><tr><td>传统多模块串联</td><td>先检测版面，再分别调文字、表格、公式等独立小模型，最后硬拼。</td><td>环节太多，前面漏框或裁歪，误差会一路传到最后。</td></tr><tr><td>通用视觉大模型</td><td>把整页高清图直接喂给 GPT-4o / Qwen-VL 这类大模型一次读完。</td><td>高分辨率下视觉计算开销很大；密集页容易乱序或凭空编字（幻觉）。</td></tr><tr><td>专用文档 VLM</td><td>专门为文档训练的模型，有的整页生成，有的让大模型直接吐框坐标。</td><td>整页输出太长会变慢；让语言模型直接写坐标，密集页容易把框写偏。</td></tr></tbody></table></div><p>于是论文把问题收窄成一个很实在的工程抉择：能不能<b>先用轻量模型把真正有内容的区域找出来，再把精细识别算力集中花在这些有效区域上</b>？这就是标题里的 <b>Coarse-to-Fine（由粗到细）</b>。</p>"
      }
    ],
    "example": "",
    "takeaway": "传统 OCR 重点在“把字认对”，文档解析还要保住元素类型、表格/公式结构和双栏阅读顺序，它是智能信息系统知识库与 RAG 的上游入口。",
    "talk": "用真实混排页提问：只给一串字，能否恢复表头和每栏的段落？再引出整页解析。",
    "bridge": "既然想“先找有效区域、再精细识别”，那真实文档页面里到底有多少空白冗余？分辨率一高为什么算力会吃不消？下一页直接看数据。",
    "facts": "CVPR 2026 正文 §1–2：文档解析定义、RAG/语料动机与三类路线瓶颈；补充材料 Figure S5：真实学术文档解析案例",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "一页论文中的文字都识别正确，但表格行列关系丢失、左右栏顺序混乱。最准确的判断是什么？",
        "opts": [
          "OCR 已经完全解决了文档解析",
          "文字识别完成了，但页面结构和阅读顺序没有恢复好",
          "只需要增大语言模型参数量"
        ],
        "a": 1,
        "why": "表格得把每个值放回正确的行和列。双栏文章还得把各段按顺序接起来。只认对字，解决不了这两件事。",
        "wrongReasons": [
          "文字正确不能保证行列关系与阅读顺序正确。",
          "",
          "参数变大不自动补回错误结构，仍需检验具体流程。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "这篇论文的研究对象最接近哪一个任务？",
        "opts": [
          "只识别图片里的字符",
          "只给整页生成摘要",
          "把整页文档解析成包含内容、元素和阅读顺序的结构化结果"
        ],
        "a": 2,
        "why": "这篇论文要恢复整页的内容和版面关系，方便后续重建。字符提取只读取文字，摘要则会省掉原文细节。",
        "wrongReasons": [
          "OCR 只涵盖其中一类内容识别。",
          "摘要会省略原始细节，与结构化解析目标不同。",
          ""
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "作者提出“先定位、再精细识别”（Coarse-to-Fine）的直接动机是什么？",
        "opts": [
          "让识别模型只处理真正需要理解的区域，同时保留细节",
          "让模型完全不需要视觉输入",
          "把所有页面统一压缩成同样大小"
        ],
        "a": 0,
        "why": "先找出需要精细处理的范围，再把裁图交给识别器。这样可以少处理空白，同时保留区域内的小字和公式。",
        "wrongReasons": [
          "",
          "该方法仍然依赖图像，裁剪后继续视觉编码。",
          "统一压缩可能损失小字细节，未利用有效区域分布。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      }
    ],
    "practice": "不看提示，用 60 秒向没接触过 OCR 的同学讲清：你目前做什么方向？为什么普通 OCR 解决不了整页论文？文档解析对知识库/RAG 有什么用？",
    "slidesData": [
      {
        "n": 1,
        "img": "assets/slides/p01.jpg"
      },
      {
        "n": 2,
        "img": "assets/slides/p02.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "从工业 OCR 到文档解析",
    "pptIs": "P04、P08、P10",
    "pptMl": "P01–P02",
    "slidesIs": [
      {
        "n": 4,
        "img": "assets/slides-is/p04.jpg"
      },
      {
        "n": 8,
        "img": "assets/slides-is/p08.jpg"
      },
      {
        "n": 10,
        "img": "assets/slides-is/p10.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 1,
        "img": "assets/slides/p01.jpg"
      },
      {
        "n": 2,
        "img": "assets/slides/p02.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §1–2：文档解析定义、RAG/语料动机与三类路线瓶颈",
      "补充材料 Figure S5：真实学术文档解析案例"
    ],
    "rehearsalRubric": [
      "能从自己的工业喷码 OCR 背景自然过渡到整页文档解析（不涉密）。",
      "能用大白话说清 RAG 为什么依赖准确的结构化文档解析。",
      "能用双栏或表格举例，说明为什么只把字认对还不够。",
      "能区分 Markdown（人读/切块）和 JSON（程序索引/坐标溯源）的用途。",
      "能概括传统串联、通用大模型、专用文档模型各自卡在哪里。"
    ]
  },
  {
    "id": "m2",
    "num": "04",
    "title": "分辨率的两难：为什么整页高清很贵，直接缩小又不行？",
    "ppt": "新版 P09（旧版 P03）",
    "duration": "约 9 分钟",
    "slides": [
      9
    ],
    "lead": "把一整页高清图塞进大模型，空白页边也会跟着吃算力；可如果整页缩小省算力，小号脚注和公式下标又会糊成一团。这里把面积、小块、视觉 Token 和真实耗时的关系一次讲透。",
    "goal": "能用九类文档有效面积说明冗余分布，并且准确区分“页面面积、图像小块、视觉 Token 与实际推理耗时”四个概念，不把 42.5% 有效面积直接等同于浪费 57.5% 算力。",
    "sections": [
      {
        "title": "论文量过九类文档：有效内容平均还不到一半面积",
        "body": "<p>看 Figure 2：左边是一页真实 PPT，粉色盖住的文字区只占整页面积的 <b>39.3%</b>；中间对比了九类常见文档的有效面积比例；右边对比了“整页硬塞”和“先框再读”两条路。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-2.png\" data-caption=\"正文 Figure 2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 2\"><img src=\"assets/paper/figure-2.png\" alt=\"正文 Figure 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 2</b>　左：PPT 有效区域占比 39.3%；中：9 类文档有效面积统计（均值 42.5%）；右：整页编码 vs 先框有效区域。</figcaption></figure><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>文档类型（Fig. 2b）</th><th>有效区域面积</th><th>空白与冗余占比</th><th>直观特点</th></tr></thead><tbody><tr><td>杂志（Magazine）</td><td>32.0%</td><td>68.0%</td><td>九类最低，大量插图留白与装饰排版</td></tr><tr><td>彩色教材（Colorful Textbook）</td><td>33.5%</td><td>66.5%</td><td>配图、边距和版式留白多</td></tr><tr><td>书籍（Book）</td><td>38.4%</td><td>61.6%</td><td>页眉页脚与宽页边距占去大半</td></tr><tr><td>演示文稿（PPT2PDF）</td><td>39.3%</td><td>60.7%</td><td>大段留白，论文正文重点举的例子</td></tr><tr><td>试卷 / 研究报告</td><td>41.2% / 41.4%</td><td>58.8% / 58.6%</td><td>留出答题空隙或大块图白</td></tr><tr><td>学术论文（Academic）</td><td>45.1%</td><td>54.9%</td><td>双栏较紧凑，但仍有一半多面积非正文</td></tr><tr><td>笔记（Note）</td><td>51.1%</td><td>48.9%</td><td>手写或满页记录占比偏高</td></tr><tr><td>报纸（Newspaper）</td><td>60.3%</td><td>39.7%</td><td>九类最密，依然有近四成面积无需精读</td></tr></tbody></table></div><p>九类文档算术均值只有 <b>42.48%</b>，没有一类超过三分之二。这里要特别注意一个口径细节：论文正文和图注按<b>页面面积比例</b>统计，但图 2(b) 标题字面写成了 Vision Tokens。课堂上要按正文“有效区域占页面面积”来讲，避免被老师揪口径。</p>"
      },
      {
        "title": "大白话拆解：像素 → 小块（Patch）→ 视觉 Token → 计算成本",
        "body": "<p>屏幕上看到的图像是像素网格。把相邻像素按固定边长分组，每组就是一个 <b>Patch</b>。Patch 经可学习变换得到一排数字，模型再结合相邻图块形成视觉表示。下游收到多少个位置，还取决于它如何合并这些表示。</p><div data-widget=\"patch-budget\"></div><p><b>贯穿案例 · 样本 08 · 先找区域</b>　整页空白和表格内的小字面对不同的分辨率需求。样本 08 在粗阶段先定位，再把各裁图交给细阶段。图中算例只说明几何关系，原始裁片的预算由推理配置决定。 <a href=\"#m10\">查看同一页实测产物 →</a></p><div class=\"evidence-note\"><span>论文事实与解释</span>Figure 2 的有效面积统计描述版面。它没有计量 Patch、解码步数、检测耗时或设备调度。</div>"
      },
      {
        "title": "所以怎么解决？粗阶段框范围，细阶段保细节",
        "body": "<p>如果为了省计算把整页强行缩成小图，公式里的 <code>x_{l+1}</code> 和小号脚注会先糊掉；如果整页保持超高分辨率，空白又跟着膨胀。作者的解法很朴素：先用轻量的布局模块在常规分辨率下扫一眼整页，框出有内容的块；再拿着框回原图把那几块高清裁下来，单独送给识别模型。</p><div data-widget=\"pipeline\" data-selected=\"0\"></div><p>当然，这条路也有硬前提：<b>第一阶段必须找全、裁准</b>。如果第一步把表格漏框了，或者把公式下标切掉半边，后面识别模型再强也没法凭空变出没看见的内容。</p>"
      }
    ],
    "example": "",
    "takeaway": "有效区域平均只占页面面积 42.5%，先定位再细读能把高分辨率预算集中在有字有表的区域；但面积比例、视觉 Token 和最终耗时是三层不同的量，不能直接画等号。",
    "talk": "用面积统计交代空白与细节的矛盾，用 2×2 合并后的位置数解释从 Patch 到视觉序列。",
    "bridge": "想清楚为什么要分两步后，下一节沿着论文总架构图走完整条数据流，把每个模块的名字和职责一次对上号。",
    "facts": "CVPR 2026 正文 §1, Fig. 2(a)(b)：9 类文档有效面积统计；V4 实证联动：M11 真实 RTX 3090 耗时拆解",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "Figure 2 中 PPT 约 39.3% 的含义是什么？",
        "opts": [
          "有效视觉区域占页面总面积的比例",
          "视觉 Token 精确占比",
          "模型节省的计算量"
        ],
        "a": 0,
        "why": "正文 §1 讨论的是页面面积。39.3% 指 PPT 中有效视觉区域占页面面积的比例。",
        "wrongReasons": [
          "",
          "Token 还受缩放和表示合并影响，面积不能直接等同 Token 数。",
          "耗时还包含检测、解码和调度，不能由面积直接推出。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      },
      {
        "q": "作者为什么先定位区域，再让 VLM 识别？",
        "opts": [
          "因为空白区域也会占用输入和计算资源",
          "因为裁剪以后就不需要阅读顺序",
          "因为 VLM 无法识别完整图像"
        ],
        "a": 0,
        "why": "空白留在识别器的输入里，也会占图像块的位置。先定位可以少送一些这类区域。",
        "wrongReasons": [
          "",
          "区域识别后仍需要页面顺序才能正确重建。",
          "VLM 可以处理整图，作者关心的是效率与细节之间的取舍。"
        ],
        "displayOrder": [
          1,
          2,
          0
        ]
      },
      {
        "q": "Coarse-to-Fine 方法最重要的前提是什么？",
        "opts": [
          "裁剪区域越少越好",
          "定位模块要尽可能找全有效内容",
          "识别模型不需要高分辨率"
        ],
        "a": 1,
        "why": "如果第一步漏了表格，识别器就拿不到那块图。筛掉无关区域的同时，要尽量找全有效内容。",
        "wrongReasons": [
          "盲目减少区域可能漏掉有效内容。",
          "",
          "细阶段仍需要足够分辨率看清内容。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      }
    ],
    "practice": "不看页面，用大白话回答老师的追问：“PPT 上说九类文档有效面积均值 42.5%，这能说明原方案浪费了 57.5% 的推理时间吗？为什么？”",
    "slidesData": [
      {
        "n": 3,
        "img": "assets/slides/p03.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "先找区域的动机",
    "pptIs": "P09",
    "pptMl": "P03",
    "slidesIs": [
      {
        "n": 9,
        "img": "assets/slides-is/p09.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 3,
        "img": "assets/slides/p03.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §1, Fig. 2(a)(b)：9 类文档有效面积统计",
      "V4 实证联动：M11 真实 RTX 3090 耗时拆解"
    ],
    "rehearsalRubric": [
      "能准确说出 PPT 39.3%、论文 45.1%、报纸 60.3% 与九类均值 42.5%。",
      "能用大白话解释什么是图像小块（patch）和视觉 Token。",
      "能指出 patch 与最终视觉 Token 未必一一对应（存在合并与预算限制）。",
      "能明确区分“有效面积 42.5%”与“节省 57.5% 推理耗时”，不混为一谈。",
      "能用一句具体的漏框/裁切下标例子，交代粗到细路线的前提风险。"
    ]
  },
  {
    "id": "m3",
    "num": "05",
    "title": "先建立全局地图：两阶段架构里每个模块各管什么？",
    "ppt": "新版 P11、P15（旧版 P04）",
    "duration": "约 8 分钟",
    "slides": [
      11,
      15
    ],
    "lead": "先别急着钻进网络层细节。这一节沿着论文 Figure 3 从左走到右，盯住同一张表格，看它什么时候还是图块，什么时候才变成可读数据。",
    "goal": "能沿着完整数据流说出每个环节的输入与输出，分清论文里的 VRFM、官方代码里的 PP-DocLayoutV2、以及 0.9B 识别模型各自的边界。",
    "sections": [
      {
        "title": "沿着 Figure 3 走一遍：左粗右细，最后拼装",
        "body": "<p>读 Figure 3 时先追一条箭头。左侧整页图像进入 VRFM，输出区域框、类别和阅读关系。裁图程序回到原图取像素，类别决定给右侧识别器什么指令。组装阶段把结果接回整页。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-3.png\" data-caption=\"正文 Figure 3 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 3\"><img src=\"assets/paper/figure-3.png\" alt=\"正文 Figure 3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 3</b>　从左侧整页输入追到右侧的区域识别与整页重建。每一步核对上游交了哪些数据。</figcaption></figure><p><b>贯穿案例 · 样本 08 · 定位 → 识别 → 重建</b>　第 3 块为 <code>table</code>，框为 <code>[564, 352, 1115, 479]</code>。成品包含跨列及跨行的 HTML 单元格。 <a href=\"#m10\">查看同一页实测产物 →</a></p><figure class=\"teaching-flow\"><ol><li>整页图像</li><li>区域框、类别、页面关系</li><li>区域裁图与任务指令</li><li>单块结果</li><li>整页结构化文档</li></ol><figcaption>教学导图 · 展开 Figure 3 的主数据流。</figcaption></figure><div data-widget=\"pipeline\"></div>"
      },
      {
        "title": "避坑必记：论文名和官方开源代码名怎么对应？",
        "body": "<p>读论文和自己跑代码最容易晕的地方就在命名：CVPR 2026 论文正文从头到尾叫粗阶段为 <b>VRFM</b>（Valid Region Focus Module），但你去跑 PaddleOCR v1 官方代码时，配置文件里写的是 <b>PP-DocLayoutV2</b>——它们在系统分工上是同一个模块！</p><div data-widget=\"component-map\"></div><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>名称</th><th>准确指什么</th><th>常见误解提醒</th></tr></thead><tbody><tr><td>PaddleOCR-VL</td><td>整套两阶段文档解析系统</td><td>包含布局排序 + 裁剪 + 0.9B 识别 + 组装，不只是单个大模型。</td></tr><tr><td>VRFM / PP-DocLayoutV2</td><td>粗阶段布局与阅读顺序模块</td><td>论文称 VRFM，官方 v1 开源代码对应 PP-DocLayoutV2（v1.5 才换 V3）。</td></tr><tr><td>PaddleOCR-VL-0.9B</td><td>细阶段元素识别视觉语言模型</td><td>0.9B 是视觉编码器 + 投影器 + 0.3B 语言模型的总参数量，不含 VRFM。</td></tr><tr><td>ERNIE-4.5-0.3B</td><td>0.9B 内部的轻量语言大脑</td><td>只占 0.9B 中的约 3 亿参数，负责结合视觉特征与指令生成文本。</td></tr></tbody></table></div><div class=\"exp-jump\"><b>实证联动：</b>想跳过教学示意，直接看真实 17 块学术页怎么一步步变成 JSON 和 HTML 表格？ <a href=\"#m10\">直接去 M10 点击真实文档框，追踪 RTX 3090 实际输出 →</a></div>"
      },
      {
        "title": "再点一遍教学页，确认每一步多出了什么信息",
        "body": "<div data-widget=\"document\" data-stage=\"0\"></div><p>注意看第 5 步“区域裁剪”和第 6 步“内容识别”的分界：裁下来的时候表格还是像素图片，直到 0.9B VLM 读完它，单元格里的数字才真正变成文字和结构。</p>"
      }
    ],
    "example": "",
    "takeaway": "粗阶段 VRFM（PP-DocLayoutV2）定下“在哪、是什么、先读谁”，细阶段 0.9B VLM 负责读懂“里面写了什么”，最后按顺序拼回整页。",
    "talk": "沿 Figure 3 按顺序读完框、类别、裁图、识别结果和整页重建，再指给听众看样本 08 的同一块表格。",
    "bridge": "全局地图看清了，接下来把放大镜对准粗阶段的第一半：RT-DETR 到底是怎么在整页图像里找框和分类的？",
    "facts": "CVPR 2026 正文 §3.1, Figure 3；官方 PaddleOCR-VL.yaml v1 配置：PP-DocLayoutV2 + PaddleOCR-VL-0.9B",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "VRFM 输出区域框、类别和阅读顺序后，下一步最直接的动作是什么？",
        "opts": [
          "把整页送入语言模型生成摘要",
          "按区域框裁剪图像并结合类别选择识别指令",
          "为当前页面重新训练布局检测模型"
        ],
        "a": 1,
        "why": "裁图程序用框找到原图里的像素，再按类别选任务指令。阅读顺序等识别结束后用于拼回整页。",
        "wrongReasons": [
          "整页摘要与元素级解析不是同一个输出目标。",
          "",
          "推理时使用已有参数，不需要为每页重新训练。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "PaddleOCR-VL-0.9B 中的 0.9B 指什么？",
        "opts": [
          "整个端到端系统所有模块的总参数量",
          "VRFM 的参数量",
          "元素级视觉语言识别组件的规模"
        ],
        "a": 2,
        "why": "0.9B 包括区域识别模型里的视觉编码器、Projector 和语言模型。VRFM 的参数不计入这个数字。",
        "wrongReasons": [
          "0.9B 不包含 VRFM 等所有系统组件。",
          "VRFM 是另一套布局模块。",
          ""
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      }
    ],
    "practice": "指着 Figure 3 用 60 秒走完一遍，盯住里面的表格说清：哪一步拿到坐标？哪一步拿到类别？哪一步才真正读出表格数字？",
    "slidesData": [
      {
        "n": 4,
        "img": "assets/slides/p04.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "完整 Pipeline 与单页串联",
    "pptIs": "P11、P15",
    "pptMl": "P04",
    "slidesIs": [
      {
        "n": 11,
        "img": "assets/slides-is/p11.jpg"
      },
      {
        "n": 15,
        "img": "assets/slides-is/p15.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 4,
        "img": "assets/slides/p04.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §3.1, Figure 3",
      "官方 PaddleOCR-VL.yaml v1 配置：PP-DocLayoutV2 + PaddleOCR-VL-0.9B"
    ],
    "rehearsalRubric": [
      "能用大白话说清粗阶段与细阶段分别负责什么。",
      "能准确说出 VRFM 与 PP-DocLayoutV2 是论文名与官方 v1 实现名的对应关系。",
      "能分清 0.9B（整套识别 VLM）与 0.3B（内部语言模型），不把 0.9B 说成整套系统。",
      "能沿表格追踪“图像 → 框+类+顺序 → 裁图+指令 → 表格结构 → 拼回整页”。",
      "能说明单跑 0.9B 识别模型不等于跑通整页文档解析。"
    ]
  },
  {
    "id": "m4",
    "num": "06",
    "title": "第一步找位置与类别：RT-DETR 怎么把页面划成一块块？",
    "ppt": "新版 P12（旧版 P05）",
    "duration": "约 9 分钟",
    "slides": [
      12
    ],
    "lead": "想把公式、表格分别裁出来，程序得先知道它们落在页面什么坐标、分别属于哪一类。RT-DETR 一次扫过整页，就能同时交出这两样东西。",
    "goal": "能用通俗语言讲清 RT-DETR 的输入、处理和两路输出，说明边界框与类别分别交给后续哪一步，并理解此时尚未读字也尚未排序。",
    "sections": [
      {
        "title": "用真实框解释位置、类别与检测分数",
        "body": "<p><b>贯穿案例 · 样本 08 · 区域检测</b>　从样本 08 找到第 3 块表格。框决定下一步裁哪些像素，类别决定走表格识别。 <a href=\"#m10\">查看同一页实测产物 →</a></p><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" data-caption=\"真实实测图 · 样本 08 · 第 3 块\" aria-label=\"放大 样本 08 · 第 3 块\"><img src=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" alt=\"样本 08 · 第 3 块\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 第 3 块</b>　本站依据最终输出框从原页重建裁片。实际送入模型还会经过预处理。</figcaption></figure><p>框为 <code>[564, 352, 1115, 479]</code>。站点数据按框 IoU 在检测列表中匹配到的分数为 <b>0.9829</b>。它衡量检测候选，JSON 里的识别文本没有对应的字符置信度。</p>"
      },
      {
        "title": "从像素到候选区域",
        "body": "<p><b>特征图</b>把原始像素换成更容易判断的线索，网格上的每个位置存着一排数字。较细的尺度能保留边界和小字，较粗的尺度看得到表格轮廓。RT-DETR 把不同尺度的信息组织起来交给候选区域处理。</p><figure class=\"teaching-flow\"><ol><li>纸面像素与线条</li><li>多尺度特征</li><li>筛选初始候选查询</li><li>解码器读取对应局部特征</li><li>预测类别与框</li></ol><figcaption>教学简化 · RT-DETR 的流程。Figure 4 主要展示它与阅读顺序头的接口。</figcaption></figure><p><b>查询向量</b>是一个待确定区域的表示。检测解码器用它读取特征，更新候选位置及类别线索。输出头从同一个候选分别给出位置与类型。观察样本 08：如果类别猜成正文，系统可能发文字识别指令。若坐标少覆盖第一行，即使类别正确，下游裁图也缺一行。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4-detection.png\" data-caption=\"正文 Figure 4 · 检测局部 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 4 · 检测局部\"><img src=\"assets/paper/figure-4-detection.png\" alt=\"正文 Figure 4 · 检测局部\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4 · 检测局部</b>　在 RT-DETR 的出口停下，看框和类别如何接到排序。</figcaption></figure>"
      },
      {
        "title": "检查输出，再交给排序",
        "body": "<details class=\"optional-detail\"><summary>可能追问 · RT-DETR 给出 table 后，还缺哪些结果？</summary><p>要确定页面中各区域的先后关系，并识别表格裁图以恢复单元格和内容。先核对框是否盖住表头，再看类别是否走对识别分支。</p></details><p>上台时指着真实表格框，说明这个模块交出的三项信息与各自用途，再切换到区域排序。</p>"
      }
    ],
    "example": "",
    "takeaway": "RT-DETR 只负责回答“内容在哪里、分别是什么”，一次前向给出框、类别和检测分数；此时一个字都还没读，顺序也还没排。",
    "talk": "拿样本 08 的框说明检测器给出的坐标、类别和分数，接着解释候选查询如何找区域。",
    "bridge": "页面上所有区域都框出来、贴好标签了，可双栏论文该先读左栏下段还是右栏上段？下一节看 Pointer Network 怎么排顺序。",
    "facts": "CVPR 2026 正文 §3.1.1, Figure 4, §3.3.1；官方 PP-DocLayoutV2 配置文件（25 类阈值与 layout_nms）",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "检测模型输出一个 table 框和类别 table，能否说明表格内容已经识别？",
        "opts": [
          "能，类别就是表格内容",
          "不能，只有位置和类型，内容需要后续识别",
          "只有当置信度超过 0.9 才能"
        ],
        "a": 1,
        "why": "table 标签表示找到了表格区域。要知道里面有哪些行、列和单元格，还要识别裁图。",
        "wrongReasons": [
          "table 只是类型标签，不含单元格结构与文字。",
          "",
          "提高置信度也不会把类型标签变成表格内容。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      },
      {
        "q": "有了类别标签，系统下一步最直接能做什么？",
        "opts": [
          "选择合适的识别任务或指令",
          "改变原图分辨率",
          "决定训练集有多少页"
        ],
        "a": 0,
        "why": "例如区域被分成公式，系统就可以给识别模型发公式指令。看到类别之后才知道该用哪种任务。",
        "wrongReasons": [
          "",
          "类别可以帮助选择任务，不等于直接改变输入分辨率。",
          "训练集大小由数据构建决定，与当前预测标签不同。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      }
    ],
    "practice": "如果同学问“RT-DETR 已经标出 table 了，是不是说明表格已经识别完了？”，请用 30 秒讲清它还缺哪两步。",
    "slidesData": [
      {
        "n": 5,
        "img": "assets/slides/p05.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "VRFM 区域检测与分类",
    "pptIs": "P12",
    "pptMl": "P05",
    "slidesIs": [
      {
        "n": 12,
        "img": "assets/slides-is/p12.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 5,
        "img": "assets/slides/p05.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §3.1.1, Figure 4, §3.3.1",
      "官方 PP-DocLayoutV2 配置文件（25 类阈值与 layout_nms）"
    ],
    "rehearsalRubric": [
      "能用大白话解释边界框和类别分别有什么用途。",
      "能说清 RT-DETR 是由 PP-DocLayout Plus-L 初始化的目标检测器。",
      "能说明一次前向同时输出坐标和类别，减少多模型串联开销。",
      "能讲清坐标和类别都要转成向量（Embedding）相加，再交给排序网络。",
      "能明确指出这一步结束后既未读字也未排阅读顺序。"
    ]
  },
  {
    "id": "m5",
    "num": "07",
    "title": "第二步排阅读顺序：两两比较怎么替代易错的横向扫描？",
    "ppt": "新版 P13（旧版 P06）",
    "duration": "约 12 分钟",
    "slides": [
      13
    ],
    "lead": "框和类别都有了，但如果按从上到下、从左到右死板扫描，双栏论文就会左右串句。这一节把 Pointer Network 的“两两比高低、统计压在前面几块”彻底讲顺。",
    "goal": "能用统一编号的四区域双栏案例讲清横向扫描为什么错，手算一对区域的反向分数，并分清论文 0/1 示意与开源连续分数累加的区别。",
    "sections": [
      {
        "title": "固定区域身份，再比较两种读法",
        "body": "<p>固定四个框的空间身份。1 左上，2 左下，3 右上，4 右下。按行扫会得到 <code>1 → 3 → 2 → 4</code>，按栏读则是 <code>1 → 2 → 3 → 4</code>。数字是区域身份，在计算中保持不变。</p><div data-widget=\"order\"></div>"
      },
      {
        "title": "0.82 从哪里来",
        "body": "<p>框坐标和类别先编码成一排数字，叫区域 <b>Embedding</b>。起初每个框只带自己的信息。6 层 Transformer 逐层更新这些表示，例如左栏正文可以参考左栏标题的位置及类别。</p><details class=\"optional-detail\"><summary>补一点前置 · Self-Attention 怎样读附近区域？</summary><p>同一组区域各自生成三排数字。Query（Q）表示当前区域要找什么，Key（K）表示另一个区域可如何被匹配，Value（V）表示匹配后读取的内容。一个框可以同时参考多个框。</p><p>把某个查询与两个候选的缩放后分数简化为 <code>[0, ln 3]</code>。Softmax 先取指数得 <code>[1,3]</code>，再除以总和得 <code>[0.25,0.75]</code>。假设两候选的 Value 用一个数代表，分别为 <code>2</code> 和 <code>6</code>，汇总即 <code>0.25×2+0.75×6=5</code>。真实层对向量逐维加权，各层持续更新区域表示。</p></details><p>接下来换到排序关系头。它把更新后的每个区域表示分别投影出一对新的 Q、K，用来给区域成对打分。此处的输出是先后分数，计算到 Sigmoid 就能用于排序，不再汇总 Value。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4.png\" data-caption=\"正文 Figure 4 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 4\"><img src=\"assets/paper/figure-4.png\" alt=\"正文 Figure 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4</b>　先看坐标、类别与 Transformer，再在下排沿关系头、点积、Sigmoid、补全和排序逐步追踪。</figcaption></figure><figure class=\"teaching-flow\"><ol><li>框坐标和类别</li><li>位置与类别 Embedding</li><li>上下文化区域表示</li><li>关系头 Q / K</li><li>点积与 Sigmoid</li></ol><figcaption>原创教学导图 · Figure 4 中产生矩阵分数的路径。</figcaption></figure><p>用教学向量 <code>q₁=[1,0.5]</code> 和 <code>k₃=[1,1]</code>。点积是对应项相乘再相加，得到 <code>1×1 + 0.5×1 = 1.5</code>。Sigmoid 把它变成 <code>1/(1+exp(−1.5))≈0.818</code>，显示为 0.82。用 1 减原分数得到约 0.18。</p><details class=\"optional-detail\"><summary>可能追问 · 为什么这里用 Sigmoid？</summary><p>每一对区域单独判断先后，区域 1 可以同时排在区域 2 和区域 3 之前。注意力里的 Softmax 则把一个查询对多个输入的分数化成总和为 1 的汇总权重。</p></details>"
      },
      {
        "title": "动手走一遍：从 N×N 打分矩阵到最终阅读路径",
        "body": "<p>读下面这个交互矩阵时，记住一句话就不会乱：<b>行 i 代表“先读的一方”，列 j 代表“后读的一方”</b>。格子 (i, j) 的数越大，说明网络越确信“区域 i 应该排在区域 j 前面”。点“打乱候选列表”试试——演示只重排同一套教学分数，没有重跑模型，因此路径仍为 <code>1 → 2 → 3 → 4</code>。</p><div data-widget=\"matrix\"></div><details class=\"optional-detail\"><summary>进阶：论文 Figure 4 的 0/1 示意 vs 官方代码连续概率累加</summary><p>论文正文只一句话交代了预测 N×N 相对顺序矩阵，Figure 4 粉框为了好懂画成了 0 和 1 的整数示例。查看官方 <code>PP-DocLayoutV2</code> 开源实现（<code>win-accumulation</code>），它在 Sigmoid 之后保留的是 0 到 1 之间的连续概率（比如 0.82，反向就补成 1 − 0.82 = 0.18），再把每一列的数加起来做升序排列（ArgSort）。列和越小，说明压在它前面的区域越少，就越先读。真实成对分数可能冲突；这里的列和把局部关系汇总为一个排序分数。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s12.png\" data-caption=\"补充材料 Figure S12 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S12\"><img src=\"assets/paper/figure-s12.png\" alt=\"补充材料 Figure S12\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S12</b>　补充材料给出的真实复杂文档阅读顺序结果，可放大检查跨栏和图文之间的编号跳转。</figcaption></figure></details><div class=\"exp-jump\"><b>实证联动：</b>想看看真实双栏论文和混排页上，PP-DocLayoutV2 排出的阅读序号长什么样？ <a href=\"#m10\">到 M10 对照阅读顺序图与 JSON 字段 →</a></div><p><b>贯穿案例 · 样本 08 · 排序与导出</b>　样本 08 第 3 块表格在最终列表里有位置，导出的 <code>block_order</code> 却为 <code>null</code>。此字段只对配置选定的类别编号，不能用它还原内部 N×N 分数。 <a href=\"#m10\">查看同一页实测产物 →</a></p>"
      }
    ],
    "example": "",
    "takeaway": "Pointer Network 通过“区域两两比先后 + 反向补全 + 按列求和升序排名”推导出阅读顺序，记录的是版面逻辑先后而非死板坐标远近。",
    "talk": "固定四块身份，用 1 和 3 做一次点积、Sigmoid、反向补全，再解释列和。最后区分内部排序与导出字段。",
    "bridge": "位置、类别、顺序全都齐了，现在终于轮到真正“认字、读公式、解表格”的主角——0.9B 视觉语言模型登场。",
    "facts": "CVPR 2026 正文 §3.1.1, Figure 4：6 层 Transformer 与 Pointer Network；官方 PP-DocLayoutV2 开源实现：win-accumulation 连续分数按列求和",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "为什么复杂双栏页面不能简单按 y 坐标（上下方向的位置）从上到下排序？",
        "opts": [
          "因为不同栏的区域可能在相近高度，但阅读时需要先读完一栏",
          "因为所有区域都没有坐标",
          "因为 OCR 不支持双栏文字"
        ],
        "a": 0,
        "why": "左右栏的上段可能一样高。只按高度排，左栏上段后面就可能接了右栏。正确的路径要看区域之间的关系。",
        "wrongReasons": [
          "",
          "检测阶段已经给出了区域坐标。",
          "双栏的困难是区域关系，OCR 并非天然不支持双栏。"
        ],
        "displayOrder": [
          1,
          2,
          0
        ]
      },
      {
        "q": "Pointer Network 在这篇论文里主要负责什么？",
        "opts": [
          "识别表格里的文字",
          "判断区域之间的相对先后关系并恢复阅读顺序",
          "检测每个字符的边界框"
        ],
        "a": 1,
        "why": "Pointer Network 比较成对区域的先后，再由后处理得到整页排列。每块写了什么留给识别模型。",
        "wrongReasons": [
          "表格内容交给后续 VLM 识别。",
          "",
          "字符检测与区域级顺序预测是不同任务。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      }
    ],
    "practice": "合上页面，固定 1 左上、2 左下、3 右上、4 右下，讲清横向扫描为什么错；再算一下如果行 1 列 3 是 0.82，行 3 列 1 补成多少？为什么列和越小越先读？",
    "slidesData": [
      {
        "n": 6,
        "img": "assets/slides/p06.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "Pointer Network 阅读顺序",
    "pptIs": "P13",
    "pptMl": "P06",
    "slidesIs": [
      {
        "n": 13,
        "img": "assets/slides-is/p13.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 6,
        "img": "assets/slides/p06.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §3.1.1, Figure 4：6 层 Transformer 与 Pointer Network",
      "官方 PP-DocLayoutV2 开源实现：win-accumulation 连续分数按列求和"
    ],
    "rehearsalRubric": [
      "能统一四区域编号（1 左上、2 左下、3 右上、4 右下），讲清横向扫 1→3→2→4 为何串行。",
      "能解释为什么排序网络同时需要边界框坐标和元素类别。",
      "能用“两两比高矮”通俗解释 N×N 相对先后矩阵。",
      "能说清“行＝先读、列＝后读”，并解释列和 Σ 越小为何越靠前。",
      "能区分论文 0/1 教学示意与官方开源连续分数累加。"
    ]
  },
  {
    "id": "m6",
    "num": "08",
    "title": "第三步细读内容：0.9B 视觉语言模型怎么看图写代码？",
    "ppt": "新版 P14（旧版 P07）",
    "duration": "约 13 分钟",
    "slides": [
      14
    ],
    "lead": "顺着一块公式裁图，从像素分块走到 LaTeX。再回到样本 08 的第 3 块表格，看结构标记怎样还原合并单元格。",
    "goal": "能用大白话讲清 NaViT 视觉编码器、2 层 MLP 投影器和 ERNIE-4.5-0.3B 各自的角色，并说清 OTSL、HTML、Markdown 转换时的结构保真边界。",
    "sections": [
      {
        "title": "从公式像素到视觉向量",
        "body": "<p>图片由像素组成。Patch Embedding 将每个小块的像素转换成一排可学习的数。视觉编码器用注意力把图块间的线索结合起来，例如某个小字符和基线之间的上下位置关系。</p><div data-widget=\"patch-budget\"></div><p>固定方形尺寸容易改变细长公式的比例，直接把整页一律缩小会使小字难辨。论文使用 NaViT 风格动态分辨率。原版处理器按预算调整图像，尽量保留宽高比，再把宽高对齐到 14×2 的倍数。计算代价还取决于视觉编码器、区域数量和解码长度。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-3-vlm.png\" data-caption=\"正文 Figure 3 · 区域识别 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 3 · 区域识别\"><img src=\"assets/paper/figure-3-vlm.png\" alt=\"正文 Figure 3 · 区域识别\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 3 · 区域识别</b>　右半部把同一块裁图送入视觉编码器。正文 §3.1.2 补充了中间的投影器。</figcaption></figure>"
      },
      {
        "title": "Projector 怎样把图像交给语言模型",
        "body": "<p>语言模型在每个输入位置接收固定宽度的向量。原版视觉表示每个 Patch 有 1152 个值。公开实现先归一化，再把相邻 2×2 的四个位置合并成一组，得到 4608 维输入，经 <code>4608 → 4608 → 1024</code> 两层线性变换，中间用 GELU 做非线性变换。对应的视觉序列长度缩为四分之一。</p><figure class=\"teaching-flow\"><ol><li>4 个视觉位置 × 1152 维</li><li>2×2 归组 · 1 × 4608</li><li>两层 MLP · 中间 GELU</li><li>1 个语言输入位置 × 1024 维</li></ol><figcaption>原版公开实现的张量宽度。示例四个位置构成一个完整合并组。</figcaption></figure><p>用小向量看两次计算。假设输入 <code>[1,2]</code>，第一层计算 <code>[1+2, 2×1−2]=[3,0]</code>。GELU 后约为 <code>[2.996,0]</code>。第二层把 <code>[a,b]</code> 映射到 <code>[a,b,a+b]</code>，输出约 <code>[2.996,0,2.996]</code>。这里 2→2→3 是教学维度，向量的数字和权重都是自设的。</p><details class=\"optional-detail\"><summary>可能追问 · 语言模型拿到的是图像、向量，还是文字？</summary><p>它在输入的图像占位处接收视觉向量，在指令位置接收文字 Token 的 Embedding。Projector 的出口仍是向量。</p></details><p><a href=\"https://github.com/PaddlePaddle/PaddleX/blob/v3.3.12/paddlex/inference/models/doc_vlm/modeling/paddleocr_vl/_projector.py\">查原版 PaddleX 投影器</a> · <a href=\"https://huggingface.co/PaddlePaddle/PaddleOCR-VL/blob/main/config.json\">查公开模型配置</a></p>"
      },
      {
        "title": "图像和任务指令共同决定下一步生成",
        "body": "<p>公式任务把图像向量、<code>Formula Recognition:</code> 的文字向量和已生成前缀一起作为上下文。ERNIE 逐个预测后续 Token。3D-RoPE 给位置比较提供图像的行列等信息，本节只需要知道它帮助模型区分空间位置。</p><div data-widget=\"vlm\"></div><div data-widget=\"formula-prefix\"></div><details class=\"optional-detail\"><summary>可能追问 · 为什么同一套模型也能识别表格？</summary><p>系统依据区域类别切换任务指令。训练包含多类区域图与对应答案格式，因此同一模型可按要求生成不同类型的输出。</p></details>"
      },
      {
        "title": "表格结构怎样进入最终 Markdown",
        "body": "<figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" data-caption=\"真实实测图 · 样本 08 · 合并表头\" aria-label=\"放大 样本 08 · 合并表头\"><img src=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" alt=\"样本 08 · 合并表头\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 合并表头</b>　观察横跨三列的表头和纵跨三行的首列。</figcaption></figure><p>OTSL 用控制标记表示网格。用一张两行两列的缩小教学表，跟踪 <code>&lt;fcel&gt;</code> 起始单元格、<code>&lt;lcel&gt;</code> 延续左侧单元格、<code>&lt;nl&gt;</code> 换行，最后把它还原到 HTML。</p><div data-widget=\"table-structure\"></div><p>复杂表格的行列合并由 HTML 的 <code>rowspan</code> 和 <code>colspan</code> 表达，最终可以直接嵌入 Markdown 文件。真实公开产物保留了 HTML，交互里的中间 OTSL 仅用于教学。</p><p><b>贯穿案例 · 样本 08 · 真实输出</b>　查看第 3 块的原始 HTML 和渲染结果，再找出两个合并方向。 <a href=\"#m10\">查看同一页实测产物 →</a></p>",
        "anchor": "table-encoding"
      }
    ],
    "example": "",
    "takeaway": "NaViT 按原比例保留细节，2 层 MLP 当视觉到语言的翻译桥，ERNIE-4.5-0.3B 按指令输出四类结构；复杂合并表格通过 OTSL → HTML 保住拓扑，最终直接内嵌在 Markdown 文件中。",
    "talk": "沿公式裁图讲清 Patch、视觉编码、Projector、指令与生成。用合并表头说明结构输出何时进入 Markdown。",
    "bridge": "整套推理流水线已经全看懂了，那检测、排序和 0.9B 识别这一身本领是怎么训出来的？3000 万级数据又从哪来？",
    "facts": "CVPR 2026 正文 §3.1.2, §3.3.2：NaViT, Keye-VL, 2-layer MLP, ERNIE-4.5-0.3B, 3D-RoPE, OTSL；实测核验：样本 05 / 08 真实 .md 中的内嵌 HTML <table>",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "MLP Projector 最主要的作用是什么？",
        "opts": [
          "检测文档中的表格边界",
          "把视觉编码特征映射到语言模型可接收的表示空间",
          "决定文档阅读顺序"
        ],
        "a": 1,
        "why": "Projector 收到视觉向量，再把它们变成语言模型能接收的表示。它的输出仍是向量。",
        "wrongReasons": [
          "表格外框由布局检测给出，Projector 负责映射视觉表示。",
          "",
          "页面顺序由 VRFM 给出。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "ERNIE-4.5-0.3B 中的 0.3B 指什么？",
        "opts": [
          "整个 PaddleOCR-VL-0.9B 的参数量",
          "语言模型部分的参数规模",
          "输入视觉 Token 数量"
        ],
        "a": 1,
        "why": "0.3B 是语言模型部分的参数规模。加上视觉编码器和 Projector 等组件，区域识别 VLM 的标称规模是 0.9B。",
        "wrongReasons": [
          "0.9B 才是整个 VLM 的标称规模。",
          "",
          "参数量与当前输入 Token 数是不同量。"
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      },
      {
        "q": "原生动态分辨率意味着模型完全没有输入预算限制吗？",
        "opts": [
          "是",
          "否，仍然受输入分辨率和视觉 Token 预算限制"
        ],
        "a": 1,
        "why": "长条正文和近方形表格可以按不同尺寸处理。模型仍要切图块，也可能为满足像素预算而缩放。",
        "wrongReasons": [
          "动态分辨率仍受预算限制，并可能调整尺寸。",
          ""
        ],
        "displayOrder": [
          1,
          0
        ]
      }
    ],
    "practice": "请用大白话回答：“为什么要引入 OTSL？最终生成的 .md 文件里，复杂合并表格还是 Markdown 管道语法吗？”",
    "slidesData": [
      {
        "n": 7,
        "img": "assets/slides/p07.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "0.9B VLM 区域识别",
    "pptIs": "P14",
    "pptMl": "P07",
    "slidesIs": [
      {
        "n": 14,
        "img": "assets/slides-is/p14.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 7,
        "img": "assets/slides/p07.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §3.1.2, §3.3.2：NaViT, Keye-VL, 2-layer MLP, ERNIE-4.5-0.3B, 3D-RoPE, OTSL",
      "实测核验：样本 05 / 08 真实 .md 中的内嵌 HTML <table>"
    ],
    "rehearsalRubric": [
      "能用大白话解释 NaViT 动态分辨率，且不说“绝不缩放、绝不切块”的绝对话。",
      "能说清 2 层 MLP Projector 是视觉向量到语言模型输入空间的翻译桥。",
      "能分清 0.9B（整个识别 VLM）与 0.3B（内部 ERNIE 语言模型）。",
      "能说出同一套权重通过指令切换正文、公式、表格、图表四类任务。",
      "能解释 OTSL 的作用，并说明纯 Markdown 管道表不支持合并单元格，故 .md 中内嵌 HTML 表格。"
    ]
  },
  {
    "id": "m7",
    "num": "09",
    "title": "模型是怎么训出来的？两条解耦链路与多源精修数据管线",
    "ppt": "新版 P16（旧版 P08）",
    "duration": "约 10 分钟",
    "slides": [
      16
    ],
    "lead": "推理时框、顺序和内容都是模型给的答案；训练时这三件事必须分别给参考答案。而且 VRFM 和 0.9B VLM 是完全分开训练的，中间没有权重串行传递。",
    "goal": "能分清 VRFM 和 VLM 各自的训练阶段与监督目标，讲清伪标注精修与难例定向合成的思路，并避免把 29M/2.7M 相加或混淆三套“两阶段”。",
    "sections": [
      {
        "title": "一次训练更新和一次推理分别做什么",
        "body": "<p><b>贯穿案例 · 样本 08 · 错例进入训练教学</b>　第 15 块的公式把下标里的 1 识成了 l。这里用已观察的错误构造一条示例训练样本。 <a href=\"#m10\">查看同一页实测产物 →</a></p><div data-widget=\"training-example\"></div><details class=\"optional-detail\"><summary>可能追问 · 冻结检测器以后它还会工作吗？</summary><p>冻结指优化器不更新这部分参数。系统仍需获得检测结果供排序使用，检测的前向计算或预先缓存的结果仍有用途。</p></details>"
      },
      {
        "title": "两条训练线分别在学什么",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>训练对象</th><th>阶段 1</th><th>阶段 2</th></tr></thead><tbody><tr><td>VRFM</td><td>RT-DETR 核心从 PP-DocLayout Plus-L 初始化，学习定位与类别</td><td>固定检测核心，训练 Pointer Network。用成对顺序标签与 GCE 计算排序损失</td></tr><tr><td>0.9B 区域识别</td><td>29M 图文样本做预适配，视觉编码器和语言模型用已有权重初始化</td><td>2.7M 指令样本做任务微调，论文 Table 1 两阶段均写 All 可训练</td></tr></tbody></table></div><p>成对排序和生成公式需要不同监督。GCE 是论文用于排序的损失，旨在减轻含噪标签的影响。29M 与 2.7M 是两阶段规模，独立样本总数需要另查重叠状况。</p><details class=\"optional-detail\"><summary>核对 Table 1 的训练设置</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-1.png\" data-caption=\"正文 Table 1 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 1\"><img src=\"assets/paper/table-1.png\" alt=\"正文 Table 1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 1</b>　先看两阶段的训练对象与图块预算，再按需核对学习率、批次和上下文长度。</figcaption></figure><p>论文中的三个阶段划分各有用途：系统推理分布局和识别，VRFM 训练分检测和排序，0.9B 训练分对齐和任务微调。</p></details>"
      },
      {
        "title": "真实答案怎样准备",
        "body": "<p>PP-StructureV3 提供伪标注初稿，较大的 VLM 对照原图精修，再进行过滤。论文还针对手写、旋转表格等弱项补合成样本。训练用到的数据与最后测表现的数据有不同职责。</p><details class=\"optional-detail\"><summary>查看数据构建原图</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s1.png\" data-caption=\"补充材料 Figure S1 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S1\"><img src=\"assets/paper/figure-s1.png\" alt=\"补充材料 Figure S1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S1</b>　图示给出文本数据如何整合来源、自动标注与筛选。</figcaption></figure></details>"
      }
    ],
    "example": "",
    "takeaway": "VRFM（先检测后冻结训排序）与 VLM（先 29M 对齐再 2.7M 微调）完全解耦训练，高质量数据来自“伪标注 → 大模型精修 → 幻觉过滤 → 难例定向合成”循环。",
    "talk": "用一个下标错例解释训练答案和损失。再区分检测核心冻结与 0.9B 两阶段适配。",
    "bridge": "训练讲完了，论文怎么考这份模型的成绩单？主实验 92.62 分、消融实验和 A100 效率表各自证明了什么、又没证明什么？",
    "facts": "CVPR 2026 正文 §3.2–3.3, Table 1；补充材料 §I, Figure S1：四类数据构建与自动精修",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "VRFM 第二阶段训练时，论文冻结了什么？",
        "opts": [
          "整个 VRFM",
          "RT-DETR 检测核心，只训练 Pointer Network",
          "VLM 语言模型"
        ],
        "a": 1,
        "why": "先训练 RT-DETR 检测核心，再把这部分参数固定下来，只更新 Pointer Network。",
        "wrongReasons": [
          "整个模块都冻结就无法训练排序网络。",
          "",
          "VLM 不属于这个 VRFM 排序训练阶段。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "如果只使用官方预训练权重在 3090 上运行推理与评测，这项实验应怎样命名？",
        "opts": [
          "完整复现论文训练",
          "推理复现／评测复现",
          "从零训练了 0.9B 模型"
        ],
        "a": 1,
        "why": "已有权重直接处理新页面并接受评测，这叫推理或评测复现。汇报时用实际输出和评测记录说明完成范围。",
        "wrongReasons": [
          "没有重复大规模训练，不能这样命名。",
          "",
          "使用预训练参数进行推理，没有从零学习权重。"
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      }
    ],
    "practice": "画出“三套两阶段”对照，并说明 VRFM 为什么要冻结检测核心再训排序，以及为什么 29M 和 2.7M 不能直接相加。",
    "slidesData": [
      {
        "n": 8,
        "img": "assets/slides/p08.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "训练过程与数据构建",
    "pptIs": "P16",
    "pptMl": "P08",
    "slidesIs": [
      {
        "n": 16,
        "img": "assets/slides-is/p16.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 8,
        "img": "assets/slides/p08.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §3.2–3.3, Table 1",
      "补充材料 §I, Figure S1：四类数据构建与自动精修"
    ],
    "rehearsalRubric": [
      "能说清 VRFM 两阶段训练顺序，以及为什么要冻结检测核心。",
      "能说清 VLM 两阶段（29M 对齐 + 2.7M 微调）分别解决什么问题。",
      "能用大白话解释伪标注、大模型精修、幻觉过滤和难例定向合成。",
      "能主动避免把 29M 和 2.7M 相加，也能分清三套不同的“两阶段”。",
      "能明确说明本次课程实验使用官方预训练权重做推理验证，未重跑论文训练。"
    ]
  },
  {
    "id": "m8",
    "num": "10",
    "title": "怎么读懂论文成绩单？实验设计三问、指标、主表、消融与效率",
    "ppt": "新版 P17–P21（旧版 P09–P12）",
    "duration": "约 16 分钟",
    "slides": [
      17,
      18,
      19,
      20,
      21
    ],
    "lead": "不要只会背 92.62 分！先看清作者围绕“精度是否提升、提升是否来自 VRFM、成本是否划算”三个问题怎样搭实验，再拆解四类指标、S/M/L 同权重三档、消融归因与 A100/消费级单卡效率边界。",
    "goal": "能讲清实验设计三问、每项指标在查什么错、Table S2 能证明与不能证明的边界，以及为什么 A100 批处理吞吐不能直接类比 RTX 3090 单页耗时。",
    "sections": [
      {
        "title": "先问清楚做了哪三组对照",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>研究问题</th><th>看哪里</th><th>对比口径</th></tr></thead><tbody><tr><td>解析效果怎么样？</td><td>正文 Table 2</td><td>同一基准看综合分和分项，再读同权重 S/M/L</td></tr><tr><td>替换布局模块后怎样？</td><td>补充材料 Table S2</td><td>固定 0.9B，比较 PP-DocLayout 与整套 VRFM</td></tr><tr><td>在什么条件下更快？</td><td>正文 Table 7、补充材料 Table S4</td><td>吞吐、显存及运行设置一起读</td></tr></tbody></table></div>"
      },
      {
        "title": "一、考卷怎么打分？四类指标分别抓四种错",
        "body": "<p>文档解析不能只算一个字准率：如果表格数字全对但合并表头串列了，只算字准率照样高分。切换下面标签，看四类指标分别抓什么错：</p><div data-widget=\"metrics\"></div><div class=\"formula-block\">Overall = [ 100 × (1 − Text Edit) + Formula CDM + Table TEDS ] ÷ 3</div><p><b>两个必记口径：</b>① <b>Reading Order Edit（阅读顺序）单独报告，不计入 Overall</b>；② 92.62 是文字、公式、表格三项的百分制平均分，<b>绝不能说成“92.62% 的页面完全正确”</b>。</p><p><b>贯穿案例 · 样本 08 · 分项指标</b>　第 3 块若漏了合并格，先看表格结构指标。第 15 块认错下标可影响公式 CDM。双栏段落交换则看独立的 Reading Order Edit。 <a href=\"#m10\">查看同一页实测产物 →</a></p><p>教学算例：Text Edit=0.1、Formula CDM=80、Table TEDS=70 时，Overall 为 <code>(90+80+70)/3=80</code>。真实 92.62 对应论文的综合评测口径。</p>"
      },
      {
        "title": "精度 · 92.62 从哪些分项来",
        "body": "<div data-widget=\"results\"></div><p>在 OmniDocBench v1.5（1,355 页、9 类文档）上，<b>PaddleOCR-VL-L 拿到 92.62 分</b>，领先传统流水线最强 PP-StructureV3（86.73）接近 6 分、领先 72B 通用大模型 Qwen2.5-VL-72B（87.02）超过 5.5 分、领先同赛道最强专有模型 MinerU2.5（90.67）<b>1.95 分</b>。不过阅读顺序上 0.043 对 0.044 只领先了一点点，汇报时要如实说。</p><p><b>重要问题：S / M / L 三档是不是训了三个不同的模型？</b><b>不是！它们共用同一套 0.9B 权重</b>，区别仅仅在于推理预处理时允许输入的最高像素上限不同——像素预算越高，单页视觉 Token 越多，成绩越精细：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>配置档位</th><th>是否同一权重</th><th>单区像素预算范围</th><th>整页平均视觉 Token</th><th>OmniDocBench v1.5 Overall ↑</th></tr></thead><tbody><tr><td>PaddleOCR-VL-S</td><td>同一套 0.9B</td><td>[3,136, 235,200]</td><td>1,898</td><td>91.55（已超 MinerU2.5 的 90.67）</td></tr><tr><td>PaddleOCR-VL-M</td><td>同一套 0.9B</td><td>[3,136, 392,000]</td><td>2,259</td><td>92.17</td></tr><tr><td>PaddleOCR-VL-L</td><td>同一套 0.9B</td><td>[3,136, 627,200]</td><td>2,561</td><td><b>92.62</b>（CVPR 正文 Table 2 主结果）</td></tr></tbody></table></div><details class=\"optional-detail\"><summary>查看 Table 2 原表 & 92.62 vs 92.86 口径说明</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-2.png\" data-caption=\"正文 Table 2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 2\"><img src=\"assets/paper/table-2.png\" alt=\"正文 Table 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 2</b>　原表对比了 Pipeline、通用 VLM 和专用 VLM 共三大类方法。</figcaption></figure><p>官方榜单后来记录过 92.86，与 CVPR 2026 正文 Table 2 的 92.62 属不同版本或口径，课堂上统一报论文原表的 92.62，不混用。</p></details>"
      },
      {
        "title": "按需核对 · 图表、语种与纯表格结构",
        "body": "<details class=\"optional-detail\"><summary>查看元素级结果与原表</summary><p>旧版汇报漏讲了论文两项非常有说服力的元素级与多语言实验（Tables 3–6 & Table S3），但也顺带暴露了一处诚实的短板：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>实验表</th><th>测什么</th><th>核心结果与亮/短板</th></tr></thead><tbody><tr><td>Table 3（表格块）</td><td>OmniDocBench-Table-block</td><td>综合 TEDS <b>0.9046</b> 第一；但<b>纯结构 Structural TEDS 0.9420 略低于 MinerU2.5 的 0.9539</b>（坦诚短板）。</td></tr><tr><td>Table 4（文字块）</td><td>17,148 块、9 类文档</td><td>9 类全部第一或并列第一（学术文献 0.021，最难的是试卷 0.115）。</td></tr><tr><td>Table 5（公式块）</td><td>1,050 张公式裁图</td><td>Overall CDM <b>0.9404</b>（英 0.9773 / 中 0.9035），显著领先 MinerU2.5（0.9187）。</td></tr><tr><td>Table 6（图表块）</td><td>1,801 张内部人工核验图表</td><td>RMS-F1 <b>0.8440</b> > PP-StructureV3（0.8060）> Qwen2.5-VL-72B（0.7300）；<b>MinerU2.5 / dots.ocr / MonkeyOCR 均缺图表解析能力</b>。</td></tr><tr><td>Table S3（多语言）</td><td>10 种代表文字（共支持 109 语种）</td><td>复杂低资源文字优势悬殊：泰卢固语 0.011（竞品 0.758–0.937）、阿拉伯语 0.122、日语 0.086。</td></tr></tbody></table></div><details class=\"optional-detail\"><summary>展开核对 Tables 3–6 与 Table S3 论文原表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-3.png\" data-caption=\"正文 Table 3 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 3\"><img src=\"assets/paper/table-3.png\" alt=\"正文 Table 3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 3</b>　注意 Structural TEDS 一列 MinerU2.5 为 0.9539。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-4.png\" data-caption=\"正文 Table 4 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 4\"><img src=\"assets/paper/table-4.png\" alt=\"正文 Table 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 4</b>　9 类文档文字块编辑距离（越低越好）。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-5.png\" data-caption=\"正文 Table 5 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 5\"><img src=\"assets/paper/table-5.png\" alt=\"正文 Table 5\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 5</b>　1,050 块公式 CDM 对比。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-6.png\" data-caption=\"正文 Table 6 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 6\"><img src=\"assets/paper/table-6.png\" alt=\"正文 Table 6\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 6</b>　1,801 张中英文内部图表基准 RMS-F1。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s3.png\" data-caption=\"补充材料 Table S3 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table S3\"><img src=\"assets/paper/table-s3.png\" alt=\"补充材料 Table S3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S3</b>　10 种代表语种编辑距离对比（越低越好）。</figcaption></figure></details></details>"
      },
      {
        "title": "布局对照 · 识别器固定时发生了什么",
        "body": "<p>固定 0.9B 识别器后，替换整套布局方案，得分从 <code>89.96 → 92.62</code>，视觉 Token 从 <code>2347 → 2561</code>。</p><details class=\"optional-detail\"><summary>可能追问 · 排序网络单独贡献了 2.66 分吗？</summary><p>这组实验一次替换了整套布局。若要量化排序的贡献，可以固定检测框、类别、裁图与识别输出，只换排序，再独立比较阅读顺序和最终解析。论文也没有报告 3D-RoPE、GCE 或投影 MLP 的单项消融。</p></details><details class=\"optional-detail\"><summary>查看 Table S2 原表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s2.png\" data-caption=\"补充材料 Table S2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table S2\"><img src=\"assets/paper/table-s2.png\" alt=\"补充材料 Table S2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S2</b>　看固定 0.9B 的两行，再和更换识别器的其他对照区分开。</figcaption></figure></details><p>多出的 Token 可能来自更多或不同尺寸的裁图。找回细小区域需要区域召回与裁片级对照才能验证。</p>"
      },
      {
        "title": "效率 · 先读设备、后端和批量条件",
        "body": "<div data-widget=\"efficiency\"></div><p>在单张 <b>A100 + vLLM 0.10.2 + PDF batch=512</b> 条件下，PaddleOCR-VL-L 吞吐 <b>1.6192 pages/s</b>，比 MinerU2.5（1.0574）快 <b>53.1%</b>；但平均显存 <b>42.1 GB vs 41.9 GB</b> 基本持平——论文所谓“显存降 46%”是相对 78.5 GB 的 dots.ocr 说的！另外 Table 7 没写测试页数，各行 <code>总耗时 × pages/s ≈ 980 页</code>，属于表格反推，不是论文声明。</p><p>补充材料 <b>Table S4</b> 给出了消费级单卡（配合 vLLM 推理引擎）的实测，说明 0.9B 确实能在 12–24 GB 单卡上跑起来：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>显卡型号（Table S4, vLLM）</th><th>吞吐（pages/s）</th><th>峰值/平均显存</th><th>对本地实验的启示</th></tr></thead><tbody><tr><td>RTX 4090D</td><td>1.1597</td><td>16.7 GB</td><td>消费级旗舰配 vLLM 批处理可超 1 页/秒</td></tr><tr><td>NVIDIA A10</td><td>0.7921</td><td>14.1 GB</td><td>数据中心中端推理卡可流畅部署</td></tr><tr><td>RTX 5070</td><td>0.7584</td><td>8.9 GB</td><td>不到 9 GB 显存即可运行</td></tr><tr><td>RTX 3060</td><td>0.3568</td><td>11.9 GB</td><td>入门 12 GB 消费卡也能跑通</td></tr></tbody></table></div><p><b>为什么不能拿 A100 的 1.62 pages/s 直接和我们 RTX 3090 实测的 16.1 秒/页硬比？</b>原因有四条：① 显卡算力与显存带宽不同（A100 vs RTX 3090）；② 推理引擎不同（vLLM 专门做了连续批处理与 KV Cache 算子优化，我们本地跑的是原生 Paddle <code>batch_size=1</code> 串行逐块解码）；③ 批大小不同（PDF batch 512 满载 GPU vs 单页串行）；④ 像素预算不同（官方权重默认 <code>max_pixels=2,822,400</code> 高于论文 L 档 <code>627,200</code>）。</p><details class=\"optional-detail\"><summary>查看 Table 7 与 Table S4 原表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-7.png\" data-caption=\"正文 Table 7 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 7\"><img src=\"assets/paper/table-7.png\" alt=\"正文 Table 7\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 7</b>　A100 上四种方法效率与显存对比。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s4.png\" data-caption=\"补充材料 Table S4 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table S4\"><img src=\"assets/paper/table-s4.png\" alt=\"补充材料 Table S4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S4</b>　多硬件（A100/A10/4090D/5070/3060）与 vLLM/SGLang 对比。</figcaption></figure></details><div class=\"exp-jump\"><b>实证联动：</b>第一篇论文精读全部完成！接下来亲眼看看它在真实显卡上怎么搭环境、怎么跑出结果、又在哪里翻车。 <a href=\"#m9\">进入第二篇（M9）：亲手把这套模型在实验室 RTX 3090 上跑起来！ →</a></div>"
      }
    ],
    "example": "",
    "takeaway": "92.62 分领先最强对照 1.95 分且兼顾 109 语种与独有图表能力，但读实验必须守住四条边界：Overall 不含顺序、纯表结构略逊 MinerU2.5、Table S2 不能单独归因排序网络、A100 批处理吞吐不能直接类比本地单页推理。",
    "talk": "按精度、布局对照、效率三个问题读表。说明 92.62 的来源，指出可以独立归因的范围。",
    "bridge": "第一篇“读懂论文”全部打通！从下一节 M9 开始进入第二篇“亲手验证论文”：带你看懂实验室 RTX 3090 的真实环境搭建、完整数据流、8 页实测对照和亲手抓到的错误。",
    "facts": "CVPR 2026 正文 §4, Tables 2–7；补充材料 §III, Tables S2–S4：消融、多语言与消费级 GPU 实测",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "OmniDocBench v1.5 的 Overall 是否包含 Reading Order Edit？",
        "opts": [
          "包含",
          "不包含，阅读顺序单独报告",
          "只包含阅读顺序"
        ],
        "a": 1,
        "why": "Overall 汇总文字、公式和表格三项。阅读顺序另报 Reading Order Edit。",
        "wrongReasons": [
          "Overall 的计算公式只有文字、公式和表格三项，没有阅读顺序。",
          "",
          "阅读顺序被单独报告，Overall 中没有这一项。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      },
      {
        "q": "92.62 最准确的解释是什么？",
        "opts": [
          "92.62% 页面完全正确",
          "三项核心指标组合得到的综合分",
          "阅读顺序准确率"
        ],
        "a": 1,
        "why": "92.62 来自三个分项的综合计算。要回答有多少页全部解析正确，需要另按完整页面统计。",
        "wrongReasons": [
          "综合分并非完全正确页面的比例。",
          "",
          "阅读顺序用独立 Edit 指标报告。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "Table S2 中 89.96 到 92.62 的变化能证明什么？",
        "opts": [
          "Pointer Network 单独贡献 2.66 分",
          "固定识别模型时，VRFM 整体布局方案优于 PP-DocLayout 对照",
          "视觉 Token 越少，准确率越高"
        ],
        "a": 1,
        "why": "这组实验保留识别模型，换了整套布局方案。2.66 分反映这次替换的差异，不能归给排序网络单项。",
        "wrongReasons": [
          "更换的是布局方案，不能分离出排序网络的单独收益。",
          "",
          "这里 Token 从 2347 增至 2561，分数也提高。"
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      },
      {
        "q": "论文 1.6192 pages/s 能否作为 3090 的速度预期？",
        "opts": [
          "可以，硬件都是 NVIDIA",
          "不可以，论文使用 A100、vLLM 0.10.2 和特定批量处理设置",
          "可以，模型参数量只有 0.9B"
        ],
        "a": 1,
        "why": "吞吐受显卡、后端和输入设置等条件影响。论文用 A100 和 vLLM 0.10.2，本机的 3090 要另测。",
        "wrongReasons": [
          "同一厂商的显卡仍有性能、内存和架构差别。",
          "",
          "参数量相同也不保证不同硬件和后端的吞吐相同。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      }
    ],
    "practice": "用 90 秒回答三个追问：① S/M/L 是三个不同模型吗？② Table S2 能证明 Pointer Network 贡献了 2.66 分吗？③ 论文说 1.62 页/秒，为什么你本地跑一页要十几秒？",
    "slidesData": [
      {
        "n": 9,
        "img": "assets/slides/p09.jpg"
      },
      {
        "n": 10,
        "img": "assets/slides/p10.jpg"
      },
      {
        "n": 11,
        "img": "assets/slides/p11.jpg"
      },
      {
        "n": 12,
        "img": "assets/slides/p12.jpg"
      }
    ],
    "part": "第一篇 · 论文核心精读",
    "shortTitle": "实验设计、指标与论文结果",
    "pptIs": "P17–P21",
    "pptMl": "P09–P12",
    "slidesIs": [
      {
        "n": 17,
        "img": "assets/slides-is/p17.jpg"
      },
      {
        "n": 18,
        "img": "assets/slides-is/p18.jpg"
      },
      {
        "n": 19,
        "img": "assets/slides-is/p19.jpg"
      },
      {
        "n": 20,
        "img": "assets/slides-is/p20.jpg"
      },
      {
        "n": 21,
        "img": "assets/slides-is/p21.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 9,
        "img": "assets/slides/p09.jpg"
      },
      {
        "n": 10,
        "img": "assets/slides/p10.jpg"
      },
      {
        "n": 11,
        "img": "assets/slides/p11.jpg"
      },
      {
        "n": 12,
        "img": "assets/slides/p12.jpg"
      }
    ],
    "refs": [
      "CVPR 2026 正文 §4, Tables 2–7",
      "补充材料 §III, Tables S2–S4：消融、多语言与消费级 GPU 实测"
    ],
    "rehearsalRubric": [
      "能准确说出 Overall 公式并强调 Reading Order 单独报告、不进总分。",
      "能说明 S/M/L 共用同一套 0.9B 权重，差别只在像素预算。",
      "能补充 109 语种与独有图表解析，并坦诚纯表格结构略逊 MinerU2.5。",
      "能解释 Table S2 不能单独证明 Pointer Network 贡献多少分。",
      "能列出至少 3 条原因，解释为何 A100 vLLM 批处理吞吐不能直接比 RTX 3090 原生单页耗时。"
    ]
  },
  {
    "id": "m9",
    "num": "11",
    "title": "从零把论文模型跑起来：环境搭建、真实踩坑与原版验真",
    "ppt": "新版 P22（旧版 P13）",
    "duration": "约 15 分钟",
    "slides": [
      22
    ],
    "lead": "看懂论文只是第一步，真正把模型在实验室 RTX 3090 上装起来、解决报错、亲眼看着它吐出结构化结果，这套能力以后复现任何计算机视觉论文都用得上。",
    "goal": "能用大白话讲清 Conda 隔离环境、驱动/框架/权重各自管什么、如何确认跑的是论文原版 v1 且真用了 GPU，并复盘本次遇到的三个真实环境坑。",
    "sections": [
      {
        "title": "一、为什么要自己动手跑？这次实验打算验证到哪一步？",
        "body": "<p>在课堂汇报里，最容易显得虚的是“全程只念论文表格”。自己把模型跑通至少有三层真实价值：① 验证论文原版流水线在消费级单卡上到底能不能跑、吃多少显存、一页要等多久；② 亲眼看到原始 JSON 和 Markdown 输出长什么样，而不是只看论文挑出来的漂亮样例；③ 亲手抓出模型在真实页面上的失败边界，上台回答老师追问才硬气。</p><p>同时我们必须<b>先划清实验边界</b>：本次在单张 RTX 3090 上，使用官方发布的原版 v1 权重，对 <b>8 页覆盖 5 类典型版面的公开文档</b>（全部来自公开论文页面，不含任何内部业务数据）运行完整推理，并增加普通文字识别模型 <b>PP-OCRv5</b> 作同页对照。这属于<b>原版模型小样本推理验证</b>，<b>不是</b>重新训练模型，也<b>没有</b>人工标注真值（GT），因此不宣称复现论文的 92.62 精度分。</p>"
      },
      {
        "title": "二、零基础看懂这套软件栈：每个零件负责什么？",
        "body": "<details class=\"optional-detail\"><summary>查看本地软件栈</summary><p>很多同学一配深度学习环境就头大，其实把每一层的分工想成“盖房子”，就一点不神秘了：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>层级</th><th>本次实测版本（脱敏记录）</th><th>用大白话讲它在干嘛</th><th>怎么确认它装对了？</th></tr></thead><tbody><tr><td>GPU 显卡与驱动</td><td>RTX 3090（24 GB）· 驱动 550.163.01</td><td>干重活的算力车间；驱动负责让系统认出显卡，支持最高 CUDA 12.4。</td><td>终端敲 <code>nvidia-smi</code> 能看到 RTX 3090 和 24576 MiB 显存。</td></tr><tr><td>独立 Conda 环境</td><td>新建隔离环境 · Python 3.11.16</td><td>给自己单独隔出一间实验室，装删包绝不会把师兄师姐正在跑的旧环境弄坏。</td><td>敲 <code>which python</code> 指向自己的新环境目录，而非系统或他人环境。</td></tr><tr><td>深度学习框架</td><td>PaddlePaddle-GPU 3.2.1（cu118）</td><td>把矩阵乘法和神经网络送进显卡算的底层引擎（CUDA 12.4 驱动向下兼容 cu118）。</td><td>Python 里 <code>paddle.is_compiled_with_cuda()</code> 返回 <code>True</code>。</td></tr><tr><td>流水线与上层 API</td><td>PaddleX 3.3.12 + PaddleOCR 3.3.2</td><td>把“加载布局模型 → 裁图 → 调 0.9B 识别 → 拼 Markdown”串好的管家。</td><td>查 <code>PaddleOCR-VL.yaml</code> 确认默认加载原版两阶段组件。</td></tr><tr><td>模型权重文件</td><td>PP-DocLayoutV2 + PaddleOCR-VL-0.9B</td><td>真正学过海量文档的“大脑参数”，代码只是骨架，权重才是本领。</td><td>核对本地缓存目录里的文件体积与 SHA256 指纹，确认完整无损。</td></tr></tbody></table></div></details>"
      },
      {
        "title": "三、如何证明跑的是论文原版 v1，而不是最新版默认 Pipeline？",
        "body": "<p>这是答辩里极容易被追问的问题：百度官方仓库一直在更新，后续已经推出了 PaddleOCR-VL-1.5（把布局检测换成了多边形实例分割模型 <code>PP-DocLayoutV3</code>）。如果直接装最新版一路默认跑，就会把不同版本的架构混为一谈。</p><p>我们用了三道实证把版本锁死在论文原版 v1：① 锁定 <code>paddleocr==3.3.2</code> 与 <code>paddlex==3.3.12</code>（该发布线默认配置即为原版 v1）；② 实际检查配置 <code>configs/pipelines/PaddleOCR-VL.yaml</code>，确认布局模块为 <code>PP-DocLayoutV2</code>、识别模块为 <code>PaddleOCR-VL-0.9B</code>；③ 记录实际下载并加载的权重文件体积与 SHA256 哈希前 16 位：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>模块角色</th><th>官方模型名</th><th>核心权重文件</th><th>实测体积</th><th>SHA256（前 16 位）</th></tr></thead><tbody><tr><td>粗阶段布局与排序（对应论文 VRFM）</td><td>PP-DocLayoutV2</td><td>inference.pdiparams</td><td>202.34 MB</td><td><code>45404a84c9fdf91d</code></td></tr><tr><td>细阶段视觉语言识别</td><td>PaddleOCR-VL-0.9B</td><td>model.safetensors</td><td>1,828.44 MB</td><td><code>3085f1042e184f68</code></td></tr><tr><td>普通 OCR 基线对照（无版面/表格模块）</td><td>PP-OCRv5_server_det/rec</td><td>官方本地缓存</td><td>—</td><td>官方默认缓存</td></tr></tbody></table></div><div class=\"evidence-note\"><span>原始配置实证</span><b>核验细节（加分发现）：</b>检查已下载的 <code>PaddleOCR-VL/preprocessor_config.json</code> 发现，官方发布权重默认 <code>min_pixels = 147,384</code>、<code>max_pixels = 2,822,400</code>，与 CVPR 论文评测 L 档的 <code>[3,136, 627,200]</code> 并不完全相同。正因为亲手查了配置文件，我们才如实标明这是“原版模型默认推理验证”，而不夸大成“严格对齐论文 L 档评测”。</div>"
      },
      {
        "title": "四、真实踩过的 3 个工程坑（以及通用排查思路）",
        "body": "<details class=\"optional-detail\"><summary>查看三次排障和判断依据</summary><p>实验室复现很少一路顺风。下面这 3 个都是本次真实遇到的报错，记住排查思路，以后换任何论文都用得上：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>真实报错现象</th><th>为什么会这样？</th><th>怎么解决的？</th><th>可迁移的通用习惯</th></tr></thead><tbody><tr><td><b>坑 1：</b>复用已有 Paddle 3.0.0 环境加载 <code>PP-DocLayoutV2</code> 报错 <code>Type of attribute: strides is not right</code></td><td>新发布的 PIR 静态图模型使用了新版算子属性格式，旧版 Paddle 3.0.0 不认识。</td><td><b>绝不改动已有旧环境</b>，新建独立 Python 3.11 Conda 环境，安装 <code>paddlepaddle-gpu==3.2.1</code>。</td><td>遇算子/序列化报错先看框架版本下限；多人共用服务器永远先建隔离环境。</td></tr><tr><td><b>坑 2：</b>下载权重一直卡住不动，终端没报错也没进度</td><td>跳过源检测后程序默认连向 HuggingFace，服务器直连海外节点卡在 TCP 握手（<code>SYN-SENT</code>）。</td><td>显式指定环境变量 <code>PADDLE_PDX_MODEL_SOURCE=BOS</code>，切回国内百度对象存储官方源高速拉取。</td><td>下载卡死时用网络状态检查确认连向哪个地址，优先切官方国内镜像源。</td></tr><tr><td><b>坑 3：</b>权重加载成功，首帧推理报错 <code>only 0-dimensional arrays can be converted to Python scalars</code></td><td>环境里装了较新的 <code>numpy 2.4.6</code>，移除了对 1 维单元素数组的隐式标量转换，与 PaddleX 3.3.12 冲突。</td><td>在隔离环境里把 NumPy 降级到兼容版本 <code>numpy==1.26.4</code>，全部 8 页一次跑通。</td><td>看到数组转标量/废弃 API 报错，第一时间查 <code>numpy.__version__</code> 是否误升 2.x。</td></tr></tbody></table></div></details>"
      },
      {
        "title": "五、核心代码只有 10 行 + 如何确认程序真在用 GPU？",
        "body": "<p>别被庞大的仓库吓到，自己动手跑通一页文档并保存全部产物，核心代码其实只有下面这几行。你可以展开直接复制到实验室服务器上亲手跑一遍：</p><details class=\"optional-detail\"><summary>展开：2 分钟亲手跑通命令与 10 行核心代码（可复制）</summary><div class=\"code-card\"><div class=\"code-head\"><span>终端准备与环境自检命令</span><button type=\"button\" class=\"copy-code-btn\" data-copy-code>复制</button></div><pre class=\"code-body\"><code class=\"bash\"># 1. 激活隔离环境并锁定国内官方源\nconda activate &lt;你的隔离环境名&gt;\nexport PADDLE_PDX_MODEL_SOURCE=BOS\nexport PADDLE_PDX_DISABLE_MODEL_SOURCE_CHECK=True\n\n# 2. 一行命令确认 GPU 与环境可用\npython -c \"import paddle, paddleocr, numpy; print(paddle.__version__, paddle.is_compiled_with_cuda(), paddleocr.__version__, numpy.__version__)\"</code></pre></div><div class=\"code-card\"><div class=\"code-head\"><span>最小可运行推理代码（10 行核心）</span><button type=\"button\" class=\"copy-code-btn\" data-copy-code>复制</button></div><pre class=\"code-body\"><code class=\"python\">from paddleocr import PaddleOCRVL\n\n# 实例化原版 v1 流水线（关闭无需的旋转分类与曲面去畸变，聚焦核心两阶段）\npipeline = PaddleOCRVL(\n    use_doc_orientation_classify=False,\n    use_doc_unwarping=False,\n    use_layout_detection=True,   # 开启粗阶段 PP-DocLayoutV2\n    use_chart_recognition=False, # 保持默认配置（M12 会专门分析这项影响）\n    device=\"gpu:0\",\n)\n\n# 对一页文档执行完整解析并保存可视化图、JSON 与 Markdown\nres = list(pipeline.predict(\"samples/08_real_mixed_page.png\"))[0]\nres.save_to_img(\"out\")       # 布局检测框图 + 阅读顺序连线图\nres.save_to_json(\"out\")      # 每块的 bbox、类别、顺序与内容\nres.save_to_markdown(\"out\")  # 可直接阅读或导入知识库的 Markdown</code></pre></div></details><p><b>怎么确认它真在用 RTX 3090，而不是偷偷回退到 CPU？</b>看三处实证就够了：① 启动日志打印 <code>cuda: True</code> 与 <code>gpu_cnt: 1</code>；② 推理期间另开终端跑 <code>nvidia-smi</code>，会看到 GPU 显存占用从空闲约 700 MiB 跃升到 <b>5,528–5,764 MiB</b>（纯 CPU 推理显存不会涨）；③ 单页耗时约 9–26 秒（如果 0.9B VLM 掉到 CPU 跑，一页往往需要几分钟以上）。</p>"
      },
      {
        "title": "六、顺手算一笔时间账：为什么这次选 8 页而不是盲目跑 1,355 页？",
        "body": "<p>我们用本地实测的原生均值 <b>16.1 秒/页</b> 填进下面估算器就会发现：在原生单页（<code>batch_size=1</code>、未搭 vLLM 服务）模式下，跑完 OmniDocBench v1.5 全量 1,355 页纯推理就要 <b>6 个多小时</b>，且还需另配官方评测环境与 XeLaTeX 算公式 CDM。因此针对课程汇报，优先用 8 页覆盖 5 类典型版面的公开文档跑通整套流程、留全证据并做普通 OCR 对照，是最务实的科研策略。</p><div data-widget=\"reproduction\" data-default-sec=\"16.1\"></div>"
      }
    ],
    "example": "",
    "takeaway": "复现论文最值钱的不是最后那一行跑通命令，而是隔离环境、锁定原版架构与权重哈希、定位框架/网络/NumPy 冲突，以及用显存和日志证明 GPU 真在干活的整套工程习惯。",
    "talk": "讲清 3090、环境版本、原版组件与 8 页样本范围。把排障留作追问材料。",
    "bridge": "环境彻底跑通了，权重也稳稳装进了 RTX 3090。下一节 M10，我们拿一张真实混排论文页，亲手点击模型框出来的每一个区域，追踪数据是怎么一步步变成 JSON 和 HTML 表格的。",
    "facts": "实测原始运行日志 eval_run.log 与 eval_summary.json（2026-12-14）；PaddleOCR 3.3.2 官方配置文件 PaddleOCR-VL.yaml 与权重 preprocessor_config.json",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
      {
        "q": "只跑了预先抽样的 180 页，最准确的实验名称是什么？",
        "opts": [
          "完整复现论文",
          "局部推理复现／子集评测",
          "重新训练 PaddleOCR-VL"
        ],
        "a": 1,
        "why": "180 页或 8 页都属于小样本/子集推理验证，汇报时必须交代抽样范围，不能说成全量复现或训练复现。",
        "wrongReasons": [
          "没有覆盖完整测试集与训练过程。",
          "",
          "此过程使用现有权重，没有训练模型。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "若 VRFM 漏掉一块表格，后续 VLM 能否仅凭上下文自动补回？",
        "opts": [
          "一定能",
          "不能保证，VLM 没有收到被漏掉的表格图像",
          "只要语言模型更大就能"
        ],
        "a": 1,
        "why": "识别器只能利用拿到的裁图。如果布局阶段漏掉整张表，系统需要先找回该区域，才有图像可供识别。",
        "wrongReasons": [
          "未输入的表格图像没有被观察，无法保证恢复。",
          "",
          "更大的语言模型也不能保证补回没有收到的真实数据。"
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      }
    ],
    "practice": "不看提示，用 60 秒回答：“你怎么确认自己跑的是论文原版模型而不是新版？配环境时踩了哪几个坑？怎么确认程序真用了 GPU？”",
    "slidesData": [
      {
        "n": 13,
        "img": "assets/slides/p13.jpg"
      },
      {
        "n": 14,
        "img": "assets/slides/p14.jpg"
      }
    ],
    "part": "第二篇 · 真机复现与工程",
    "shortTitle": "环境配置与原版复现",
    "pptIs": "P22",
    "pptMl": "P13",
    "slidesIs": [
      {
        "n": 22,
        "img": "assets/slides-is/p22.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 13,
        "img": "assets/slides/p13.jpg"
      }
    ],
    "refs": [
      "实测原始运行日志 eval_run.log 与 eval_summary.json（2026-12-14）",
      "PaddleOCR 3.3.2 官方配置文件 PaddleOCR-VL.yaml 与权重 preprocessor_config.json"
    ],
    "rehearsalRubric": [
      "能说清为什么在多人服务器上要建独立 Conda 环境而不改旧环境。",
      "能说出通过锁定版本、检查 YAML 与核对权重哈希确认运行的是原版 v1。",
      "能流畅复述 Paddle 3.0 算子错、BOS 源切换、NumPy 2.4 降级中的至少两处真实排查。",
      "能说明如何用显存跳升（~5.6 GB）和日志确认程序真正跑在 RTX 3090 上。",
      "能诚实区分“8 页官方权重推理验证”与“完整训练复现 / 全量基准评测”。"
    ]
  },
  {
    "id": "m10",
    "num": "12",
    "part": "第二篇 · 真机复现与工程",
    "shortTitle": "追踪真实 Pipeline 运行",
    "duration": "约 16 分钟",
    "ppt": "新版 P15、P24（旧版 P13）",
    "pptIs": "P15、P24",
    "pptMl": "P13",
    "slides": [
      15,
      24
    ],
    "slidesIs": [
      {
        "n": 15,
        "img": "assets/slides-is/p15.jpg"
      },
      {
        "n": 24,
        "img": "assets/slides-is/p24.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 13,
        "img": "assets/slides/p13.jpg"
      }
    ],
    "title": "追踪样本 08：框、合并表头与公式错例",
    "lead": "回到贯穿案例，用真实布局图、坐标和最终内容核对前面学过的每一步。",
    "goal": "能沿着一张真实文档说出从原图到 JSON/Markdown 的每一步数据形态，能自己读懂预测 JSON 字段，并理解为什么跨栏合并会让 JSON 中某些块内容变空。",
    "sections": [
      {
        "title": "在同一页切换看框、排序与内容",
        "body": "<p>先点 #03 表格看合并格，再点 #15 公式找错读的下标。切到阅读顺序图查看模型公开的可视化结果。需要理解空文本块时，换到样本 01 比较 #09 和 #10。</p><div data-widget=\"real-pipeline\"></div><p>区域裁片由原图按输出框加边距重建。真实模型输入还经过尺寸调整等预处理。</p>"
      },
      {
        "title": "对着实验记录读 JSON",
        "body": "<p>以后自己跑任何文档解析模型，不能只看漂亮的可视化图，一定要会直接打开它保存的 <code>*_res.json</code>。下面是我们真实产物里最关键的两个列表——注意看清它们<b>到底存了什么、又缺了什么</b>：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>JSON 顶层字段</th><th>存的是哪一阶段结果？</th><th>里面有哪些关键键？</th><th>最容易忽略的真相</th></tr></thead><tbody><tr><td><code>layout_det_res.boxes</code></td><td><b>第一阶段（PP-DocLayoutV2）</b>原始检测输出</td><td><code>cls_id</code>、<code>label</code>、<code>score</code>（检测置信度）、<code>coordinate</code></td><td><b>只有这里有检测置信度 <code>score</code>！</b>过滤阈值按类别配置（本次 PaddleX 中部分类别为 0.4、部分为 0.5），排查时须先读类别再查该类阈值。</td></tr><tr><td><code>parsing_res_list</code></td><td><b>两阶段合并后</b>的最终块列表（含后处理与组装信息）</td><td><code>block_id</code>、<code>block_order</code>、<code>block_label</code>、<code>block_bbox</code>、<code>block_content</code>、<code>group_id</code></td><td><b>当前默认 JSON 不提供 VLM 识别置信度！</b>不能直接指望默认 JSON 告诉你模型对某个字有几成把握。</td></tr><tr><td><code>model_settings</code></td><td>本次运行开关记录</td><td><code>use_layout_detection</code>、<code>use_chart_recognition</code> 等</td><td>复查问题时第一眼查这里（比如确认图表是不是因为开关为 False 才没识别）。</td></tr></tbody></table></div><div class=\"evidence-note\"><span>按类别阈值排查规则</span><b>检测阈值按类别配置（不是全类别统一 0.5）：</b>在本次使用版本的 PaddleX 配置中，PP-DocLayoutV2 的过滤阈值按类别单独设置，部分类别为 0.4，部分类别为 0.5（因此样本 04/05 保留了 score 为 0.407–0.413 的行内公式框）。教学示例或工程排查的正确步骤是：<b>先读取框的类别 <code>label</code> → 再获取该类别实际使用的阈值 → 最后比较 <code>score</code></b>，切勿把某一个示例阈值当成所有类别的统一生产规则。</div><div class=\"evidence-note\"><span>识别置信度边界说明</span><b>VLM 识别置信度与 Token Logprobs 的清晰边界：</b>当前默认 JSON 不提供 VLM 识别置信度，<b>本次实验也没有实现 Token Logprobs 置信度输出</b>。部分底层生成后端可以支持采集 Token Logprobs，但接入前必须核实实际接口是否提供该能力；同时，Token Logprobs 只是生成对数概率，<b>不等于经过校准的识别正确概率</b>，质量复核仍须结合业务字段规则、结构一致性校验和人工抽检。</div><div data-widget=\"output-fields\"></div><p><a href=\"https://github.com/PaddlePaddle/PaddleX/blob/v3.3.12/paddlex/inference/pipelines/paddleocr_vl/result.py\">查看 PaddleX 3.3.12 导出实现</a>。<code>block_id</code> 是最终列表 0 起的索引，网页 <code>#03</code> 是从 1 起的显示编号。<code>block_order</code> 仅给选定类别顺次编号，表格等为 <code>null</code>。</p>"
      },
      {
        "title": "跨栏段落合并后，为什么 #10 是空的？",
        "body": "<p>我们在初审全部 8 页原始 JSON 时，曾经吓了一跳：样本 01 的 <code>#10</code>、样本 04 的 <code>#14</code>、样本 05 的 <code>#09</code>，都是标着 <code>text</code> 的正文块，但它们的 <code>block_content</code> 全是空字符串 <code>\"\"</code>！难道是 0.9B 模型随机漏读了？</p><p>顺着坐标一查才恍然大悟：这三个空块<b>全都在右栏最顶部（<code>x ≈ 870</code>）</b>，而且它们的前一块（左栏最底部的正文块）恰好是一句没写完的跨栏长段！翻看 <code>PaddleOCR-VL.yaml</code> 里的配置项 <code>merge_layout_blocks: True</code>，真相大白：<b>后处理程序自动把跨栏续段拼进了左栏末尾的 <code>#09</code> 块里（长度 698 字符，完整收尾于“...major research focus.”），同时把被吸收掉的 <code>#10</code> 内容清空，避免在最终 Markdown 里重复输出同一段话！</b></p><div class=\"evidence-note\"><span>真实排错复盘</span>这个核查过程非常有科研含金量：<b>永远不要只凭 JSON 里某个字段为空就匆忙下“模型漏识”的结论</b>，必须对照相邻块内容和最终 Markdown 交叉核验。</div>"
      }
    ],
    "takeaway": "把抽象架构落回真实 JSON 和可视化图后，每一步接口一目了然：layout_det_res 管检测框与检测置信度，parsing_res_list 管排好序的结构化内容，merge_layout_blocks 负责跨栏续段自动衔接。",
    "talk": "用样本 08 第 3 块说明框、最终编号与 HTML 内容。导出 block_order 可为空，检测分数与识别质量要分别读。",
    "practice": "在上面的查看器里选样本 08 的 #03 表格和样本 01 的 #09/#10，合上说明后口述：从原图到最终 Markdown，这个表格一共经历了哪几步？为什么 #10 在 JSON 里是空的？",
    "refs": [
      "RTX 3090 真实落盘 JSON：08_real_mixed_page_res.json / 05_complex_table_main_res.json / 01_dual_column_intro_res.json",
      "官方配置项 merge_layout_blocks: True"
    ],
    "rehearsalRubric": [
      "能对着真实页面说出输入原图 → PP-DocLayoutV2 框+顺序 → 按框裁图 → 0.9B VLM 识别 → 拼装的完整数据变化。",
      "能区分 layout_det_res.boxes（有检测 score）与 parsing_res_list（无 VLM 识别置信度）。",
      "能读懂 HTML 表格里的 rowspan 和 colspan 分别代表跨行和跨列合并。",
      "能解释样本 01 中 #10 内容为空是跨栏段落自动合并，而非 VLM 漏读。",
      "能诚实说明局部裁图是由真实 bbox 确定性重建，不伪造未保存的中间特征。"
    ],
    "bridge": "看完单页从头到尾的运行细节，下一节 M11 我们把视野拉到全部 8 页实验：用真实散点图拆解耗时规律，再拿普通 PP-OCRv5 做同页硬碰硬对照！",
    "quiz": [
      {
        "q": "在本次 RTX 3090 实测产出的真实 JSON 文件中，关于置信度（score）字段的准确说法是？",
        "opts": [
          "layout_det_res.boxes 和 parsing_res_list 都有逐字识别置信度",
          "layout_det_res.boxes 记录了第一阶段检测框的置信度 score，但 parsing_res_list 默认没有 VLM 识别置信度",
          "整个 JSON 文件里完全没有任何置信度分数"
        ],
        "a": 1,
        "why": "经真实 JSON 核验，检测框在 layout_det_res.boxes 中自带 score，并按本次 PaddleX 中各自分类的阈值过滤（部分类别为 0.4、部分类别为 0.5，因此样本 04/05 保留了 0.407–0.413 的框）；而 VLM 识别结果列表 parsing_res_list 默认不提供识别置信度。",
        "wrongReasons": [
          "VLM 识别阶段默认不输出逐块或逐字置信度，不能把检测框 score 当成识别置信度。",
          "",
          "第一阶段 PP-DocLayoutV2 的 layout_det_res.boxes 确实保存了每个框的 score。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      },
      {
        "q": "检查样本 01 的真实 JSON 时发现右栏顶部 #10 文本块的 block_content 为空字符串，核验后的真实原因是？",
        "opts": [
          "0.9B 视觉语言模型随机漏读了整个右栏首段",
          "因为开启了 merge_layout_blocks=True，跨栏续段被自动合并进左栏末段 #09，#10 被清空防重复",
          "因为默认关闭了图表识别开关"
        ],
        "a": 1,
        "why": "核对 #09 全文与最终 Markdown 后发现，右栏顶部文字已完整接在 #09 末尾，说明是跨栏合并后处理所致，并非漏识。",
        "wrongReasons": [
          "未对照相邻块与 Markdown 就判定漏识会得出错误结论。",
          "",
          "#10 是正文 text 块，与图表识别开关无关。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      }
    ],
    "example": "",
    "facts": "RTX 3090 真实落盘 JSON：08_real_mixed_page_res.json / 05_complex_table_main_res.json / 01_dual_column_intro_res.json；官方配置项 merge_layout_blocks: True",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  },
  {
    "id": "m11",
    "num": "13",
    "part": "第二篇 · 真机复现与工程",
    "shortTitle": "8 页实测、性能与 OCR 对照",
    "duration": "约 16 分钟",
    "ppt": "新版 P23（旧版 P13）",
    "pptIs": "P23",
    "pptMl": "P13",
    "slides": [
      23
    ],
    "slidesIs": [
      {
        "n": 23,
        "img": "assets/slides-is/p23.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 13,
        "img": "assets/slides/p13.jpg"
      }
    ],
    "title": "全部 8 页实测数据：耗时受谁决定？普通 OCR 为什么快 20 倍却没干同一件事？",
    "lead": "读完全部 8 页计时记录，再用样本 05、07 看不同页面为什么需要分别核对。真实同页对照保留两种工具的输出。",
    "goal": "能区分初始化、预热、单页耗时与峰值显存，用 8 页散点图讲清耗时是多因素共同作用的结果，并说透普通 OCR 与文档解析的任务边界。",
    "sections": [
      {
        "title": "一、全部 8 页实测交互浏览器（补齐 PPT 未展全的 2 页）",
        "body": "<p>点击下方任意样本编号，切换查看该页的<b>真实原图、PP-DocLayoutV2 检测框图、阅读顺序连线图、真实类别统计与 Markdown 节选</b>。全部数字均直接取自 RTX 3090 原始运行产物 <code>eval_summary.json</code>。</p><div data-widget=\"exp-gallery\"></div>"
      },
      {
        "title": "八页耗时能说明什么",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>指标</th><th>实测</th><th>口径</th></tr></thead><tbody><tr><td>初始化</td><td>1.725 s</td><td>权重已在本地缓存</td></tr><tr><td>首帧预热</td><td>13.617 s</td><td>单独记录，稳态均值另算</td></tr><tr><td>单页端到端</td><td>8.604–26.498 s，均值 16.129 s</td><td>RTX 3090，原生 Paddle，本地 batch=1</td></tr><tr><td>显存采样峰值</td><td>5764 MiB，约 5.63 GiB</td><td>每 0.1 秒采样；采样值可能错过瞬时峰值</td></tr></tbody></table></div><div data-widget=\"latency-scatter\"></div><p>样本 07 输出 5,710 字符、27 个非空后处理块，耗时 23.477 秒。样本 04 输出 6,550 字符、20 块，耗时 16.386 秒。字符量单独解释不了这个反例。非空块来自最终产物，不能当作 VLM 调用计数。</p><details class=\"optional-detail\"><summary>看这 8 页的相关性与敏感性</summary><p>字符量与页耗时 Pearson r=0.828，非空块数与页耗时 r=0.400。暂去掉最长的样本 05，两者分别变成 0.699 和 0.848。八页样本很容易受单页影响。逐阶段计时、实际输入/生成 Token 和调度记录能帮助区分开销。</p></details><details class=\"optional-detail\"><summary>可能追问 · 怎样验证区域数的影响？</summary><p>固定硬件、后端、区域尺寸与生成设置，改变送入识别器的区域数，同时记录实际调用、视觉前向和解码时间。另做固定区域数的长度对照。</p></details>"
      },
      {
        "title": "三、同页硬碰硬：PP-OCRv5（1.27 秒） vs PaddleOCR-VL（26.50 秒）",
        "body": "<p>如果只看耗时，普通文字识别模型 <code>PP-OCRv5</code> 处理同一张 Table 2 页面只用了 <b>1.27 秒</b>，比 PaddleOCR-VL（26.50 秒）快了 <b>20.8 倍</b>！那是不是说明 PP-OCRv5 碾压了 PaddleOCR-VL？</p><p><b>绝对不是！两者根本没在干同一件事。</b>PP-OCRv5 只负责找文本行并把每一行认成孤立字符串，压根没有版面分类、双栏阅读顺序和表格结构重建模块。切换下方两个真实对照样本，亲眼看看普通 OCR 吐出的 298 行碎文本，对比 PaddleOCR-VL 还原出的带 <code>rowspan</code> 合并单元格的真 HTML 表格：</p><div data-widget=\"ocr-compare\"></div><p><b>看懂 <code>rowspan</code> 的威力：</b>在 Table 2 第一列里，“Pipeline Tools”覆盖了下面 3 行方法。普通 OCR 只认出一个孤零零的“Pipeline Tools”行，后面的 Marker / MinerU2 / PP-StructureV3 跟它彻底断联；而 PaddleOCR-VL 输出的 HTML 里精准写出了 <code>&lt;td rowspan=&quot;3&quot;&gt;Pipeline Tools&lt;/td&gt;</code>，浏览器或程序一读就知道这三行同属 Pipeline Tools。这就是“多花 25 秒换回整页结构”的真正价值！</p>"
      }
    ],
    "takeaway": "八页都完成推理，端到端均值 16.129 秒。样本 07 提醒我们检查区域数与生成长度等因素。同页 OCR 和文档解析交付的结构不同。",
    "talk": "交代八页范围，比较样本 04 和 07，再说样本 05 的两种输出能力和各自耗时。性能根因留待阶段计时。",
    "practice": "假设老师追问：“你实测 PaddleOCR-VL 比 PP-OCRv5 慢了 20 倍，而且样本 07 字不多为什么反而比样本 04 慢？”请用 60 秒答清楚这两点。",
    "refs": [
      "RTX 3090 全部 8 页原始产物 eval_summary.json 与 8 份 *_res.json / *.md",
      "PP-OCRv5 基线实测产物 baseline_ppocrv5/01 & 05"
    ],
    "rehearsalRubric": [
      "能区分模型初始化（1.73s）、首帧预热（13.62s）、热启动均值（16.13s）与峰值显存（5,764 MiB）。",
      "能用样本 07（27 块 23.48s）与样本 05（14,019 字 26.50s）说明耗时由生成长度与分块次数共同决定。",
      "能明确指出 8 页小样本不做“强正相关”的过度统计推断。",
      "能用样本 05 的 298 行散碎文本 vs 25×10 HTML 合并表解释两类模型完成的是不同任务。",
      "能结合 HTML 的 rowspan 说明结构化输出相比纯文本行的实际价值。"
    ],
    "bridge": "看完了全部 8 页成功表现和性能规律，最后一节 M12 我们专门“挑刺”：亲手解剖实测中抓到的真实错误、厘清论文与本地/新版的全部差异，并完成工程迁移思考与 8 题答辩演练。",
    "quiz": [
      {
        "q": "本次 8 页实测中，样本 07（纯文本参考文献，5,710 字）耗时 23.48 秒，比字数更多的样本 04（6,550 字，16.39 秒）还慢，最合理的分析是？",
        "opts": [
          "因为 5,710 字一定比 6,550 字产生更多视觉 Token",
          "样本 07 有更多非空块，区域开销是可检验的解释，现有的页级计时无法确定各因素贡献",
          "说明 RTX 3090 显卡出现了随机算力故障"
        ],
        "a": 1,
        "why": "字符量更少的样本也可能更慢。当前数据只支持观察与假设，需逐块计时和控制变量验证。",
        "wrongReasons": [
          "两页原图尺寸完全相同（1700×2200），字数本身不直接决定视觉 Token。",
          "",
          "同一批次连续热启动下这是可复现的结构性耗时差异，并非随机硬件故障。"
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      },
      {
        "q": "同一张 Table 2 页面上，PP-OCRv5 用时 1.27 秒，PaddleOCR-VL 用时 26.50 秒，据此最恰当的结论是？",
        "opts": [
          "PP-OCRv5 综合性能领先 PaddleOCR-VL 20 倍以上",
          "两者完成的任务边界不同：前者只输出 298 行纯文本，后者额外完成了布局、排序与合并单元格表格结构重建",
          "说明 PaddleOCR-VL 论文里的 A100 吞吐数据造假"
        ],
        "a": 1,
        "why": "耗时差异首先源于任务目标不同（文本行识别 vs 整页多模态结构化解析），其次才是原生 batch=1 与论文 A100+vLLM 批处理的部署差异。",
        "wrongReasons": [
          "交付结果完全不同，不能脱离任务目标单按耗时判优劣。",
          "",
          "论文 Table 7 是在 A100 + vLLM 0.10.2 + batch 512 条件下测得，与本地单卡原生模式不可直接混比。"
        ],
        "displayOrder": [
          1,
          0,
          2
        ]
      }
    ],
    "example": "",
    "facts": "RTX 3090 全部 8 页原始产物 eval_summary.json 与 8 份 *_res.json / *.md；PP-OCRv5 基线实测产物 baseline_ppocrv5/01 & 05",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  },
  {
    "id": "m12",
    "num": "14",
    "part": "第二篇 · 真机复现与工程",
    "shortTitle": "错误分析、版本与答辩",
    "duration": "约 16 分钟",
    "ppt": "新版 P24–P25（旧版 P14）",
    "pptIs": "P24–P25",
    "pptMl": "P14",
    "slides": [
      24,
      25
    ],
    "slidesIs": [
      {
        "n": 24,
        "img": "assets/slides-is/p24.jpg"
      },
      {
        "n": 25,
        "img": "assets/slides-is/p25.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 14,
        "img": "assets/slides/p14.jpg"
      }
    ],
    "title": "学会解剖真实错误：边界对照、工程迁移与答辩实战",
    "lead": "真正读懂一个系统，不仅要看它跑得多漂亮，更要学会面对真实错例做“观察与推测分离”的逆向排查，并想清楚哪些思想能搬回自己的工业项目和智能信息系统。",
    "goal": "能严谨复盘本次实测抓到的真实错误、讲清论文原版/本地实测/v1.5 三方条件差异、合理评估向工业喷码与档案系统的迁移边界，并独立应对 8 道高频实验答辩追问。",
    "sections": [
      {
        "title": "20 分钟汇报怎么讲",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>时间</th><th>讲到哪</th><th>用什么支撑</th></tr></thead><tbody><tr><td>0–3 分钟</td><td><a href=\"#m1\">文档解析的问题</a></td><td>从样本 08 的合并表头问起，说明认字之外还要还原什么。</td></tr><tr><td>3–10 分钟</td><td><a href=\"#m3\">论文方法</a></td><td>沿 Figure 3 走框、类别、顺序、区域识别和拼装。手算一对排序分数，再展示一个合并格。</td></tr><tr><td>10–14 分钟</td><td><a href=\"#m8\">训练与论文证据</a></td><td>一句话说清布局、识别分别怎么训练。用 92.62、布局对照与效率回答三个不同的问题。</td></tr><tr><td>14–18 分钟</td><td><a href=\"#m10\">实测案例</a></td><td>从第 3 块成功例走到第 15 块错例，再交代 8 页 RTX 3090 的计时条件。</td></tr><tr><td>18–20 分钟</td><td>贡献与局限</td><td>讲清先布局再细读的价值，以及布局漏检、公式细节和真实任务评估的边界。</td></tr></tbody></table></div><details class=\"optional-detail\"><summary>可能追问 · 这篇论文的创新主要在哪里？</summary><p>系统把区域定位排序和区域内容识别拆开，同时为两端分别设计 VRFM 与小型多任务 VLM。论文给出了整套系统的精度和效率结果，也给出了固定识别器时替换整套布局的对照。单个机制的贡献需要对应消融。</p></details>",
        "anchor": "report-plan"
      },
      {
        "title": "一、真实错误溯源浏览器：先看现象，再分清“观察”与“待验证假设”",
        "body": "<p>先比较样本 08 的公式裁图片段与 LaTeX 输出，再走一次反向检查。先查框，再查输入尺寸和笔画，最后用同一裁图做受控识别。复述时要带上已知信息和缺失证据。</p><div data-widget=\"error-inspector\"></div>"
      },
      {
        "title": "二、重点澄清：CVPR 论文原版 vs 本次本地实测 vs 后续 v1.5 版本",
        "body": "<p>周四答辩前，把下面这张三方对照表印在脑子里，无论老师怎么问版本、像素预算、图表或 92.62 分，你都不会说混一句：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>对比维度</th><th>CVPR 2026 论文原版（v1 评测）</th><th>本次 RTX 3090 本地实测</th><th>后续 PaddleOCR-VL-1.5</th></tr></thead><tbody><tr><td>布局检测与排序</td><td>论文称 VRFM（RT-DETR 矩形框 + 6 层 Pointer Network）</td><td>官方 v1 组件 <code>PP-DocLayoutV2</code>（与论文 v1 对应）</td><td>升级为 <code>PP-DocLayoutV3</code>（多边形实例分割，抗弯曲拍屏）</td></tr><tr><td>识别 VLM 权重</td><td>PaddleOCR-VL-0.9B（S/M/L 三档同权重）</td><td>官方 BOS 发布版 <code>PaddleOCR-VL-0.9B</code>（SHA256 <code>3085f104...</code>）</td><td>同为 0.9B 架构，强化畸变/印章/跨页能力</td></tr><tr><td>输入像素预算</td><td>L 档单区 <code>[3,136, 627,200]</code></td><td>官方默认 <code>[147,384, 2,822,400]</code>（<b>与论文 L 档不同</b>）</td><td>按新版官方配置自适应</td></tr><tr><td>图表识别开关</td><td>Table 6 单独启用评测（RMS-F1 0.8440）</td><td>保持官方默认 <code>use_chart_recognition=False</code>（仅裁图）</td><td>支持启用图表识别 + 新增印章与 Text Spotting</td></tr><tr><td>运行硬件与后端</td><td>A100 + vLLM 0.10.2 + batch 512（1.6192 p/s）</td><td>RTX 3090 + Paddle 原生 <code>batch=1</code>（均值 16.13 s/页）</td><td>同样需配 vLLM/SGLang 发挥高吞吐</td></tr><tr><td>实验结论边界</td><td>1,355 页带 GT 正式评测，Overall <b>92.62</b></td><td><b>8 页无人工 GT 推理验证</b>（跑通≠高准确率，不自算精度）</td><td>OmniDocBench v1.5 提升至 94.5%</td></tr></tbody></table></div><details class=\"optional-detail\"><summary>可展开进阶：为什么官方后来要从 v1 升级到 v1.5？</summary><p>正因为原版 v1（PP-DocLayoutV2）输出的是水平矩形框，遇到手机斜拍、书页装订弯曲、倾斜红章或跨页断开的表格时，矩形框容易夹进多余背景或把弯曲行切坏。后续 v1.5 换上多边形实例分割的 PP-DocLayoutV3，并新增跨页表格/段落衔接，本质上就是在修补我们刚刚讨论的“上游裁剪决定下游上限”这条架构短板。</p></details>"
      },
      {
        "title": "三、逆向排错思维 + 向工业喷码与智能信息系统的真实迁移",
        "body": "<p>遇到整页结果出错时，怎么快速定位是哪一环的锅？用下面的排错开关走一遍逆向检查链路：先查 JSON 布局框 → 再查按框裁出的图 → 再查 VLM 单块输出 → 最后查顺序与拼装。</p><div data-widget=\"failures\"></div><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>应用场景</th><th>哪些思路可以直接迁移？</th><th>哪些不能直接照搬？还必须补什么系统功能？</th></tr></thead><tbody><tr><td><b>我的工业喷码检测与识别</b></td><td>① <b>粗到细算力聚焦</b>：先用轻量检测器精准框出喷码小条带，滤除大片金属/包装反光背景；② <b>保持原生宽高比细读</b>：细长喷码条不硬压成正方形；③ <b>难例定向合成</b>：评估找薄弱字形/断墨子类后定向补数据。</td><td><b>不能直接照搬 0.9B 自回归 VLM 跑高速产线在线检测！</b>实测原生单页要十秒级，而产线往往要求毫秒级节拍。更合理的路线是“轻量在线检测识别 + 离线或低置信难例复核环节按需评估紧凑 VLM”。（注：尚未开展工业数据实测，仅作工程方案探讨。）</td></tr><tr><td><b>法律卷宗 / 历史档案数字化（智能信息系统）</b></td><td>① 结构化 Markdown/JSON 直接服务 RAG 章节切块与精准表内检索；② 用 JSON 中的 <code>block_bbox</code> 做到“问答结果一键高亮回原扫描件位置”。</td><td>光靠单页解析远远不够，必须补齐：① 装订弯曲纠偏与印章/手写批注处理（如升级多边形布局）；② <b>跨页表格与跨页条款自动合并</b>；③ <b>质量复核流程</b>：当前默认 JSON 只有检测框 <code>score</code>、不提供 VLM 识别置信度（本次实验未实现 Token Logprobs 输出）；若评估通过底层生成后端采集 Token Logprobs，须先核实实际接口能力，且它不等于经过校准的识别正确概率，复核仍须结合业务字段规则、结构一致性校验与人工抽检。</td></tr></tbody></table></div>"
      },
      {
        "title": "四、答辩实战训练：8 道高频实验与架构追问（先自己答，再看参考）",
        "body": "<p>选一道问题，先写下观察及证据，再给出一项能检验原因的操作。最后展开参考答案。</p><div data-widget=\"defense-trainer\"></div>"
      }
    ],
    "takeaway": "把论文原版、本地实测与 v1.5 版本边界厘清，学会对真实错例做“观察与假设分离”的逆向排查，再把粗到细思路理性迁移到工业喷码与真实智能信息系统，这篇论文才算真正学成自己的能力。",
    "talk": "用下标识别错例交代观察和验证办法，再回到喷码与档案入库如何选工具。",
    "practice": "合上网页，用 90 秒完成一次完整收尾复述：讲清你的 3090 实测范围与边界、一个真实成功案例、一个真实错例及待查根因，以及对工业喷码或档案系统的两条启发。",
    "refs": [
      "本次 RTX 3090 实测样本 01/04/05/08 原始 JSON 与局部裁图",
      "CVPR 2026 正文 Fig. 3 与 PaddleOCR-VL-1.5 公开演进说明"
    ],
    "rehearsalRubric": [
      "能举出至少 1 个亲手抓到的真实错例（如 x_{l+1}→x_{l+l} 或 LaTeX 漏字）且不武断下单一根因结论。",
      "能清晰区分 CVPR 论文原版、本次本地实测（含像素预算/默认关闭图表/原生 batch=1）与 v1.5。",
      "能说清为什么 8 页跑通不等于高准确率、无 GT 不能算 92.62。",
      "能理性分析工业喷码项目“哪些思想能迁移、为什么不能照搬 0.9B 跑产线在线”。",
      "能说出法律卷宗/档案系统除单页解析外，还需补跨页合并、弯曲去畸变与识别置信度复核。"
    ],
    "bridge": "12 个学习模块全部学完！马上完成下方「最终挑战」（陌生跨栏文档 + 完整实验复述），然后打开顶栏「脱稿演练」把新版 16 页 PPT 顺一遍，周四就能胸有成竹上台！",
    "quiz": [
      {
        "q": "在样本 08 的实测中，独立公式里的 x_{l+1} 被识别成了 x_{l+l}。在没有额外中间特征消融的情况下，最严谨的科研表述是？",
        "opts": [
          "这 100% 证明是 NaViT 视觉编码器分辨率不够造成的",
          "观察到极小斜体数字 1 与字母 l 发生细粒度混淆，但根因究竟偏向裁剪边距、缩放分辨率还是解码语言先验，需进一步检验中间裁图与不同像素预算对照",
          "说明整个 0.9B 模型的公式识别能力不可用"
        ],
        "a": 1,
        "why": "严格区分“确凿的错误观察”与“待验证的根因推测”是做模型错误分析的基本功；同条公式右侧的 r_{l+1} 识别正常，更需要受控验证而非拍脑袋归因。",
        "wrongReasons": [
          "未做不同分辨率对比或裁剪检查前，不能武断归因于单一子模块。",
          "",
          "同页其余复杂矩阵结构大多还原正确，单字符下标误识不代表整体不可用。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "如果要把 PaddleOCR-VL 的思路用到高速工业喷码在线检测系统，以下哪种判断最务实？",
        "opts": [
          "直接把 0.9B 自回归 VLM 部署到毫秒级高速产线上逐帧识别",
          "借鉴其“粗定位聚焦有效区 + 保持原比例细读 + 薄弱难例定向合成”的思想，在线高速检测仍用轻量专用识别器，离线或难例复核再评估引入紧凑 VLM",
          "工业喷码和文档解析毫无关系，完全没有可迁移之处"
        ],
        "a": 1,
        "why": "本次实测已直观显示 0.9B 原生单页推理需秒级耗时，不适配毫秒级高速在线产线，但粗到细聚焦与难例合成思想高度相通。",
        "wrongReasons": [
          "忽略了自回归 VLM 的解码延迟与高速产线毫秒节拍的硬约束。",
          "",
          "两者同样面临“大背景小有效区”与“细小易混字符识别”的共性问题。"
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      }
    ],
    "challenge": [
      {
        "prompt": "在纸上圈出标题、正文、公式、表格、图表和图注。表格占了多宽？",
        "answer": "表格横跨两栏，把页面分成上、下两部分。标题在页顶，公式在左上正文后，图表和图注在右下相邻但应分别标注。可点上方按钮对照参考框。",
        "review": [
          "m4",
          "复习区域检测"
        ]
      },
      {
        "prompt": "以跨栏表格为例，写出检测、排序和区域识别各应交出什么（对照你在 M10 看到的真实 JSON 字段）。",
        "answer": "检测（layout_det_res）交出包含完整表格的 bbox、table 标签与检测置信度 score；整页结果列表保留表格位置，样本 08 的表格 block_order 为 null，内部排序矩阵未导出；区域识别接收表格裁图与表格指令，经 OTSL→HTML 输出带 colspan/rowspan 的表格结构。",
        "review": [
          "m10",
          "复习真实 Pipeline 数据流"
        ]
      },
      {
        "prompt": "给出一条阅读路径，解释为什么不能按纵坐标横向扫，也不能先读完整个左栏再读右栏。",
        "answer": "右上正文引出 Table 1，左下正文解读表内结果，因此表格应排在两段之间。参考路径：1 标题 → 2 左上正文 → 3 公式 → 4 右上正文 → 5 跨栏表格 → 6 左下正文 → 7 图表 → 8 图注。",
        "review": [
          "m5",
          "复习阅读顺序"
        ]
      },
      {
        "prompt": "最终 Markdown 里整张表格都不见了，结合 M10 的 JSON 结构，你会按什么顺序排查中间产物？",
        "answer": "先查 layout_det_res.boxes 里有没有覆盖表格的框：先读出该框的类别（如 table），再获取本次 PaddleX 配置中该类别实际使用的阈值（阈值按类别配置，部分类别为 0.4、部分为 0.5，并非所有类别统一 0.5），最后比较 score 与该类别阈值；有框则查 parsing_res_list 里该块的 block_label 和 block_content 是否生成；若 JSON 里有但 Markdown 里缺，再查组装或格式过滤逻辑。",
        "review": [
          "m12",
          "复习错误逆向排查"
        ]
      },
      {
        "prompt": "表格数字都对了，却丢了跨列表头（colspan），你怎么分辨是裁剪切坏了、模型没认出还是格式转换丢了？",
        "answer": "先按 block_bbox 回原图核对裁剪边界是否切掉表头；裁图完整则检查 JSON 里 block_content 的 HTML 源码有没有 colspan；如果源码正确却在导出纯文本或纯 Markdown 管道表时丢失，则是输出格式转换不支持合并单元格导致。",
        "review": [
          "m6",
          "复习 OTSL/HTML/Markdown 转换"
        ]
      },
      {
        "prompt": "为两种错误挑合适指标：跨列表头拆开、左右栏接错；并说明 Overall 为什么看不出第二种错。",
        "answer": "跨列表头拆开看 Table TEDS-S（纯结构）与 TEDS（结构+内容）；左右栏接错看 Reading Order Edit。OmniDocBench v1.5 的 Overall 仅平均文本、公式、表格三项，Reading Order 单独报告，不进总分。",
        "review": [
          "m8",
          "复习评价指标"
        ]
      },
      {
        "prompt": "合上提示，用 90 秒串讲整套方法：为什么分两阶段？每步输入输出是什么？架构上最大的前提风险是什么？",
        "answer": "从文档有效面积均值仅 42.5% 引出分辨率两难；讲清粗阶段 VRFM（PP-DocLayoutV2）定框/类别/顺序、细阶段 0.9B VLM 按指令逐块识别并拼装；指出解耦架构风险在“上游漏框或裁歪，下游无法凭空补救”。",
        "review": [
          "m3",
          "回到整体架构"
        ]
      },
      {
        "prompt": "【V4 新增 · 完整实验复述挑战】脱离网页，用 90 秒向老师汇报你的 RTX 3090 实测：环境怎么搭、版本怎么锁、跑了什么、发现了哪项性能规律、对比普通 OCR 看到了什么、亲手抓到哪处真实错误？",
        "answer": "可按四段收束：① 独立 Conda 隔离环境（Paddle 3.2.1 + PaddleOCR 3.3.2 + NumPy 1.26.4，切 BOS 源），经 YAML 与权重哈希确认原版 PP-DocLayoutV2 + 0.9B；② 8 页公开文档全部跑通，峰值显存 5.6 GB，原生均值 16.1 秒，输出长度和非空块数是可能的影响因素，需分阶段计时验证；③ 同页对比 PP-OCRv5（1.27s 碎文本 vs 26.5s 25×10 HTML 合并表）点出任务差异；④ 主动亮出样本 08 公式 x_{l+1}→x_{l+l}、样本 04 LaTeX 花体漏字和默认关图表的边界，严守“小样本推理验证、无 GT 不算精度”的口径。",
        "review": [
          "m11",
          "回看 8 页实测与对照"
        ]
      }
    ],
    "example": "",
    "facts": "本次 RTX 3090 实测样本 01/04/05/08 原始 JSON 与局部裁图；CVPR 2026 正文 Fig. 3 与 PaddleOCR-VL-1.5 公开演进说明",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  }
];
const IS_SLIDES_GUIDE = {
  "1": {
    "title": "封面：PaddleOCR-VL",
    "task": "报题目、课程名与汇报人，说明今天先铺基础再讲方法与实测。",
    "cue": "老师同学们好，今天汇报 CVPR 2026 文档解析论文 PaddleOCR-VL，先从自己课题出发帮大家补齐 OCR 基础再讲方法与实测。",
    "key": "不念英文长标题，25–30 秒自然切 P02。",
    "qa": "无追问，快速切 P02。"
  },
  "2": {
    "title": "从工业喷码识别到整页复杂文档理解",
    "task": "由产线单行喷码自然引出整页复杂文档与智能信息系统 RAG 知识入口。",
    "cue": "平时做工业喷码是把一行受反光断墨干扰的字认准；扩到一整页含公式、跨栏表格的报告，正好对应知识库与 RAG 入口。",
    "key": "不涉密、讲清汇报四段主线。",
    "qa": "工业喷码和整页文档解析有什么共同点？→ 大背景里找小有效区 + 细小易混字符识别。"
  },
  "3": {
    "title": "OCR 究竟是什么？文本检测与文本识别分步协作",
    "task": "用实验室真实 PP-OCRv5 图讲清原图→检测画框→裁剪→识别字符。",
    "cue": "电脑眼里图片只是像素数字；先由文本检测像荧光笔一样圈出每行位置，再裁出单行交给文本识别读成字符。",
    "key": "明确检测管位置、识别管认字，普通 OCR 止步于零散文本行。",
    "qa": "检测阶段是不是已经把字认出来了？→ 没有，检测只输出坐标框。"
  },
  "4": {
    "title": "为什么 OCR 不等于文档解析？",
    "task": "用真实双栏页讲清文字、版面、阅读顺序与结构化恢复四件事。",
    "cue": "哪怕字全认对了，左栏第一行硬接右栏第一行语义照样断裂，合并表头打碎知识库照样读错行列。",
    "key": "建立“字全对≠整页可用”的核心认知。",
    "qa": "PDF 不是自带文字层吗？→ 扫描件无文本层，电子 PDF 也常丢双栏顺序和合并单元格。"
  },
  "5": {
    "title": "OCR 技术的发展与演进",
    "task": "四阶段讲清每代解决了什么问题、留下了什么瓶颈。",
    "cue": "从投影切字→深度学习认自然场景单行→多模块拼整页（误差传递）→VLM 语义跃升（高算力与乱序难题）。",
    "key": "强调演进主线是从认字走向理解整页，不是盲目堆参数。",
    "qa": "为什么不用传统多模块串联继续打补丁？→ 上游漏框或错类误差会逐级放大，多语言与复杂公式泛化受限。"
  },
  "6": {
    "title": "PaddleOCR 开源体系：分工明确的能力线",
    "task": "厘清 PaddleOCR、PP-OCRv5、PP-StructureV3、PaddleOCR-VL 与 0.9B 的平行分工。",
    "cue": "三条能力线并行互补而非单线替代：PP-OCRv5 管极速认字，PP-StructureV3 管多模块文档，PaddleOCR-VL 专攻复杂整页 VLM 解析。",
    "key": "区分系统名 PaddleOCR-VL 与识别组件 PaddleOCR-VL-0.9B。",
    "qa": "PaddleOCR-VL 推出后 PP-OCRv5 是不是被淘汰了？→ 不是，高速单行与产线场景仍需轻量 PP-OCR。"
  },
  "7": {
    "title": "本文研究什么？CVPR 2026 论文与三项核心贡献",
    "task": "正式亮出 CVPR 标题、区别 arXiv 标题，交代三项贡献。",
    "cue": "CVPR 正式标题强调粗到细视觉处理；三项贡献：解耦架构、0.9B 超 72B 且单卡可跑、3,000 万级数据提纯。",
    "key": "区分 CVPR 正式标题与 arXiv 技术报告标题。",
    "qa": "为什么 0.9B 小模型值得在顶会单独发一篇论文？→ 核心价值在把算力分配结构化，实现精度与效率双赢。"
  },
  "8": {
    "title": "现有文档解析三条路线及其局限",
    "task": "三栏拆解传统串联、通用大模型、专用文档模型各自卡点。",
    "cue": "串联怕误差放大、通用大模型视觉 Token 过长易乱序、专用模型在压缩糊小字和保高清高算力间难两全。",
    "key": "为 P09 有效面积统计做足悬念铺垫。",
    "qa": "72B 通用大模型为什么还会输给 0.9B 专用模型？→ 整页高清序列过长易漂移，且缺乏千万级文档结构精调。"
  },
  "9": {
    "title": "核心矛盾：有效面积不到一半与分辨率两难",
    "task": "用 Fig. 2 的 39.3% / 45.1% / 60.3%（均值 42.5%）引出视觉 Token 与粗到细动机。",
    "cue": "面积均值帮助解释背景开销。用 Patch 数和合并后的视觉位置数演示预算，实际耗时还需结合运行设置。",
    "key": "口径严谨：42.5% 是面积均值，不等同直接省 57.5% 耗时。",
    "qa": "视觉 Token 到底是什么？→ 图像切成小方格再编码成的特征向量，类似文字词元。"
  },
  "10": {
    "title": "本文任务定义与输入输出",
    "task": "用真实样本 08 对齐整页图像输入与四维结构化输出。",
    "cue": "输入一整页复杂混排图，系统同时交付框+25类标签、阅读顺序、精细内容（文本/LaTeX/HTML表/图表）以及 Markdown/JSON。",
    "key": "轻快收束第一部分，拉起第二部分架构拆解。",
    "qa": "Markdown 和 JSON 为什么都要输出？→ Markdown 方便人读和 RAG 切块，JSON 带坐标方便程序高亮回溯原图。"
  },
  "11": {
    "title": "整体架构：先定位排序，再按需细读，最后重建",
    "task": "沿 Fig. 3 顶上 1/2/3 号标导览粗阶段、细阶段与输出拼装。",
    "cue": "粗阶段 VRFM（官方 v1 为 PP-DocLayoutV2）定框分类排顺序；细阶段 0.9B 裁图切指令细读；最后按序组装。",
    "key": "明确 0.9B 仅指右侧识别模型，不含左侧布局网络。",
    "qa": "为什么不让单一大模型把框、顺序和字全包了？→ 整页高清太贵、长解码易乱序且密集页坐标易漂移。"
  },
  "12": {
    "title": "第一步：RT-DETR 一次前向找位置与类别",
    "task": "讲清 RT-DETR（PP-DocLayout Plus-L 初始化）输出框、25 类与按类别阈值过滤的 score。",
    "cue": "一次前向出框（裁图）和 25 类标签（选指令）；检测 score 按 PaddleX 各类别阈值（部分 0.4、部分 0.5）过滤。",
    "key": "此刻字还没读、顺序还没排。",
    "qa": "框出 table 后是不是就认出表格内容了？→ 不是，此时只有矩形坐标和类型标签。"
  },
  "13": {
    "title": "第二步：Pointer Network 两两比较排阅读顺序",
    "task": "固定 1左上/2左下/3右上/4右下，对照横向误扫与两两关系矩阵列和排名。",
    "cue": "横向扫读成 1→3→2→4 串句，Pointer Network 用 6 层 Transformer 算两两先后，列和 Σ 越小越先读，恢复 1→2→3→4。",
    "key": "注明 0/1 矩阵是教学示意，开源代码保留连续概率累加。",
    "qa": "为什么排序要同时输坐标和类别？→ 同在页顶，通栏标题与双栏正文顺序逻辑不同。"
  },
  "14": {
    "title": "第三步：0.9B 视觉语言模型按指令细读内容",
    "task": "用“眼睛-翻译桥-轻量大脑”讲清 NaViT、2 层 MLP、ERNIE-4.5-0.3B、3D-RoPE 与 OTSL。",
    "cue": "NaViT 保原生宽高比切块（仍受 S/M/L 像素预算约束）→ 2 层 MLP → ERNIE-4.5-0.3B 按指令输出 4 类结构化内容。",
    "key": "区分 OTSL（训练紧凑表示）与最终给用户看的 HTML 表格/Markdown。",
    "qa": "0.9B 和 0.3B 什么关系？→ 0.9B 是整个细阶段 VLM，0.3B 只是里面的语言模型。"
  },
  "15": {
    "title": "串联完整 Pipeline：样本 08 真机全流程追踪",
    "task": "脱离抽象图，用实验室样本 08 实测产物从头走完 4 步。",
    "cue": "整页进入 PP-DocLayoutV2，得到区域并预测阅读顺序。看最终第 3 块 HTML 和第 15 块 LaTeX。表格 block_order 为 null，内部矩阵未导出。",
    "key": "教学裁片按最终坐标加边距重建，最终列表位置、导出 block_order 与排序模型分数各有用途。",
    "qa": "局部裁图是模型原生保存的吗？→ 默认不存中间裁片，教学查看器按真实 JSON bbox 从原图确定性裁出。"
  },
  "16": {
    "title": "模型如何训练出来？双链路解耦与数据提纯",
    "task": "讲清 VRFM 与 VLM 双独立泳道、冻结策略及伪标注精修管线。",
    "cue": "VRFM 先检 100 轮再冻结训排序 200 轮；VLM 先 29M 对齐 1 轮再 2.7M 微调 2 轮；数据由 PP-StructureV3 打初稿 + 大 VLM 精修过滤。",
    "key": "两链路无权重传递；29M 与 2.7M 不可相加成 31.7M 不重复样本。",
    "qa": "为什么训排序时要冻结检测核心？→ 避免排序梯度破坏已经训稳的定位框精度。"
  },
  "17": {
    "title": "实验设计：围绕三个递进问题验证",
    "task": "先交代 OmniDocBench v1.5（1,355 页、9 类），再拆精度/消融/效率三问。",
    "cue": "不干报数字，先看作者怎么立靶子：整体准不准（主实验）→是不是粗到细的功劳（消融）→算力划不划算（效率）。",
    "key": "为后面四页实验搭建清晰的审稿人视角。",
    "qa": "为什么选 OmniDocBench v1.5？→ 覆盖 9 类真实复杂文档与四维细粒度指标，目前最具代表性。"
  },
  "18": {
    "title": "评价指标：文字、公式、表格与阅读顺序四维打分",
    "task": "结合真实局部图与典型错例讲懂 4 类指标及 Overall 公式。",
    "cue": "文字看编辑距离↓，公式渲染后看 CDM↑，表格看行列树 TEDS↑，阅读顺序单独算 Edit↓；Overall 仅平均前三项。",
    "key": "强调阅读顺序不计入 Overall，92.62 不是页面全对率。",
    "qa": "公式为什么不直接比 LaTeX 字符串？→ 同一公式有多种等价写法，渲染后比视觉符号和位置更公平。"
  },
  "19": {
    "title": "主实验结果：92.62 分领先同类",
    "task": "讲清 92.62 领先幅度、S/M/L 同权重三档、109 语种/图表优势与纯结构短板。",
    "cue": "L 档 92.62 领先 MinerU2.5 1.95 分、超 72B 大模型超 5.6 分；S 档不到两千 Token 也达 91.55；坦诚表格块 TEDS-S 0.942 略低于 MinerU2.5。",
    "key": "区分 CVPR 92.62 与早期榜单 92.86。",
    "qa": "S/M/L 是三个不同模型吗？→ 同一套 0.9B 权重，仅调推理像素上限。"
  },
  "20": {
    "title": "消融实验：固定识别器后 VRFM 净涨 2.66 分",
    "task": "解读补充材料 Table S2，讲清并非少看像素且划清归因边界。",
    "cue": "锁死 0.9B，VRFM 比 PP-DocLayout 高 2.66 分且 Token 多 214 个；配 8B 模型仅 90.37；但整套替换无法单拆检测与排序各自贡献。",
    "key": "主动说明消融来自补充材料 Table S2，正文未单列。",
    "qa": "为什么 Token 增加而得分也提高？表中给出整体结果。漏检是否减少，需要用区域召回和裁图对照检查。"
  },
  "21": {
    "title": "效率实验：A100 吞吐快 53.1% 与消费级单卡",
    "task": "讲清 Table 7 吞吐/显存对象辨析与 Table S4 消费级单卡。",
    "cue": "A100+vLLM batch 512 快 53.1%，显存与 MinerU2.5 持平（省 46% 是对 dots.ocr 78.5 GB）；4090D/5070/3060 单卡可跑。",
    "key": "A100 批处理不等同本地单页速度，自然引出自己 3090 实测。",
    "qa": "0.9B 为什么在 A100 上也占 42 GB？→ vLLM batch 512 并发缓存和显存池预留占大头。"
  },
  "22": {
    "title": "我的复现实验：动机、环境锁定与三个真实排障",
    "task": "讲清为什么自己跑、怎么锁死原版 v1 及排除 Paddle/BOS/NumPy 三坑。",
    "cue": "RTX 3090 独立 Conda 环境锁 paddleocr 3.3.2，查 YAML 与权重 SHA256 确认原版 v1，依次排掉版本冲突、BOS 源和 NumPy 2.4 兼容坑。",
    "key": "划清 8 页小样本推理验证边界，非重训也非全量评测。",
    "qa": "怎么确认真用了 GPU 没回退 CPU？→ 日志 cuda:True、显存跃升至 5.6 GB、单页秒级完成。"
  },
  "23": {
    "title": "真实运行结果：8 页全跑通与 PP-OCRv5 同页对照",
    "task": "说明 8 页实测的范围，用样本 07 讲字符量解释不了所有耗时，再比较 PP-OCRv5 和结构化解析的输出。",
    "cue": "8 页均值 16.129 秒，采样峰值 5764 MiB。样本 07 输出字符少于 04 却更慢。块数是线索，调用次数和各阶段耗时待测。",
    "key": "强调无人工 GT 不算准确率，不拿速度比综合优劣。",
    "qa": "为什么原生单页 16.1 秒比论文 1.62 页/秒慢那么多？→ 硬件、vLLM 批处理、原生 batch=1 和官方默认像素上限四项全不同。"
  },
  "24": {
    "title": "真实案例解剖：成功在哪里，失败在哪里",
    "task": "展示样本 01/08 成功案例及亲手抓到的 3 处真实缺陷与 JSON 字段边界。",
    "cue": "样本 01 #10 空块是跨栏自动合并；右看样本 08 公式 x_{l+1}→x_{l+l}（观察与根因分离）、样本 04 花体漏字、默认关图表与默认 JSON 无 VLM 识别置信度。",
    "key": "点清检测阈值按类别（0.4/0.5）过滤且无 VLM 识别置信度。",
    "qa": "x_{l+1} 认错一定是分辨率不够吗？→ 不能武断，需核对裁图、像素预算和解码先验做受控验证。"
  },
  "25": {
    "title": "总结：论文贡献、局限与个人工程判断",
    "task": "收束五段误差链、v1→v1.5 演进、工业喷码与档案系统质检判断。",
    "cue": "核心价值在把算力分配结构化，代价是上游错下游救不回；工业喷码迁移粗定位+原比例+难例合成不照搬在线 VLM；档案质检需业务规则+结构校验+人工抽检。",
    "key": "严守本次未实现 Token Logprobs 且其不等于校准概率的边界。",
    "qa": "默认 JSON 能直接做档案质量复核吗？→ 不能，缺 VLM 识别置信度，需结合业务字段规则、结构一致性校验与人工抽检。"
  }
};

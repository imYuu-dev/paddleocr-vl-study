const modules = [
  {
    "id": "m0a",
    "num": "01",
    "part": "开场与问题",
    "shortTitle": "OCR 怎样读一行",
    "duration": "约 8 分钟",
    "ppt": "P01、P02、P03",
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
        "title": "粗到细的复杂文档解析",
        "cue": "先说今天要解决的任务，再进入那页混排论文。",
        "img": null
      },
      {
        "n": 2,
        "title": "从单行工业喷码，到一整页复杂论文",
        "cue": "喷码只需找准并认清一行。指着右侧案例问：一整页还需要哪些关系？",
        "img": "assets/experiment/samples/08_real_mixed_page.jpg"
      },
      {
        "n": 3,
        "title": "OCR 如何识别一行文字？",
        "cue": "把画框和读字说成两个输出。指出裁出来的一行怎样变成字符串。",
        "img": "assets/experiment/crops/ocr_demo_line.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 1,
        "img": "assets/slides/p01.jpg"
      }
    ],
    "title": "机器怎样读出一行字？",
    "lead": "读包装上的生产日期和读论文标题，都要先在图片中找到文字，再认出框里的字符。把图中的字转成可复制的文本，就是光学字符识别（OCR）。",
    "goal": "能向零基础同学讲清文本检测与文本识别的分工，并用四阶段演进说清每代方法解决了什么问题、又留下了什么瓶颈。",
    "sections": [
      {
        "title": "沿着标题第一行看三步",
        "body": "<div data-widget=\"ocr-line\"></div><p>绿框画准了，识别结果里仍可能多一个空格。排查时先看裁图有没有切掉笔画，再核对输出文字。</p>"
      },
      {
        "title": "一页有几十行，直接拼起来行吗？",
        "body": "<p>如果同一高度有左右两栏，按行拼会把两段话接在一起。要恢复原文，还要知道每一行属于哪一栏。视觉语言模型（VLM）能结合图像与文字处理这类结构，整页高清输入也带来了新的计算开销。</p><details class=\"optional-detail\"><summary>OCR 怎样从单行走向整页</summary><p>规则清楚的印刷字可以先切成单字，再逐个比对。字体变多、字距变化后，精确切字就难了。如今的识别模型可以直接读一行。遇到整页时，还需要布局分析和顺序判断。</p></details>"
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
    "bridge": "下一页有一张表。即使字全认对了，读者能找回每个格子的行和列吗？",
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
    "id": "m1",
    "num": "02",
    "title": "字都认对了，为什么还会读错？",
    "ppt": "P04",
    "duration": "约 10 分钟",
    "slides": [
      4,
      8,
      10
    ],
    "lead": "看这页论文里的表格。假如只抄出 CNN、ResNet 和 RiR 这几个名字，你还能说清它们分别对应哪一行、哪一列吗？",
    "goal": "能用自己的研究背景自然引出整页文档解析，讲清文档解析在智能信息系统（知识库、RAG）中的位置，以及三条旧路线的瓶颈。",
    "sections": [
      {
        "title": "跟着原页读两处细节",
        "body": "<div data-widget=\"case-spread\"></div>"
      },
      {
        "title": "让程序也能顺着行列读",
        "body": "<p>把整页图片变成一份保留内容和关系的文档，叫作<b>文档解析</b>。对于双栏，得知道哪段接哪段。对于表格，得知道一个表头管几列。对于公式，连一个小字符写在右上还是右下都有区别。</p><p>例如，知识库要回答「哪种组合对应 RiR」，检索时需要一起找回它所在行和列的条件。系统可以把整页拼成便于阅读的 Markdown，再把每块的位置与内容写进 JSON，方便程序回到原图核对。</p><details class=\"optional-detail\"><summary>可能追问 · 为什么不能直接把整页缩小交给模型？</summary><p>缩小会让本来就小的下标更难看清。论文先在整页上找范围，再回原图取局部，给需要细读的地方留出分辨率。</p></details><details class=\"optional-detail\"><summary>几类文档解析方案怎样分工</summary><p>论文把过去的做法分成三类，各有各的难处（Pipeline 指把多个小模型串成流水线；VLM 指视觉语言模型，既能看图又能按指令生成文本）：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>路线</th><th>怎么干活</th><th>论文指出的主要痛点</th></tr></thead><tbody><tr><td>传统多模块串联</td><td>先检测版面，再分别调文字、表格、公式等独立小模型，最后硬拼。</td><td>环节太多，前面漏框或裁歪，误差会一路传到最后。</td></tr><tr><td>通用视觉大模型</td><td>把整页高清图直接喂给 GPT-4o / Qwen-VL 这类大模型一次读完。</td><td>高分辨率下视觉计算开销很大；密集页容易乱序或凭空编字（幻觉）。</td></tr><tr><td>专用文档 VLM</td><td>专门为文档训练的模型，有的整页生成，有的让大模型直接吐框坐标。</td><td>整页输出太长会变慢；让语言模型直接写坐标，密集页容易把框写偏。</td></tr></tbody></table></div><p>于是论文把问题收窄成一个很实在的工程抉择：能不能<b>先用轻量模型把真正有内容的区域找出来，再把精细识别算力集中花在这些有效区域上</b>？这就是标题里的 <b>Coarse-to-Fine（由粗到细）</b>。</p></details>"
      }
    ],
    "example": "",
    "takeaway": "传统 OCR 重点在“把字认对”，文档解析还要保住元素类型、表格/公式结构和双栏阅读顺序，它是智能信息系统知识库与 RAG 的上游入口。",
    "talk": "读表格时，眼睛会自动往上找列名、往左找行名。程序也得保存这些关系，才能把一个格子读完整。",
    "bridge": "同样用 PaddleOCR，读一行喷码和恢复一页表格，分别该选哪个工具？",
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
          2,
          1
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
          2,
          0,
          1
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
          1,
          0,
          2
        ]
      }
    ],
    "practice": "指着样本 08 的表格，解释只保存文字会漏掉什么。再用公式里的下标举一个例子。",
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
    "part": "开场与问题",
    "shortTitle": "为什么要解析整页",
    "pptIs": "P04、P08、P10",
    "pptMl": "P01–P02",
    "slidesIs": [
      {
        "n": 4,
        "title": "字都认对了，为什么文档仍会读错？",
        "cue": "请听众挑一处合并表头，解释只有文字时缺了哪个关系。",
        "img": "assets/experiment/crops/08_real_mixed_page_b03.jpg"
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
      "能举例说明知识库要同时找回表格内容与它的行列条件。",
      "能用双栏或表格举例，说明为什么只把字认对还不够。",
      "能区分 Markdown（人读/切块）和 JSON（程序索引/坐标溯源）的用途。",
      "能概括传统串联、通用大模型、专用文档模型各自卡在哪里。"
    ]
  },
  {
    "id": "m0b",
    "num": "03",
    "part": "开场与问题",
    "shortTitle": "PaddleOCR 三条路线",
    "duration": "约 8 分钟",
    "ppt": "P05",
    "pptIs": "P06–P07",
    "pptMl": "P01（体系补齐）",
    "slides": [
      6,
      7
    ],
    "slidesIs": [
      {
        "n": 5,
        "title": "PaddleOCR 的三条技术路线",
        "cue": "按输出区分 PP-OCR、PP-Structure 和 PaddleOCR-VL。课件写 v6，实测用 v5，论文研究 VL v1。",
        "img": null
      }
    ],
    "slidesMl": [
      {
        "n": 1,
        "img": "assets/slides/p01.jpg"
      }
    ],
    "title": "先分任务，再看 PaddleOCR 的版本",
    "lead": "要一串字、要规则版面的结构，还是要读含公式和跨栏表格的论文？先从你需要的输出选工具。",
    "goal": "能按任务区分文字识别、专用模块文档解析和基于 VLM 的文档解析，能说出本课论文与实测采用的版本。",
    "sections": [
      {
        "title": "三条能力线各自交付什么？",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>我需要什么</th><th>对应工具</th><th>例子</th></tr></thead><tbody><tr><td>文字行与坐标</td><td>PP-OCR（代表版本 v6）</td><td>读取喷码或票面文字</td></tr><tr><td>多模块输出的结构化文档</td><td>PP-StructureV3</td><td>处理规则版面和表格</td></tr><tr><td>用视觉语言模型细读复杂页面</td><td>PaddleOCR-VL（官方产线 VL-1.8）</td><td>还原混排论文里的公式和表格</td></tr></tbody></table></div><p>本课精读的是 CVPR 2026 论文提出的 <b>VL v1</b>。其中负责读取区域内容的组件叫 PaddleOCR-VL-0.9B。P18 的文字行对照用当时实际跑过的 PP-OCRv5，版本表里的 v6 属于同一条文字识别路线。</p><details class=\"optional-detail\"><summary>核对官方版本与论文出处</summary><p>PaddleOCR 是工具套件。按 2026-12-16 核对的官方发布记录，套件版本为 <a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0\">PaddleOCR 3.8.0</a>。套件、文字识别模型和文档解析模型各有自己的版本号。</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>任务</th><th>官方能力线与版本</th><th>课程里的用法</th></tr></thead><tbody><tr><td>定位并识别文字行</td><td><a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.7.0\"><b>PP-OCRv6</b></a> 于 2026-06-11 随 3.7.0 发布，有 tiny、small、medium 三档。官方发布说明列出统一支持 50 种语言。</td><td><a href=\"#m0a\">单行识别</a> 和 <a href=\"#m11\">同页输出对照</a> 展示本地 PP-OCRv5 的真实文字行输出。v5 随 3.0 在 2025 年发布。</td></tr><tr><td>用专用模块还原页面</td><td><b>PP-StructureV3</b> 组合布局、文字、表格、公式等模块。</td><td>论文用它辅助生成伪标注初稿。</td></tr><tr><td>恢复复杂整页结构与内容</td><td><a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0\"><b>PaddleOCR-VL-1.8</b></a> 是 2026-12-03 发布的 3.8.0 默认文档解析产线。</td><td>本课精读 2025 年开源的 <b>PaddleOCR-VL v1</b> 及其 CVPR 2026 论文，追踪其中的 PP-DocLayoutV2 与 PaddleOCR-VL-0.9B。</td></tr></tbody></table></div><p>文字识别版本升级主要改善“图里写了什么”。复杂表格的合并关系、段落顺序和输出格式属于整页解析。看完本节可回到 <a href=\"#m0a\">文字行实测示例</a> 对照这两个层次。</p><p>本次精读的对象是百度与西安交通大学团队发表在 <b>CVPR 2026</b>（pp. 16655–16665）的正式论文：<i>Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing</i>（直译：通过「粗到细」视觉处理，同步提升文档解析的效率与精度）。</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>易混项</th><th>准确表述（核对自 paper.pdf 与公开检索）</th></tr></thead><tbody><tr><td>CVPR 2026 正式标题</td><td>Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing（突出“粗到细”方法论）</td></tr><tr><td>arXiv 技术报告标题</td><td>PaddleOCR-VL: Boosting Multilingual Document Parsing via a 0.9B Ultra-Compact Vision-Language Model（arXiv:2510.14528，突出开源系统与 0.9B）</td></tr><tr><td>三项核心贡献</td><td>① 架构解耦：粗阶段定框/分类/排序，细阶段 0.9B 按指令细读；② 0.9B 小模型在主评测以 92.62 超过 72B 通用大模型，支持 109 语种与消费级单卡部署；③ 3,000 万级自动伪标注、精修过滤与难例定向合成数据管线。</td></tr></tbody></table></div></details>"
      }
    ],
    "takeaway": "PaddleOCR 下属 PP-OCR（通用认字）、PP-Structure（传统多模块文档）与 PaddleOCR-VL（视觉语言文档解析）三条并行能力线；PaddleOCR-VL-0.9B 仅指系统内的细阶段识别模型。",
    "talk": "先说 PP-OCRv6 做文字识别，PaddleOCR-VL-1.8 做文档解析。再交代课上精读 VL v1，实测文字行用 PP-OCRv5。",
    "practice": "用 60 秒说明 PP-OCRv6 和 PaddleOCR-VL-1.8 各做什么。再说清本课为什么用 v5 展示文字行，并锁定 VL v1 追踪论文。",
    "refs": [
      "PaddleOCR 3.7.0 与 3.8.0 官方发布说明（链接见正文）",
      "PaddleOCR 3.0 技术报告（arXiv:2507.05595）",
      "CVPR 2026 正文 p.1 与 arXiv:2510.14528"
    ],
    "rehearsalRubric": [
      "能准确说出 PaddleOCR 平台与 PP-OCR / PP-Structure / PaddleOCR-VL 三条线的分工关系。",
      "能明确区分 PaddleOCR-VL（完整系统）与 PaddleOCR-VL-0.9B（细阶段识别组件）。",
      "能区分 CVPR 2026 正式论文标题与 arXiv 技术报告标题。",
      "能概括本文在架构解耦、0.9B 紧凑能力与数据提纯上的三项核心贡献。"
    ],
    "bridge": "接下来先看论文遇到了什么取舍：保住下标等细节，又让模型少算整页空白。",
    "quiz": [
      {
        "q": "关于 PaddleOCR 生态中 PP-OCRv6、PP-StructureV3 与 PaddleOCR-VL 的关系，最准确的说法是？",
        "opts": [
          "PaddleOCR-VL 发布后已经完全取代 PP-OCRv6，所有高速场景都应直接换用 0.9B VLM",
          "它们是 PaddleOCR 平台下分工不同的能力线：PP-OCRv6 负责文字行检测和识别，PP-StructureV3 是多模块串联方案，PaddleOCR-VL 专注复杂整页 VLM 解析",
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
          "论文原版 PaddleOCR-VL 指整套两阶段文档解析系统，而 PaddleOCR-VL-0.9B 仅指细阶段负责内容识别的视觉语言模型组件",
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
    "facts": "PaddleOCR 3.7.0 与 3.8.0 官方发布说明（链接见正文）；PaddleOCR 3.0 技术报告（arXiv:2507.05595）；CVPR 2026 正文 p.1 与 arXiv:2510.14528",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  },
  {
    "id": "m2",
    "num": "04",
    "title": "为什么要先找区域，再放大细读？",
    "ppt": "P06",
    "duration": "约 9 分钟",
    "slides": [
      9
    ],
    "lead": "图像缩得越小，计算通常越轻，但最先看不清的往往是小字和下标。论文把找位置与看细节交给两步完成。",
    "goal": "能用九类文档有效面积说明冗余分布，并且准确区分“页面面积、图像小块、视觉 Token 与实际推理耗时”四个概念，不把 42.5% 有效面积直接等同于浪费 57.5% 算力。",
    "sections": [
      {
        "title": "缩小页面时，哪一笔最先看不清？",
        "body": "<figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/crops/08_real_mixed_page_b15.jpg\" data-caption=\"真实实测图 · 样本 08 的公式局部\" aria-label=\"放大 样本 08 的公式局部\"><img src=\"assets/experiment/crops/08_real_mixed_page_b15.jpg\" alt=\"样本 08 的公式局部\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 的公式局部</b>　对应前面整页里下方的公式框。留意 x 的下标，想象把纸面继续缩小后还能否分清 1 和 l。</figcaption></figure><p>模型把图片分成小方格，每格都要处理。空白页边也会占格子。论文统计了九类文档，幻灯片的有效区域占 39.3%，学术论文占 45.1%，九类平均占 <b>42.5%</b>。</p><p>那能省下 57.5% 的时间吗？定位整页、调整裁图和生成文字都要时间。面积能告诉我们空白有多少，速度要靠计时来回答。</p><details class=\"optional-detail\"><summary>查看 Figure 2 的面积统计</summary><p>看 Figure 2：左边是一页真实 PPT，粉色盖住的文字区只占整页面积的 <b>39.3%</b>；中间对比了九类常见文档的有效面积比例；右边对比了“整页硬塞”和“先框再读”两条路。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-2.png\" data-caption=\"正文 Figure 2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 2\"><img src=\"assets/paper/figure-2.png\" alt=\"正文 Figure 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 2</b>　左：PPT 有效区域占比 39.3%；中：9 类文档有效面积统计（均值 42.5%）；右：整页编码 vs 先框有效区域。</figcaption></figure><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>文档类型（Fig. 2b）</th><th>有效区域面积</th><th>空白与冗余占比</th><th>直观特点</th></tr></thead><tbody><tr><td>杂志（Magazine）</td><td>32.0%</td><td>68.0%</td><td>九类最低，大量插图留白与装饰排版</td></tr><tr><td>彩色教材（Colorful Textbook）</td><td>33.5%</td><td>66.5%</td><td>配图、边距和版式留白多</td></tr><tr><td>书籍（Book）</td><td>38.4%</td><td>61.6%</td><td>页眉页脚与宽页边距占去大半</td></tr><tr><td>演示文稿（PPT2PDF）</td><td>39.3%</td><td>60.7%</td><td>大段留白，论文正文重点举的例子</td></tr><tr><td>试卷 / 研究报告</td><td>41.2% / 41.4%</td><td>58.8% / 58.6%</td><td>留出答题空隙或大块图白</td></tr><tr><td>学术论文（Academic）</td><td>45.1%</td><td>54.9%</td><td>双栏较紧凑，但仍有一半多面积非正文</td></tr><tr><td>笔记（Note）</td><td>51.1%</td><td>48.9%</td><td>手写或满页记录占比偏高</td></tr><tr><td>报纸（Newspaper）</td><td>60.3%</td><td>39.7%</td><td>九类最密，依然有近四成面积无需精读</td></tr></tbody></table></div><p>九类文档算术均值只有 <b>42.48%</b>，没有一类超过三分之二。这里要特别注意一个口径细节：论文正文和图注按<b>页面面积比例</b>统计，但图 2(b) 标题字面写成了 Vision Tokens。课堂上要按正文“有效区域占页面面积”来讲，避免被老师揪口径。</p></details>"
      },
      {
        "title": "算一算，一张小图要占多少位置？",
        "body": "<figure class=\"teaching-flow\"><ol><li>整页快速找范围</li><li>回原图取表格、公式等裁片</li><li>按区域预算细读</li></ol><figcaption>先定位使精细识别能集中到裁片上。区域一旦漏掉，后面就收不到它的像素。</figcaption></figure><p>想象给图片铺上方格纸。每个小格占一个视觉编码位置，长和宽各放大两倍，格子数会变成四倍。模型还会把相邻四格合并成一个输入位置，称作一个视觉 Token。试着切换尺寸，算算多了多少格。</p><div data-widget=\"patch-budget\"></div><details class=\"optional-detail\"><summary>可能追问 · 位置少一半，识别就快一倍吗？</summary><p>还要做整页检测、裁图和文字生成。一张长表格即使图片不大，也可能要生成很多行代码。区分这些开销需要分别计时。</p></details>"
      }
    ],
    "example": "",
    "takeaway": "有效区域平均只占页面面积 42.5%，先定位再细读能把高分辨率预算集中在有字有表的区域；但面积比例、视觉 Token 和最终耗时是三层不同的量，不能直接画等号。",
    "talk": "用面积统计交代空白与细节的矛盾，用 2×2 合并后的位置数解释从 Patch 到视觉序列。",
    "bridge": "现在把局部放回整页。谁负责找表格，又是谁读出了单元格？",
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
    "part": "开场与问题",
    "shortTitle": "为什么先找区域",
    "pptIs": "P09",
    "pptMl": "P03",
    "slidesIs": [
      {
        "n": 6,
        "title": "整页高清与缩小输入的矛盾",
        "cue": "42.5% 是九类文档的有效面积均值。用小下标说明为什么简单缩图容易损失细节。",
        "img": "assets/paper/figure-2.png"
      }
    ],
    "slidesMl": [
      {
        "n": 3,
        "img": "assets/slides/p03.jpg"
      }
    ],
    "refs": [
      "正文 §1、Figure 2 · 九类文档的有效面积",
      "原版图像处理器 · 14 像素图块与 2 × 2 合并"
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
    "title": "用一块表格读懂整个系统",
    "ppt": "P07",
    "duration": "约 8 分钟",
    "slides": [
      11,
      15
    ],
    "lead": "还记得横跨三列的表头吗？从左往右追这一个框，就能读懂论文的总架构图。",
    "goal": "能沿着完整数据流说出每个环节的输入与输出，分清论文里的 VRFM、官方代码里的 PP-DocLayoutV2、以及 0.9B 识别模型各自的边界。",
    "sections": [
      {
        "title": "顺着 Figure 3 找到这张表",
        "body": "<p>原图里有两条信息要一起追。坐标决定从哪儿取像素，类别决定让模型做什么。点下面五步，观察它们在哪一步汇合。</p><div data-widget=\"pipeline\"></div>"
      },
      {
        "title": "这套分工解决了什么问题？",
        "body": "<p>让模型一口气写出整页，它要同时顾及页边的小字、复杂的表头和跨栏顺序。PaddleOCR-VL 把问题拆开了。布局模块先看全局，负责找框、分类和排序；区域识别模型只看局部，按指令读内容。两者通过裁图和指令衔接。</p><p>这里的 0.9B 指区域识别模型大约有 9 亿个参数，也就是训练时学到的数值。换一张更大的图片，进入模型的图块会变多，模型本身的参数数量保持不变。</p>"
      },
      {
        "title": "已经排好顺序，为什么还要带着坐标？",
        "body": "<p>顺序告诉程序这张表放在哪一段之前，坐标告诉程序去原图哪里取表格。只知道它排第三，仍然裁不出表格；只知道它在哪，又没法保证放回正确段落。</p><p>识别时，多个区域可以成批送入模型。组装时，程序按页面关系安放识别结果。原图中间的 Batch 表示一批输入，和人读页面的先后次序是两件事。</p><details class=\"optional-detail\"><summary>论文名词和发布组件怎样对应？</summary><div data-widget=\"component-map\"></div></details>"
      }
    ],
    "example": "",
    "takeaway": "粗阶段 VRFM（PP-DocLayoutV2）定下“在哪、是什么、先读谁”，细阶段 0.9B VLM 负责读懂“里面写了什么”，最后按顺序拼回整页。",
    "talk": "沿 Figure 3 按顺序读完框、类别、裁图、识别结果和整页重建，再指给听众看样本 08 的同一块表格。",
    "bridge": "先看布局模块。整页里有那么多线条，程序怎样知道哪一块该裁成表格？",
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
    "part": "方法",
    "shortTitle": "全流程先看一遍",
    "pptIs": "P11、P15",
    "pptMl": "P04",
    "slidesIs": [
      {
        "n": 7,
        "title": "PaddleOCR-VL 总体架构",
        "cue": "从整页沿 Figure 3 走一遍：定位排序、区域细读、按序重建。把 0.9B 指给听众看。",
        "img": "assets/paper/figure-3.png"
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
    "title": "第一步：从整页找到区域与类别",
    "ppt": "P08",
    "duration": "约 9 分钟",
    "slides": [
      12
    ],
    "lead": "先在原页找表格和公式，再看检测器怎样把这些位置交给裁图程序。",
    "goal": "能用通俗语言讲清 RT-DETR 的输入、处理和两路输出，说明边界框与类别分别交给后续哪一步，并理解此时尚未读字也尚未排序。",
    "sections": [
      {
        "title": "框决定裁哪里，类别决定怎么读",
        "body": "<p>以左上角为原点，向右数是 x，向下数是 y。样本 08 的表格框从 (564, 352) 到 (1115, 479)，宽 551 像素，高 127 像素。试试把框的上边往下挪 40 像素。</p><div data-widget=\"crop-test\"></div><p>坐标决定裁出的范围，类别决定识别指令。即使图片一模一样，把表格误标为正文，程序也可能只要求模型抄写文字，漏掉合并关系。</p><details class=\"optional-detail\"><summary>对照整页的 20 个检测框和第 3 块的记录</summary><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/layout/08_real_mixed_page_det.jpg\" data-caption=\"真实实测图 · 样本 08 · 布局检测\" aria-label=\"放大 样本 08 · 布局检测\"><img src=\"assets/experiment/layout/08_real_mixed_page_det.jpg\" alt=\"样本 08 · 布局检测\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 布局检测</b>　先找页顶表格，再对照整理后的裁片。</figcaption></figure><p><b>贯穿案例 · 样本 08 · 区域检测</b>　从样本 08 找到第 3 块表格。框决定下一步裁哪些像素，类别决定走表格识别。 <a href=\"#m10\">查看同一页实测产物 →</a></p><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" data-caption=\"真实实测图 · 样本 08 · 第 3 块\" aria-label=\"放大 样本 08 · 第 3 块\"><img src=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" alt=\"样本 08 · 第 3 块\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 第 3 块</b>　本站依据最终输出框从原页重建裁片。实际送入模型还会经过预处理。</figcaption></figure><p>框为 <code>[564, 352, 1115, 479]</code>。站点数据按框 IoU 在检测列表中匹配到的分数为 <b>0.9829</b>。它衡量检测候选，JSON 里的识别文本没有对应的字符置信度。</p></details>"
      },
      {
        "title": "检测器如何找到候选区域？",
        "body": "<p>原图在电脑眼里只是一张像素亮度表。骨干网络像拿着不同精细度的放大镜扫过整页，把原始像素转换成多尺度<b>特征图</b>：细网格保留小字笔画与表格边框线，粗网格一眼看出整块表格和双栏大轮廓。</p><p>接着，检测器 RT-DETR 预先准备一组可学习的<b>查询向量</b>——你可以把每个查询想成一张空白的「区域侦察卡」。检测解码器拿着这组卡片反复去多尺度特征图里检索线索、逐步把位置框和类别填准，最终单次前向就为每个有效区域同时吐出三样结果：<b>边界框坐标</b>（决定去原图哪裁）、<b>25 类标签</b>（决定发哪条识别指令）和<b>检测置信分 score</b>。</p><figure class=\"teaching-flow\"><ol><li>纸面像素与线条</li><li>提取多尺度特征图</li><li>筛选初始查询卡片</li><li>解码器读图更新位置与类别</li><li>同步输出框、类别与检测分</li></ol><figcaption>教学简化 · RT-DETR 的核心工作流（此时一个字还没读，阅读顺序也还没排）。</figcaption></figure><details class=\"optional-detail\"><summary>深入核对：Figure 4 检测出口、IoU 匹配与按类别阈值</summary><p><b>什么是交并比（IoU）？</b>两个框重叠部分的面积除以合并后的总面积，越接近 1 说明两个框越重合。我们在分析样本 08 时，就是用 IoU 把最终解析块和检测输出列表里的原始分数（如第 3 块 <code>0.9829</code>、第 11 块 <code>0.9695</code>）对应起来的。</p><p><b>过滤阈值不是统一 0.5：</b>在本次实测版本的 PaddleX 配置里，PP-DocLayoutV2 按类别分别设定了检测阈值（部分类别为 0.4，部分为 0.5），排查漏检时必须先读框类别、再查该类别实际阈值、最后比较 <code>score</code>。</p><p>结合样本 08 看上游错误后果：如果把表格错标成正文，下游就可能只发普通 OCR 指令而丢掉合并结构；如果边界框上沿裁低了几十像素，即使类别完全正确，下游裁图也会直接少掉表头。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4-detection.png\" data-caption=\"正文 Figure 4 · 检测局部 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 4 · 检测局部\"><img src=\"assets/paper/figure-4-detection.png\" alt=\"正文 Figure 4 · 检测局部\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4 · 检测局部</b>　在 RT-DETR 的出口停下，看框和类别如何接到下一步排序。</figcaption></figure></details><details class=\"optional-detail\"><summary>可能追问 · 检测分数 0.9829，能说明表中 98.29% 的字都读对了吗？</summary><p>不能。这个分数来自第一阶段检测器，只衡量“这里确实是张表格”的定位把握；表内字符和合并关系由后面的 0.9B 识别模型给出。例如同页第 11 块图注的检测分高达 <code>0.9695</code>，里面的人名依然漏掉了两个字母。</p></details>"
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
    "part": "方法",
    "shortTitle": "定位与分类",
    "pptIs": "P12",
    "pptMl": "P05",
    "slidesIs": [
      {
        "n": 8,
        "title": "如何找到有效区域？",
        "cue": "让听众看同一页的框。坐标告诉程序从哪裁，类别决定用哪种识别任务。",
        "img": "assets/experiment/layout/08_real_mixed_page_det.jpg"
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
    "title": "双栏论文，到底先读哪一块？",
    "ppt": "P09、P10",
    "duration": "约 12 分钟",
    "slides": [
      13
    ],
    "lead": "左栏一句话刚读到一半，眼睛就跳到了右栏。下面四个框里的字都对，换个顺序读一遍，意思就变了。",
    "goal": "能用统一编号的四区域双栏案例讲清横向扫描为什么错，手算一对区域的反向分数，并分清论文 0/1 示意与开源连续分数累加的区别。",
    "sections": [
      {
        "title": "读完 A，接 B 还是 C？",
        "body": "<div data-widget=\"order\"></div>"
      },
      {
        "title": "知道前面有几个人，就知道自己排第几",
        "body": "<p>想象全班从矮到高排队，身高各不相同。没人比你矮，你就排第一。只有一个人比你矮，你就排第二。<b>不必知道每个人的身高，只需知道多少人排在你前面。</b></p><p>把同学换成区域。下面每一行都在问「我排在这一列的区域前面吗？」先看 B 列，再点 C 列，比较它们各自前面有几块。</p><div data-widget=\"matrix\"></div>"
      },
      {
        "title": "模型从哪里得到 0.82？",
        "body": "<p>为什么排序前必须先经过 6 层 Transformer？想象一下：如果只看左栏正文 C 自己的坐标，模型只知道它在页面左下角；但它还必须顺便看一眼「上面有没有通栏标题？右边是不是另一栏正文？下面有没有跨栏大表？」，才能判断自己排第几。排序网络（Pointer Network）先把每个框的坐标和类别编成一排数字（区域向量），再经过 6 层 Transformer，让每个块在排先后之前先参考整页其他块的信息，把自己的向量更新成「带整页上下文的表示」。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"两种计算的分工对比\"><table><thead><tr><th>计算环节</th><th>回答的核心问题</th><th>输出什么</th></tr></thead><tbody><tr><td>Transformer 内部 Self-Attention</td><td>当前这个区域应该参考整页哪些其他区域来补充线索？</td><td>融合了整页上下文的新区域向量</td></tr><tr><td>Pointer Network 关系打分头</td><td>区域 A 和区域 B 相比，谁应该排在前面？</td><td>两两先后概率（经 Sigmoid，落在 0 到 1 之间）</td></tr></tbody></table></div><p>拿到上下文向量后，关系头给每一对区域两两打分：若 A 先于 B 的概率是 0.82，反过来 B 先于 A 就是 0.18。把 B 这一列累加（A、C、D 各自排在 B 前面的分数相加：<code>0.82 + 0.86 + 0.04 = 1.72</code>），再按四列总和从小到大排序，B 稳稳排在第三。</p><details class=\"optional-detail\" id=\"reading-order-math\"><summary>B1 · 手算 0.82，读懂论文 Figure 4（含 Self-Attention 与 Sigmoid 对比）</summary><p><b>先补一句基础：</b>把一个区域的坐标和类别压成一排数字，这排数字叫<b>向量（Embedding）</b>，里面有几个数字就叫几<b>维</b>。起初每个框的向量只带自己的信息，经过 6 层 Transformer 后才带上整页布局上下文。</p><details class=\"optional-detail\"><summary>补一点前置 · Self-Attention 怎样读取附近区域？（手算示例）</summary><p>Transformer 让每个区域生成三排数字：<b>Query（Q）</b>像“我要找什么线索”，<b>Key（K）</b>像“别的块贴着什么标签方便被匹配”，<b>Value（V）</b>像“匹配上之后实际读走的信息”。</p><p>举个极简手算例子：假设当前块和另外两块的匹配分数算出来是 <code>[0, ln 3]</code>，经过 Softmax 归一化变成权重 <code>[0.25, 0.75]</code>（相加等于 1）。假设那两块的 Value 简化为单个数字 <code>2</code> 和 <code>6</code>，加权汇总就是 <code>0.25×2 + 0.75×6 = 5</code>。真实网络对整排多维向量做同样操作，6 层叠起来就能把整页版面关系吃透。</p></details><p>接下来换到<b>排序关系头</b>：它把更新后的每个区域向量分别投影出专门用于比先后的 <code>Q</code> 和 <code>K</code>，两两做点积再过 Sigmoid，直接给出先后概率，不再汇总 Value。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4.png\" data-caption=\"正文 Figure 4 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 4\"><img src=\"assets/paper/figure-4.png\" alt=\"正文 Figure 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4</b>　先看坐标、类别与 Transformer，再在下排沿关系头、点积、Sigmoid、补全和排序逐步追踪。</figcaption></figure><figure class=\"teaching-flow\"><ol><li>框坐标和类别</li><li>位置与类别 Embedding</li><li>6 层 Transformer 上下文更新</li><li>关系头生成 Q / K</li><li>点积 + Sigmoid → 0.82</li></ol><figcaption>原创教学导图 · Figure 4 中产生矩阵分数的完整路径。</figcaption></figure><p><b>亲手算一遍 0.82：</b>假设教学向量 <code>q<sub>A</sub> = [1, 0.5]</code>、<code>k<sub>B</sub> = [1, 1]</code>。点积就是对应位相乘再相加：<code>1×1 + 0.5×1 = 1.5</code>。再放进 Sigmoid 函数 <code>1 / (1 + e<sup>−1.5</sup>) ≈ 0.818</code>，四舍五入就是 <code>0.82</code>；反向分数 <code>1 − 0.82 = 0.18</code>（注：数字为教学示意，用于演示计算链条）。</p><details class=\"optional-detail\"><summary>可能追问 · 为什么关系头用 Sigmoid，而注意力里用 Softmax？</summary><p>因为排序关系是<b>每对区域独立判断</b>——区域 A 可以同时排在 B、C、D 三块前面，所以各自用 Sigmoid 压到 0 到 1 即可，不需要整行加起来等于 1；而 Self-Attention 是在分配“注意力比例”，必须用 Softmax 把整行权重归一到总和为 1。</p></details></details><details class=\"optional-detail\"><summary>实测结果能还原这张矩阵吗？</summary><p>样本 08 的第 3 块表格在最终列表里有位置，但导出的 <code>block_order</code> 为 <code>null</code>。这个字段只给部分类型编号。实验文件没有保存模型内部的两两分数。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s12.png\" data-caption=\"补充材料 Figure S12 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S12\"><img src=\"assets/paper/figure-s12.png\" alt=\"补充材料 Figure S12\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S12</b>　沿编号观察跨栏顺序，再到实测页对照最终列表。</figcaption></figure></details>"
      }
    ],
    "example": "",
    "takeaway": "Pointer Network 通过“区域两两比先后 + 反向补全 + 按列求和升序排名”推导出阅读顺序，记录的是版面逻辑先后而非死板坐标远近。",
    "talk": "想象全班从矮到高排队，只有一个同学比我矮，我就排第二。读文档也可以先问每块前面有几块。模型没那么确定时，我们把每一对的概率加起来，再按总分从小到大排。",
    "bridge": "现在知道每块放在哪儿了。下一步，模型要把一小块公式图片写成能保存的数学表达式。",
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
    "practice": "先用排队解释列和。再算一遍 B 前面有几个区域，以及 A 先于 B 的分数为 0.82 时反向是多少。",
    "slidesData": [
      {
        "n": 6,
        "img": "assets/slides/p06.jpg"
      }
    ],
    "part": "方法",
    "shortTitle": "双栏怎样排序",
    "pptIs": "P13",
    "pptMl": "P06",
    "slidesIs": [
      {
        "n": 9,
        "title": "为什么双栏文章容易读乱？",
        "cue": "比较 A→B→C→D 和 A→C→B→D，解释 B 与 C 为什么要换位置。",
        "img": null
      },
      {
        "n": 10,
        "title": "两两比较如何恢复阅读顺序？",
        "cue": "全班按身高排队，知道几个人比我矮，就知道我排第几。看 B 这一列，A 和 C 都在它前面，所以 B 排第三。实际实现把每一对的概率加起来。",
        "img": "assets/paper/figure-4.png"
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
      "能说清 A、B 在上排，C、D 在下排，为什么要先读 A、C。",
      "能解释为什么排序网络同时需要边界框坐标和元素类别。",
      "能用“两两比高矮”通俗解释 N×N 相对先后矩阵。",
      "能说清“行＝先读、列＝后读”，并解释列和 Σ 越小为何越靠前。",
      "能区分论文 0/1 教学示意与官方开源连续分数累加。"
    ]
  },
  {
    "id": "m6",
    "num": "08",
    "title": "模型怎样把一张小图写成公式？",
    "ppt": "P11、P12",
    "duration": "约 13 分钟",
    "slides": [
      14
    ],
    "lead": "看左边第一个 x。我们一眼就知道右下角是下标。语言模型收到的是一串数字，它怎么知道该把这个字符写在哪里？",
    "goal": "能用大白话讲清 NaViT 视觉编码器、2 层 MLP 投影器和 ERNIE-4.5-0.3B 各自的角色，并说清 OTSL、HTML、Markdown 转换时的结构保真边界。",
    "sections": [
      {
        "title": "从一小块像素到一个下标",
        "body": "<p>先破除一个常见困惑：图片怎么会变成数学公式？其实在计算机里，<b>图片本身就是一张数字网格</b>。比如下面这个极简 4×4 灰度方块，<code>255</code> 代表白底，<code>0</code> 代表黑色笔画：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"极简灰度像素网格示意\"><table><tbody><tr><td>255</td><td>255</td><td>255</td><td>255</td></tr><tr><td>255</td><td><b>0</b></td><td><b>0</b></td><td>255</td></tr><tr><td>255</td><td><b>0</b></td><td><b>0</b></td><td>255</td></tr><tr><td>255</td><td>255</td><td>255</td><td>255</td></tr></tbody></table></div><p>把公式裁图切成一格格小图像块，每小格叫一个 <b>Patch</b>；把一小格的像素压缩成一排特征数字，这排数字叫<b>向量</b>，里面有几个数字就叫几<b>维</b>（例如 <code>[0.2, 0.8, −0.3]</code> 就是一个 3 维向量）。沿着下面四个按钮向右走，亲眼看看哪一步才真正出现可复制的公式代码：</p><div data-widget=\"vlm\"></div><p><b>为什么视觉编码器和语言模型之间必须夹一座「投影器」？</b>因为两者使用的数字格式和长度都对不上：视觉编码器每个小格吐出 1,152 个数字，把相邻 2×2 四个格拼在一起是 4,608 个数字；而后面的轻量语言模型 ERNIE-4.5-0.3B 每个输入坑位只接收 1,024 个数字。2 层 MLP 投影器就像一个<b>翻译接口</b>，把 4,608 个视觉数字转换成 1,024 个语言模型能收的表示。<b>注意：过了投影器得到的依然是一排数字向量，还不是文字</b>，真正按指令一个字一个字写出答案的是后面的 0.3B 语言模型。这三部分合起来就是 <b>PaddleOCR-VL-0.9B</b>。</p><p>此外，如果只告诉语言模型「看到了 x 和 2」，它怎么分清上标 x² 和下标 x₂？论文用 <b>3D-RoPE</b> 把图像的行、列二维位置编码进注意力比较里，让模型记住每个笔画落在左上还是右下。</p><p><b>语言模型怎样把向量“写”成公式？（自回归生成）</b>它并不是一口气吐出整条公式，而是结合视觉向量、任务指令和<b>已经写出的前缀</b>，每次预测下一个最可能的文字片段（Token）。比如下面这个虚构教学算例，假设模型已经写出了 <code>\\mathbf{r}_{l+</code>，接下来它会给词表里可能的候选打概率：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"下一个 Token 候选概率教学模拟\"><table><thead><tr><th>当前已生成前缀（教学示意）</th><th>候选下一个符号</th><th>模拟概率</th><th>模型动作</th></tr></thead><tbody><tr><td rowspan=\"3\"><code>\\mathbf{r}_{l+</code></td><td><code>1</code></td><td><b>0.84</b></td><td>概率最高，选中拼成 <code>\\mathbf{r}_{l+1</code>，再继续预测下一个</td></tr><tr><td><code>l</code></td><td>0.11</td><td>笔画相近的干扰项（像素过糊时概率可能反超）</td></tr><tr><td><code>2</code></td><td>0.05</td><td>其余低概率候选</td></tr></tbody></table></div><p>这也一下子解释了为什么复杂长表会变慢：模型需要这样逐片段生成几千个表格标记，每多写一行就会多一轮前向预测。</p><details class=\"optional-detail\"><summary>动手步进：把样本 08 公式前缀一步步写成 LaTeX</summary><div data-widget=\"formula-prefix\"></div></details><details class=\"optional-detail\"><summary>深入理解：为什么细长公式不能硬拉成正方形？（NaViT 动态分辨率）</summary><p>传统视觉编码器常把输入图强行缩放成固定正方形（如 224×224），细长公式一压扁，小下标立刻糊成一团。论文采用 <b>NaViT 风格动态分辨率</b>：先在像素预算内尽量保留原图宽高比，把宽高对齐到 <code>14×2 = 28</code> 的倍数，切出 14×14 的小格后交给视觉编码器交互上下文，最后把相邻 2×2 四个位置合为一个视觉 Token（序列长度缩成四分之一，大幅省显存）。<a href=\"#m2\">回看 M2 图块数量手算示例 →</a></p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-3-vlm.png\" data-caption=\"正文 Figure 3 · 区域识别 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 3 · 区域识别\"><img src=\"assets/paper/figure-3-vlm.png\" alt=\"正文 Figure 3 · 区域识别\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 3 · 区域识别</b>　右半部把同一块裁图送入视觉编码器。正文 §3.1.2 补充了中间的 2 层 MLP 投影器。</figcaption></figure></details><details class=\"optional-detail\"><summary>深入手算：投影器怎样把 4608 维变成 1024 维？（含术语白话与小矩阵算例）</summary><p>先用三句白话扫清本段仅有的三个操作名词，读完就能看懂后面的真实维度变化：</p><ul><li><b>归一化</b>：先把一排特征数字拉回平稳范围，防止数值过大或过小把后面计算带偏；</li><li><b>线性变换</b>：把输入向量乘上一张可学习的权重表再加偏置，既能重新组合特征，也能改变向量维度（比如从 4608 维压到 1024 维）；</li><li><b>GELU 激活</b>：一个平滑的非线性开关，让两层线性变换叠在一起能学复杂映射，而不退化成单层乘法。</li></ul><figure class=\"teaching-flow\"><ol><li>4 个视觉位置 × 1152 维</li><li>归一化 + 2×2 归组 → 1 × 4608</li><li>两层 MLP（4608→4608→1024，中间 GELU）</li><li>1 个语言输入位置 × 1024 维</li></ol><figcaption>原版公开实现的真实张量宽度；视觉序列长度同步缩为四分之一。</figcaption></figure><p><b>2 维到 3 维极简手算演示（教学数值）：</b>假设输入向量是 <code>[1, 2]</code>，第一层线性变换算 <code>[1+2, 2×1−2] = [3, 0]</code>；经过 GELU 后约为 <code>[2.996, 0]</code>；第二层把 <code>[a, b]</code> 映射到 <code>[a, b, a+b]</code>，输出约 <code>[2.996, 0, 2.996]</code>。看出来了吗？进投影器前是 2 个数，出投影器后变成了 3 个数，但<b>依然是数字向量</b>，还没有出现任何汉字或 LaTeX。</p><details class=\"optional-detail\"><summary>可能追问 · 语言模型拿到的是图像、向量，还是文字？</summary><p>它在输入的图像占位处接收投影器送来的 1024 维视觉向量，在指令位置接收文字 Token 的 Embedding，两者拼成统一向量序列共同参与注意力计算。</p></details><p><a href=\"https://github.com/PaddlePaddle/PaddleX/blob/v3.3.12/paddlex/inference/models/doc_vlm/modeling/paddleocr_vl/_projector.py\">查原版 PaddleX 投影器源码</a> · <a href=\"https://huggingface.co/PaddlePaddle/PaddleOCR-VL/blob/main/config.json\">查公开模型配置</a></p></details>"
      },
      {
        "title": "同一套模型，怎样换成读表格？",
        "body": "<p>布局模块给出了区域类别。程序据此选择指令，例如让模型读文字、写公式或恢复表格。它在训练时见过这些任务和参考答案，所以同一套权重能按要求给出不同形式的结果。</p><div data-widget=\"task-examples\"></div>"
      },
      {
        "title": "表头占了三列，怎样保存这个关系？",
        "body": "<p>样本 08 的第 3 块里，HTML 用 <code>colspan=&quot;3&quot;</code> 表示横跨三列，<code>rowspan=&quot;3&quot;</code> 表示纵跨三行。普通 Markdown 管道表很难表达这种跨度，所以结果文件直接把 HTML 表格嵌入 Markdown。</p><p>不过，直接让语言模型逐字生成冗长的 <code>&lt;tr&gt;&lt;td colspan=&quot;3&quot;&gt;...&lt;/td&gt;&lt;/tr&gt;</code> 既拖慢生成速度、又容易漏写闭合标签。因此训练和内部解码时，论文先让模型输出一种更短的表格速记 <b>OTSL</b>（只用几个简短控制符记录“起新格、延续左格、延续上格、换行”），交付前再无损转成标准 HTML。展开下方抽屉可以一步步动手切换体验转换过程。</p><details class=\"optional-detail\"><summary>动手体验：OTSL 速记 → HTML → 渲染成样本 08 合并表</summary><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" data-caption=\"真实实测图 · 样本 08 · 合并表头\" aria-label=\"放大 样本 08 · 合并表头\"><img src=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" alt=\"样本 08 · 合并表头\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 合并表头</b>　观察横跨三列的表头和纵跨三行的首列。</figcaption></figure><p>OTSL 用控制标记表示网格。用一张两行两列的缩小教学表，跟踪 <code>&lt;fcel&gt;</code> 起始单元格、<code>&lt;lcel&gt;</code> 延续左侧单元格、<code>&lt;nl&gt;</code> 换行，最后把它还原到 HTML。</p><div data-widget=\"table-structure\"></div><p>复杂表格的行列合并由 HTML 的 <code>rowspan</code> 和 <code>colspan</code> 表达，最终可以直接嵌入 Markdown 文件。真实公开产物保留了 HTML，交互里的中间 OTSL 仅用于教学。</p><p><b>贯穿案例 · 样本 08 · 真实输出</b>　查看第 3 块的原始 HTML 和渲染结果，再找出两个合并方向。 <a href=\"#m10\">查看同一页实测产物 →</a></p></details>",
        "anchor": "table-encoding"
      }
    ],
    "example": "",
    "takeaway": "NaViT 按原比例保留细节，2 层 MLP 当视觉到语言的翻译桥，ERNIE-4.5-0.3B 按指令输出四类结构；复杂合并表格通过 OTSL → HTML 保住拓扑，最终直接内嵌在 Markdown 文件中。",
    "talk": "图像先被切成小格，视觉编码器从中提取笔画和位置。投影器像一座翻译桥，把这些数字换成语言模型能接收的表示。最后，语言模型按指令写出公式。",
    "bridge": "回到样本 08 实际跑出的框、顺序和成品，核对刚才学到的每一步。",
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
    "practice": "用样本 08 的公式解释视觉编码器、投影器和语言模型分别做什么。再说清改读表格时要换什么。",
    "slidesData": [
      {
        "n": 7,
        "img": "assets/slides/p07.jpg"
      }
    ],
    "part": "方法",
    "shortTitle": "从图像到公式",
    "pptIs": "P14",
    "pptMl": "P07",
    "slidesIs": [
      {
        "n": 11,
        "title": "图像如何变成语言模型能懂的向量？",
        "cue": "图块先变成一串数字。投影器像翻译桥，把这些数字换成语言模型能接收的表示。最后，语言模型按指令写出公式。",
        "img": "assets/experiment/crops/08_real_mixed_page_b15.jpg"
      },
      {
        "n": 12,
        "title": "同一个模型如何识别不同内容？",
        "cue": "用合并表头说明表格指令决定输出形式。公式用 LaTeX，表格最后交付 HTML。",
        "img": "assets/experiment/crops/08_real_mixed_page_b03.jpg"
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
    "id": "m10",
    "num": "09",
    "part": "方法",
    "shortTitle": "整页解析实测",
    "duration": "约 16 分钟",
    "ppt": "P13",
    "pptIs": "P15、P24",
    "pptMl": "P13",
    "slides": [
      15,
      24
    ],
    "slidesIs": [
      {
        "n": 13,
        "title": "一页文档的完整解析过程",
        "cue": "样本 08 的检测结果有 20 框，最终列表有 17 块。用 #03 和 #15 看识别后怎样交付。",
        "img": "assets/experiment/layout/08_real_mixed_page_order.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 13,
        "img": "assets/slides/p13.jpg"
      }
    ],
    "title": "追踪样本 08：框、合并表头与漏字错例",
    "lead": "回到贯穿案例，用真实布局图、坐标和最终内容核对前面学过的每一步。",
    "goal": "能沿着一张真实文档说出从原图到 JSON/Markdown 的每一步数据形态，能自己读懂预测 JSON 字段，并理解为什么跨栏合并会让 JSON 中某些块内容变空。",
    "sections": [
      {
        "title": "沿真实解析结果走完四步",
        "body": "<figure class=\"teaching-flow\"><ol><li>样本 08 整页</li><li>20 个检测框</li><li>17 个最终区域块</li><li>Markdown 与 JSON</li></ol><figcaption>以下数字取自样本 08 的实际输出。检测框经过后处理后，最终块列表可以更短。</figcaption></figure><p>在查看器里选第 3 块，找跨三列的表头；选第 11 块，看高分检测框里被漏认的人名；再选第 15 块，核对模型忠实还原的 LaTeX。</p><div data-widget=\"real-pipeline\"></div>"
      },
      {
        "title": "怎么判断是哪一步出了错？",
        "body": "<p>拿第 11 块试一次。Table 4 图注的检测框分数高达 0.9695，裁图也完整保留了 <code>Springenberg et al.</code>，最后写出的文字却漏掉了中间两个字母变成 <code>Springberg et al.</code>。这排除了“没框住”，说明定位可信不等于文字零误差。（另：同页第 15 块公式左侧的 <code>x_{l+l}</code> 经查原论文 arXiv:1603.08029 源码本身就是原作者笔误，模型实际忠实还原了原文。）</p><p>再换成样本 01，比较第 9、10 块。右栏开头的文字并进了左栏末段，因此第 10 块为空。判断有没有漏读，要先看看那句话是否出现在合并后的段落里。</p><details class=\"optional-detail\"><summary>从坐标追回原图、读取检测分数与 block_order</summary><p>以后自己跑任何文档解析模型，不能只看漂亮的可视化图，一定要会直接打开它保存的 <code>*_res.json</code>。下面是我们真实产物里最关键的两个列表——注意看清它们<b>到底存了什么、又缺了什么</b>：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>JSON 顶层字段</th><th>存的是哪一阶段结果？</th><th>里面有哪些关键键？</th><th>最容易忽略的真相</th></tr></thead><tbody><tr><td><code>layout_det_res.boxes</code></td><td><b>第一阶段（PP-DocLayoutV2）</b>原始检测输出</td><td><code>cls_id</code>、<code>label</code>、<code>score</code>（检测置信度）、<code>coordinate</code></td><td><b>只有这里有检测置信度 <code>score</code>！</b>过滤阈值按类别配置（本次 PaddleX 中部分类别为 0.4、部分为 0.5），排查时须先读类别再查该类阈值。</td></tr><tr><td><code>parsing_res_list</code></td><td><b>两阶段合并后</b>的最终块列表（含后处理与组装信息）</td><td><code>block_id</code>、<code>block_order</code>、<code>block_label</code>、<code>block_bbox</code>、<code>block_content</code>、<code>group_id</code></td><td><b>当前默认 JSON 不提供 VLM 识别置信度！</b>不能直接指望默认 JSON 告诉你模型对某个字有几成把握。</td></tr><tr><td><code>model_settings</code></td><td>本次运行开关记录</td><td><code>use_layout_detection</code>、<code>use_chart_recognition</code> 等</td><td>复查问题时第一眼查这里（比如确认图表是不是因为开关为 False 才没识别）。</td></tr></tbody></table></div><div class=\"evidence-note\"><span>按类别阈值排查规则</span><b>检测阈值按类别配置（不是全类别统一 0.5）：</b>在本次使用版本的 PaddleX 配置中，PP-DocLayoutV2 的过滤阈值按类别单独设置，部分类别为 0.4，部分类别为 0.5（因此样本 04/05 保留了 score 为 0.407–0.413 的行内公式框）。教学示例或工程排查的正确步骤是：<b>先读取框的类别 <code>label</code> → 再获取该类别实际使用的阈值 → 最后比较 <code>score</code></b>，切勿把某一个示例阈值当成所有类别的统一生产规则。</div><div class=\"evidence-note\"><span>识别置信度边界说明</span><b>VLM 识别置信度与 Token Logprobs 的清晰边界：</b>当前默认 JSON 不提供 VLM 识别置信度，<b>本次实验也没有实现 Token Logprobs 置信度输出</b>。部分底层生成后端可以支持采集 Token Logprobs，但接入前必须核实实际接口是否提供该能力；同时，Token Logprobs 只是生成对数概率，<b>不等于经过校准的识别正确概率</b>，质量复核仍须结合业务字段规则、结构一致性校验和人工抽检。</div><div data-widget=\"output-fields\"></div><p><a href=\"https://github.com/PaddlePaddle/PaddleX/blob/v3.3.12/paddlex/inference/pipelines/paddleocr_vl/result.py\">查看 PaddleX 3.3.12 导出实现</a>。<code>block_id</code> 是最终列表 0 起的索引，网页 <code>#03</code> 是从 1 起的显示编号。<code>block_order</code> 仅给选定类别顺次编号，表格等为 <code>null</code>。</p></details><details class=\"optional-detail\"><summary>跨栏段落合并后，为什么会出现空块？</summary><p>我们在初审全部 8 页原始 JSON 时，曾经吓了一跳：样本 01 的 <code>#10</code>、样本 04 的 <code>#14</code>、样本 05 的 <code>#09</code>，都是标着 <code>text</code> 的正文块，但它们的 <code>block_content</code> 全是空字符串 <code>\"\"</code>！难道是 0.9B 模型随机漏读了？</p><p>顺着坐标一查才恍然大悟：这三个空块<b>全都在右栏最顶部（<code>x ≈ 870</code>）</b>，而且它们的前一块（左栏最底部的正文块）恰好是一句没写完的跨栏长段！翻看 <code>PaddleOCR-VL.yaml</code> 里的配置项 <code>merge_layout_blocks: True</code>，真相大白：<b>后处理程序自动把跨栏续段拼进了左栏末尾的 <code>#09</code> 块里（长度 698 字符，完整收尾于“...major research focus.”），同时把被吸收掉的 <code>#10</code> 内容清空，避免在最终 Markdown 里重复输出同一段话！</b></p><div class=\"evidence-note\"><span>真实排错复盘</span>这个核查过程非常有科研含金量：<b>永远不要只凭 JSON 里某个字段为空就匆忙下“模型漏识”的结论</b>，必须对照相邻块内容和最终 Markdown 交叉核验。</div></details>"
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
    "bridge": "同一页上为什么表头能还原，高分框里的人名却会漏字？先看模型如何从参考答案中学习。",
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
          0,
          1,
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
          2,
          1
        ]
      }
    ],
    "example": "",
    "facts": "RTX 3090 真实落盘 JSON：08_real_mixed_page_res.json / 05_complex_table_main_res.json / 01_dual_column_intro_res.json；官方配置项 merge_layout_blocks: True",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  },
  {
    "id": "m7",
    "num": "10",
    "title": "模型怎样从参考答案学会定位、排序和识别？",
    "ppt": "P14",
    "duration": "约 10 分钟",
    "slides": [
      16
    ],
    "lead": "拿一次漏字错例当训练示例，先区分训练与推理，再区分模型在学的两类任务。",
    "goal": "能分清 VRFM 和 VLM 各自的训练阶段与监督目标，讲清伪标注精修与难例定向合成的思路，并避免把 29M/2.7M 相加或混淆三套“两阶段”。",
    "sections": [
      {
        "title": "把一次漏字变成一道练习题",
        "body": "<p>假设样本 08 第 11 块正确人名是 <code>Springenberg</code>，模型却漏掉了 <code>en</code> 写成 <code>Springberg</code>。训练时，我们把标准答案交给模型对照：给正确答案的概率越低，惩罚就越大，这个惩罚叫<b>损失（Loss）</b>。下面先切换看看概率升高时损失怎么变化：</p><div data-widget=\"training-example\"></div><p>拿上面的模拟数据来说，给正确符号的概率从 <code>0.2</code> 提高到 <code>0.8</code>，单个位置的损失就从 <code>1.609</code> 降到 <code>0.223</code>（负对数惩罚 <code>−ln(p)</code>：猜得越离谱，罚得越重）。</p><p><b>一分钟看懂：参数到底怎么靠梯度一步步改准？（极简单参数教学算例）</b><br>假设模型只有 1 个可学习参数 <code>w</code>，输入是 <code>2</code>，标准答案是 <code>6</code>，模型按 <code>预测 = 2 × w</code> 计算。一开始瞎猜 <code>w = 1</code>，学习率（每步跨多大）设 <code>0.05</code>：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"单参数梯度更新一步手算演示\"><table><thead><tr><th>步骤</th><th>计算式</th><th>结果</th><th>大白话意思</th></tr></thead><tbody><tr><td>1. 前向预测</td><td><code>2 × 1</code></td><td><code>2</code></td><td>离正确答案 6 还差 4</td></tr><tr><td>2. 计算损失</td><td><code>(2 − 6)²</code></td><td><code>16</code></td><td>差得越远，惩罚越大</td></tr><tr><td>3. 计算梯度</td><td><code>4 × (2w − 6)</code></td><td><code>−16</code></td><td>负号说明：把 w 往大调，损失会下降</td></tr><tr><td>4. 更新参数</td><td><code>1 − 0.05 × (−16)</code></td><td><code>1.8</code></td><td>反方向迈一小步，w 从 1 调到 1.8</td></tr><tr><td>5. 再测一次</td><td><code>2 × 1.8</code></td><td><code>3.6</code></td><td>比刚才的 2 明显靠近答案 6</td></tr><tr><td>6. 新的损失</td><td><code>(3.6 − 6)²</code></td><td><code>5.76</code></td><td>只更新一步，损失从 16 骤降到 5.76</td></tr></tbody></table></div><p>真实的 0.9B 模型只是把这 1 个参数 <code>w</code> 换成了 9 亿个参数，把平方误差换成了猜错字符的交叉熵损失 <code>−ln(p)</code>；<b>反向传播</b>就是把损失对每个参数的梯度逐层算出来，交给优化器微调权重。看懂这一步，<b>冻结</b>和<b>推理</b>就立刻通了：冻结检测器，就是前向照常让它画框，但第 4 步更新时跳过它的参数不动；推理处理新页时没有标准答案，所以所有参数固定不动、只跑第 1 步。</p><details class=\"optional-detail\"><summary>可能追问 · 发现这个错字，模型下次会自己改过来吗？</summary><p>不会。推理结束后模型参数仍是原值。想让它学到这类规律，必须收集带正确答案的难例重新训练更新权重，再用没参加训练的留出样本检验；只在结果文件里手动改字，改变的只是这一份文档。</p></details>"
      },
      {
        "title": "两边分别学什么",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>训练对象</th><th>先学什么</th><th>接着练什么</th></tr></thead><tbody><tr><td>布局模块</td><td>用页面标注学习找框和判断类别</td><td>固定检测器参数，只训练排序网络判断谁先读</td></tr><tr><td>区域识别模型</td><td>用 2,900 万图文样本学习图像与文字的对应</td><td>用 270 万条指令样本练习按要求输出文字、表格等</td></tr></tbody></table></div><p>两边各自训练，处理新页面时才通过框、类别和裁图接起来。练排序时把检测器参数固定下来，叫作冻结。检测器照常提供框，排序的错误只用来调整排序网络。</p><p>训练区域识别需要有答案的裁图。论文用现有工具打初稿，较大的模型精修和过滤，再为较难的情况补样本。</p><details class=\"optional-detail\" id=\"training-settings\"><summary>B2 · 冻结、29M 与 2.7M、训练参数</summary><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>训练对象</th><th>阶段 1</th><th>阶段 2</th></tr></thead><tbody><tr><td>VRFM</td><td>RT-DETR 核心从 PP-DocLayout Plus-L 初始化，学习定位与类别</td><td>固定检测核心，训练 Pointer Network。用成对顺序标签与 GCE 计算排序损失</td></tr><tr><td>0.9B 区域识别</td><td>29M 图文样本做预适配，视觉编码器和语言模型用已有权重初始化</td><td>2.7M 指令样本做任务微调，论文 Table 1 两阶段均写 All 可训练</td></tr></tbody></table></div><p>成对排序和生成公式需要不同监督。GCE 是论文用于排序的损失，旨在减轻含噪标签的影响。29M 与 2.7M 是两阶段规模，独立样本总数需要另查重叠状况。</p><details class=\"optional-detail\"><summary>核对 Table 1 的训练设置</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-1.png\" data-caption=\"正文 Table 1 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 1\"><img src=\"assets/paper/table-1.png\" alt=\"正文 Table 1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 1</b>　先看两阶段的训练对象与图块预算，再按需核对学习率、批次和上下文长度。</figcaption></figure><p>论文中的三个阶段划分各有用途：系统推理分布局和识别，VRFM 训练分检测和排序，0.9B 训练分对齐和任务微调。</p></details><p>PP-StructureV3 提供伪标注初稿，较大的 VLM 对照原图精修，再进行过滤。论文还针对手写、旋转表格等弱项补合成样本。训练用到的数据与最后测表现的数据有不同职责。</p><details class=\"optional-detail\"><summary>查看数据构建原图</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s1.png\" data-caption=\"补充材料 Figure S1 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S1\"><img src=\"assets/paper/figure-s1.png\" alt=\"补充材料 Figure S1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S1</b>　图示给出文本数据如何整合来源、自动标注与筛选。</figcaption></figure></details></details>"
      }
    ],
    "example": "",
    "takeaway": "VRFM（先检测后冻结训排序）与 VLM（先 29M 对齐再 2.7M 微调）完全解耦训练，高质量数据来自“伪标注 → 大模型精修 → 幻觉过滤 → 难例定向合成”循环。",
    "talk": "用一次漏字示例解释训练答案和损失。再区分检测核心冻结与 0.9B 两阶段适配。",
    "bridge": "训练让模型学会一项任务。它在没见过的页面上表现如何，还要看独立评测。",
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
          1,
          0,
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
          1,
          2
        ]
      }
    ],
    "practice": "要教模型把漏掉的字母读对，需要给它什么？再说说只训练排序网络时，检测器还做不做事。",
    "slidesData": [
      {
        "n": 8,
        "img": "assets/slides/p08.jpg"
      }
    ],
    "part": "方法",
    "shortTitle": "模型怎么学会",
    "pptIs": "P16",
    "pptMl": "P08",
    "slidesIs": [
      {
        "n": 14,
        "title": "模型如何获得这些能力？",
        "cue": "先区分两个训练对象，再用一次漏字示例讲模型如何从参考答案中学习。",
        "img": null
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
    "num": "11",
    "title": "论文实验分别回答了什么？",
    "ppt": "P15、P16、P17",
    "duration": "约 16 分钟",
    "slides": [
      17,
      18,
      19,
      20,
      21
    ],
    "lead": "一页里只错了一个下标，这一页该得几分？先弄清分数怎么算，再看换一套布局到底改善了什么。",
    "goal": "能讲清实验设计三问、每项指标在查什么错、Table S2 能证明与不能证明的边界，以及为什么 A100 批处理吞吐不能直接类比 RTX 3090 单页耗时。",
    "sections": [
      {
        "title": "漏字、错下标和读乱顺序，各扣在哪里？",
        "body": "<p>按四个按钮比较标注和预测。在样本 08，第 11 块人名漏字影响文字指标（Text Edit），合并表头读错影响表格指标，双栏接错由阅读顺序单独统计。</p><div data-widget=\"metrics\"></div><p>文字看改几个字能改对，公式看符号及位置，表格看内容和结构。先把归一化编辑距离 Text Edit 换成正向分，再平均三项。阅读顺序单独报告。</p><p>例如，参考答案是「区域识别」，模型只写了「区域别」。补一个字就能改对。把这一次修改除以两串中较长的长度 4，得到 0.25，换成百分制就是 75 分。这是单个文本片段的算例。</p><p>用论文 Table 2 展示的分项复算。文字得分为 100 × (1 − 0.035) = 96.5。与公式 90.90、表格 90.48 一起平均，约为 92.63。表中分项精度有限，复算会差约 0.01 分。论文公布的 Overall 为 <b>92.62</b>。</p><details class=\"optional-detail\"><summary>可能追问 · 92.62 能读成 92.62% 的页面都正确吗？</summary><p>一页可能只错一个下标，其他内容仍然得分。如果要知道多少页完全正确，需要把每页单独判为全对或有错，再统计比例。</p></details>"
      },
      {
        "title": "主实验：92.62 是怎样的领先？",
        "body": "<p>OmniDocBench v1.5 有 1,355 页。论文表中，PaddleOCR-VL-L 综合分 92.62，MinerU2.5 为 90.67，Qwen2.5-VL-72B 为 87.02。下面可以切换分项，看看哪些能力拉开了差距。</p><div data-widget=\"results\"></div><p>和 MinerU2.5 比，综合分差 1.95，公式和表格两项都高了约 2 分。阅读顺序 Edit 则是 0.043 和 0.044，差距很小。问哪项改进更明显时，分项比总分更好用。</p><details class=\"optional-detail\"><summary>同一套权重，为什么有 S、M、L 三行？</summary><p>三档使用相同权重，只调整推理时允许的图像像素预算。S 档用了 1,898 个视觉 Token，得分 91.55。L 档用了 2,561 个，得分 92.62。选档时要一起考虑能多保留多少细节和需要多少计算。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-2.png\" data-caption=\"正文 Table 2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 2\"><img src=\"assets/paper/table-2.png\" alt=\"正文 Table 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 2</b>　看底部三行。Text Edit 和阅读顺序越低越好，其余质量分越高越好。</figcaption></figure></details>"
      },
      {
        "title": "为什么模型看得更多了，分数反而更高？",
        "body": "<p>两次都用同一个 0.9B 识别器，只换整套布局模块。先看分数涨了多少，再看送给识别器的视觉位置数（视觉 Token）有什么变化。</p><div data-widget=\"ablation\"></div><p>多看了 214 个视觉 Token，表中得分高了 2.66 分。也许新版找回了之前漏掉的小区域，也可能只是裁图更大。要分清这两种解释，需要把两套框叠回同一页，比较漏检和裁图面积。</p><details class=\"optional-detail\"><summary>查看 Table S2 与进一步追问</summary><p>固定 0.9B 识别器后，替换整套布局方案，得分从 <code>89.96 → 92.62</code>，视觉 Token 从 <code>2347 → 2561</code>。</p><details class=\"optional-detail\"><summary>可能追问 · 排序网络单独贡献了 2.66 分吗？</summary><p>这组实验一次替换了整套布局。若要量化排序的贡献，可以固定检测框、类别、裁图与识别输出，只换排序，再独立比较阅读顺序和最终解析。论文也没有报告 3D-RoPE、GCE 或投影 MLP 的单项消融。</p></details><details class=\"optional-detail\"><summary>查看 Table S2 原表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s2.png\" data-caption=\"补充材料 Table S2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table S2\"><img src=\"assets/paper/table-s2.png\" alt=\"补充材料 Table S2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S2</b>　看固定 0.9B 的两行，再和更换识别器的其他对照区分开。</figcaption></figure></details><p>多出的 Token 可能来自更多或不同尺寸的裁图。找回细小区域需要区域召回与裁片级对照才能验证。</p></details>"
      },
      {
        "title": "效率：先对齐设备与运行方式",
        "body": "<p>吞吐量回答一批任务平均每秒能完成几页。单页延迟回答送进去一页，自己要等多久。单张 A100 用 vLLM 批处理时，多页可同时推进。要估计自己等多久，得看对应设备和运行方式的单页计时。</p><div data-widget=\"efficiency\"></div><p>对比 MinerU2.5，吞吐从 1.0574 升至 1.6192 页/秒，增加约 53.1%。两者平均显存都在 42 GB 左右。</p><details class=\"optional-detail\"><summary>核对服务器和消费级显卡的测量条件</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-7.png\" data-caption=\"正文 Table 7 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 7\"><img src=\"assets/paper/table-7.png\" alt=\"正文 Table 7\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 7</b>　单张 A100、vLLM 0.10.2，论文设置 PDF batch 为 512。显存降低约 46% 的参照是 dots.ocr。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s4.png\" data-caption=\"补充材料 Table S4 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table S4\"><img src=\"assets/paper/table-s4.png\" alt=\"补充材料 Table S4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S4</b>　看不同显卡各自的吞吐和显存，再与本地的单页运行条件对照。</figcaption></figure></details>"
      },
      {
        "title": "整页得分领先，每个局部也都更好吗？",
        "body": "<p>单独给模型一块表格，只看结构时，Table 3 中 PaddleOCR-VL 的 TEDS-S 为 0.9420，低于 MinerU2.5 的 0.9539。这道题直接提供表格裁图，与 Table 2 从整页开始的任务不同。</p><details id=\"paper-extra\" class=\"optional-detail\"><summary>查看元素级结果与原表</summary><p>先看每项实验给模型的输入，再看指标。表格裁图、公式裁图和完整页面的分数各有评测条件。</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>实验表</th><th>测什么</th><th>核心结果与亮/短板</th></tr></thead><tbody><tr><td>Table 3（表格块）</td><td>OmniDocBench-Table-block</td><td>综合 TEDS <b>0.9046</b> 第一；但<b>纯结构 Structural TEDS 0.9420 略低于 MinerU2.5 的 0.9539</b>。</td></tr><tr><td>Table 4（文字块）</td><td>17,148 块、9 类文档</td><td>9 类全部第一或并列第一（学术文献 0.021，最难的是试卷 0.115）。</td></tr><tr><td>Table 5（公式块）</td><td>1,050 张公式裁图</td><td>Overall CDM <b>0.9404</b>（英 0.9773 / 中 0.9035），显著领先 MinerU2.5（0.9187）。</td></tr><tr><td>Table 6（图表块）</td><td>1,801 张内部人工核验图表</td><td>RMS-F1 <b>0.8440</b> > PP-StructureV3（0.8060）> Qwen2.5-VL-72B（0.7300）；<b>MinerU2.5 / dots.ocr / MonkeyOCR 均缺图表解析能力</b>。</td></tr><tr><td>Table S3（多语言）</td><td>10 种代表文字（共支持 109 语种）</td><td>复杂低资源文字优势悬殊：泰卢固语 0.011（竞品 0.758–0.937）、阿拉伯语 0.122、日语 0.086。</td></tr></tbody></table></div><details class=\"optional-detail\"><summary>展开核对 Tables 3–6 与 Table S3 论文原表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-3.png\" data-caption=\"正文 Table 3 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 3\"><img src=\"assets/paper/table-3.png\" alt=\"正文 Table 3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 3</b>　注意 Structural TEDS 一列 MinerU2.5 为 0.9539。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-4.png\" data-caption=\"正文 Table 4 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 4\"><img src=\"assets/paper/table-4.png\" alt=\"正文 Table 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 4</b>　9 类文档文字块编辑距离（越低越好）。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-5.png\" data-caption=\"正文 Table 5 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 5\"><img src=\"assets/paper/table-5.png\" alt=\"正文 Table 5\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 5</b>　1,050 块公式 CDM 对比。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-6.png\" data-caption=\"正文 Table 6 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 6\"><img src=\"assets/paper/table-6.png\" alt=\"正文 Table 6\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 6</b>　1,801 张中英文内部图表基准 RMS-F1。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s3.png\" data-caption=\"补充材料 Table S3 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table S3\"><img src=\"assets/paper/table-s3.png\" alt=\"补充材料 Table S3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S3</b>　10 种代表语种编辑距离对比（越低越好）。</figcaption></figure></details></details>"
      }
    ],
    "example": "",
    "takeaway": "92.62 分领先最强对照 1.95 分且兼顾 109 语种与独有图表能力，但读实验必须守住四条边界：Overall 不含顺序、纯表结构略逊 MinerU2.5、Table S2 不能单独归因排序网络、A100 批处理吞吐不能直接类比本地单页推理。",
    "talk": "按精度、布局对照、效率三个问题读表。说明 92.62 的来源，指出可以独立归因的范围。",
    "bridge": "论文测的是统一基准。接下来换成实际部署问题：3090 处理八页公开文档时交出了什么？",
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
          0,
          2,
          1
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
          1,
          0,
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
          1,
          2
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
          0,
          2,
          1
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
    "part": "论文实验",
    "shortTitle": "论文实验说明什么",
    "pptIs": "P17–P21",
    "pptMl": "P09–P12",
    "slidesIs": [
      {
        "n": 15,
        "title": "怎样评价一份解析结果？",
        "cue": "用文字、公式、表格、阅读顺序各举一种错。前三项组成 Overall。",
        "img": null
      },
      {
        "n": 16,
        "title": "主实验与布局模块对照",
        "cue": "为什么换了布局以后，模型多看了 214 个视觉 Token，分数还高了 2.66？也许它看到了过去漏掉的区域。要验证这一点，还需逐框对照。",
        "img": "assets/paper/table-2.png"
      },
      {
        "n": 17,
        "title": "效率与部署成本",
        "cue": "说出 1.62 与 1.06 的比较条件。再转场到另一项问题：3090 原生单页能否跑通？",
        "img": null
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
    "id": "m11",
    "num": "12",
    "part": "实测与收束",
    "shortTitle": "同页输出对照",
    "duration": "约 16 分钟",
    "ppt": "P18",
    "pptIs": "P23",
    "pptMl": "P13",
    "slides": [
      23
    ],
    "slidesIs": [
      {
        "n": 18,
        "title": "RTX 3090 实测与普通 OCR 对照",
        "cue": "对着样本 05 比较文字行与带合并关系的表格，再交代八页计时的范围。",
        "img": "assets/experiment/crops/05_complex_table_main_b06.jpg"
      }
    ],
    "slidesMl": [
      {
        "n": 13,
        "img": "assets/slides/p13.jpg"
      }
    ],
    "title": "本地实测：同一页，普通 OCR 和文档解析交付什么？",
    "lead": "先对照样本 05 的合并表头，再用八页实测解释部署开销和现有证据。",
    "goal": "能区分初始化、预热、单页耗时与峰值显存，用 8 页散点图讲清耗时是多因素共同作用的结果，并说透普通 OCR 与文档解析的任务边界。",
    "sections": [
      {
        "title": "同一张表，谁能把数字放回表头下？",
        "body": "<p>样本 05 上，PP-OCRv5 在 1.27 秒交付 298 条文字行；VL v1 在约 26.50 秒交付带合并关系的表格等整页内容。试着找出 Pipeline Tools 管哪三行。在文字行中找出这个名字，再顺着另一份结果里的合并格读出三种方法。</p><div data-widget=\"ocr-compare\"></div><details class=\"optional-detail\"><summary>可能追问 · 该怎样公平比较两条路线的速度？</summary><p>先约定相同的交付目标。如果都要还原表格，就让文字行方案也完成单元格定位和行列重建，再在同一设备上测端到端耗时和结构质量。</p></details>"
      },
      {
        "title": "八页跑通，耗时还受什么影响？",
        "body": "<p>RTX 3090 原生推理的八页均值为 16.129 秒，采样显存峰值为 5764 MiB。样本 07 输出字符少于 04，却用了更久。八页没有人工标注，记录可以用来核对输出与部署开销。</p><details class=\"optional-detail\"><summary>比较字符数量、区域数和单页耗时</summary><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>指标</th><th>实测</th><th>口径</th></tr></thead><tbody><tr><td>初始化</td><td>1.725 s</td><td>权重已在本地缓存</td></tr><tr><td>首帧预热</td><td>13.617 s</td><td>单独记录，稳态均值另算</td></tr><tr><td>单页端到端</td><td>8.604–26.498 s，均值 16.129 s</td><td>RTX 3090，原生 Paddle，本地 batch=1</td></tr><tr><td>显存采样峰值</td><td>5764 MiB，约 5.63 GiB</td><td>每 0.1 秒采样；采样值可能错过瞬时峰值</td></tr></tbody></table></div><div data-widget=\"latency-scatter\"></div><p>样本 07 输出 5,710 字符、27 个非空后处理块，耗时 23.477 秒。样本 04 输出 6,550 字符、20 块，耗时 16.386 秒。字符量单独解释不了这个反例。非空块来自最终产物，不能当作 VLM 调用计数。</p><details class=\"optional-detail\"><summary>看这 8 页的相关性与敏感性</summary><p>字符量与页耗时 Pearson r=0.828，非空块数与页耗时 r=0.400。暂去掉最长的样本 05，两者分别变成 0.699 和 0.848。八页样本很容易受单页影响。逐阶段计时、实际输入/生成 Token 和调度记录能帮助区分开销。</p></details><details class=\"optional-detail\"><summary>可能追问 · 怎样验证区域数的影响？</summary><p>固定硬件、后端、区域尺寸与生成设置，改变送入识别器的区域数，同时记录实际调用、视觉前向和解码时间。另做固定区域数的长度对照。</p></details></details><p><a href=\"#m9\">B4 · 查看环境与完整实测</a></p>"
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
    "bridge": "最后挑一个成功例和一个失败例。结论要能指回具体页面和输出。",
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
          1,
          0,
          2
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
          0,
          1,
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
    "num": "13",
    "part": "实测与收束",
    "shortTitle": "错例、总结与答辩",
    "duration": "约 16 分钟",
    "ppt": "P19、P20",
    "pptIs": "P24–P25",
    "pptMl": "P14",
    "slides": [
      24,
      25
    ],
    "slidesIs": [
      {
        "n": 19,
        "title": "一处成功的还原与一个漏认的人名",
        "cue": "指出第 11 块把 Springenberg 漏认成了 Springberg（检测分高达 0.9695），说明检测高分不保证文字认对；并补充第 15 块公式的 x_{l+l} 经核对原论文源码本身如此。",
        "img": "assets/experiment/crops/08_real_mixed_page_b11.jpg"
      },
      {
        "n": 20,
        "title": "论文贡献、局限与个人研究启发",
        "cue": "回到包装上的生产日期。先快速找到字符行，再保留长宽比细读，看看最容易认错的字符能否读得更准。能否跟上产线，还得实测。",
        "img": null
      }
    ],
    "slidesMl": [
      {
        "n": 14,
        "img": "assets/slides/p14.jpg"
      }
    ],
    "title": "从一个漏认的人名，讲清方法的价值与局限",
    "lead": "同一套流程能还原合并表头，也会在高分框里漏掉英文人名字母。先核对原论文真值，再决定该追问哪个阶段。",
    "goal": "能严谨复盘经原论文源码核验的真实错误、讲清论文原版/本地实测/v1.5 三方条件差异、合理评估向工业喷码与档案系统的迁移边界，并独立应对 8 道高频实验答辩追问。",
    "sections": [
      {
        "title": "同一页上的成功与失败",
        "body": "<div data-widget=\"formula-evidence\"></div><p>第 3 块表格保留了合并关系，第 11 块图注在检测分高达 0.9695 的前提下仍漏认了 <code>Springenberg</code> 中的 <code>en</code>。排查原因时先回到原论文确认真值（比如同页第 15 块 <code>x_{l+l}</code> 实为原论文笔误），再检查裁片与识别条件。</p><details class=\"optional-detail\"><summary>在真实错例里练一次排查</summary><p>先比较样本 08 第 11 块图注与实际输出，再走一次反向检查：先核原论文真值与检测框，再查输入分辨率和生成过程。复述时要带上已知信息和缺失证据。</p><div data-widget=\"error-inspector\"></div></details>"
      },
      {
        "title": "把结论接回开场",
        "body": "<p>本文让小型模型集中精力细读有内容的区域。在论文基准上，这套布局加区域识别的方案兼顾了效果与效率。它也依赖前一步框得准、排得好。</p><p>回到喷码。假如反光让生产日期里的 8 看起来像 3，我会先快速找出字符行，保留它原本的长宽比，再把分辨率留给那几笔容易看错的地方。是否值得这样做，要一起测易混字符的错误率和每张图的处理时间。</p><details class=\"optional-detail\"><summary>可能追问 · 如果把解析结果接入知识库，怎样核查一条回答？</summary><p>保留页码、区域坐标和原图。搜到一个数值时，把它的合并表头和行名一起取回，再按坐标定位到扫描件。如果表格跨页，还要先确认两页的列名和列顺序能对上。</p></details><details class=\"optional-detail\"><summary>论文 v1、后续版本与实测版本</summary><p>先对准论文和本地分别跑了什么。表中的 v1.5 是 2026 年 1 月引入多边形定位的历史节点。按 2026-12-16 核对的<a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0\">官方发布</a>，PaddleOCR 3.8.0 默认产线为 VL-1.8，其主报告使用 OmniDocBench v1.6。分数比较需要先对齐评测集版本。</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>对比维度</th><th>CVPR 2026 论文原版（v1 评测）</th><th>本次 RTX 3090 本地实测</th><th>历史节点 · PaddleOCR-VL-1.5</th></tr></thead><tbody><tr><td>布局检测与排序</td><td>论文称 VRFM（RT-DETR 矩形框 + 6 层 Pointer Network）</td><td>官方 v1 组件 <code>PP-DocLayoutV2</code>（与论文 v1 对应）</td><td>升级为 <code>PP-DocLayoutV3</code>（多边形实例分割，抗弯曲拍屏）</td></tr><tr><td>识别 VLM 权重</td><td>PaddleOCR-VL-0.9B（S/M/L 三档同权重）</td><td>官方 BOS 发布版 <code>PaddleOCR-VL-0.9B</code>（SHA256 <code>3085f104...</code>）</td><td>同为 0.9B 架构，强化畸变/印章/跨页能力</td></tr><tr><td>输入像素预算</td><td>L 档单区 <code>[3,136, 627,200]</code></td><td>官方默认 <code>[147,384, 2,822,400]</code>（<b>与论文 L 档不同</b>）</td><td>按新版官方配置自适应</td></tr><tr><td>图表识别开关</td><td>Table 6 单独启用评测（RMS-F1 0.8440）</td><td>保持官方默认 <code>use_chart_recognition=False</code>（仅裁图）</td><td>支持启用图表识别 + 新增印章与 Text Spotting</td></tr><tr><td>运行硬件与后端</td><td>A100 + vLLM 0.10.2 + batch 512（1.6192 p/s）</td><td>RTX 3090 + Paddle 原生 <code>batch=1</code>（均值 16.13 s/页）</td><td>同样需配 vLLM/SGLang 发挥高吞吐</td></tr><tr><td>实验结论边界</td><td>1,355 页带 GT 正式评测，Overall <b>92.62</b></td><td><b>8 页无人工 GT 推理验证</b>（跑通≠高准确率，不自算精度）</td><td>OmniDocBench v1.5 提升至 94.5%</td></tr></tbody></table></div><details class=\"optional-detail\"><summary>可展开进阶：为什么官方后来要从 v1 升级到 v1.5？</summary><p>正因为原版 v1（PP-DocLayoutV2）输出的是水平矩形框，遇到手机斜拍、书页装订弯曲、倾斜红章或跨页断开的表格时，矩形框容易夹进多余背景或把弯曲行切坏。后续 v1.5 换上多边形实例分割的 PP-DocLayoutV3，并新增跨页表格/段落衔接，本质上就是在修补我们刚刚讨论的“上游裁剪决定下游上限”这条架构短板。</p></details></details>"
      },
      {
        "title": "20 分钟汇报路线",
        "body": "<ol class=\"handoff-list\"><li><a href=\"#m0a\"><b>开场与问题</b></a><span class=\"talk-time\">0–4 分钟 · P01–P06</span><p>为什么认完字，还是读不回一页论文？</p></li><li><a href=\"#m3\"><b>方法</b></a><span class=\"talk-time\">4–12 分钟 · P07–P14</span><p>沿一块表格，从找框走到拼回整页。</p></li><li><a href=\"#m8\"><b>论文实验</b></a><span class=\"talk-time\">12–16 分钟 · P15–P17</span><p>分别回答分数、布局对照和速度能说明什么。</p></li><li><a href=\"#m11\"><b>实测与收束</b></a><span class=\"talk-time\">16–20 分钟 · P18–P20</span><p>对照同页输出，用一个漏认人名交代局限。</p></li></ol><details class=\"optional-detail\"><summary>四张隐藏备用页对应的知识点</summary><ul><li><a href=\"#reading-order-math\">B1 · 阅读顺序的计算细节</a></li><li><a href=\"#training-settings\">B2 · 训练超参数与数据规模</a></li><li><a href=\"#paper-extra\">B3 · 分辨率预算与补充实验</a></li><li><a href=\"#m9\">B4 · 3090 配置与完整八页数据</a></li></ul></details>",
        "anchor": "report-plan"
      },
      {
        "title": "用追问和陌生文档检验理解",
        "body": "<details class=\"optional-detail\"><summary>练习台下可能问的 8 个问题</summary><p>选一道问题，先写下观察及证据，再给出一项能检验原因的操作。最后展开参考答案。</p><div data-widget=\"defense-trainer\"></div></details>"
      }
    ],
    "takeaway": "把论文原版、本地实测与 v1.5 版本边界厘清，学会对真实错例做“观察与假设分离”的逆向排查，再把粗到细思路理性迁移到工业喷码与真实智能信息系统，这篇论文才算真正学成自己的能力。",
    "talk": "先指出第 11 块高分框里漏认的 Springenberg，再说明检测分高不等于文字认对，最后把两阶段资源分配接回工业喷码。",
    "practice": "合上网页，用 90 秒完成一次完整收尾复述：讲清你的 3090 实测范围与边界、一个真实成功案例、一个真实错例及待查根因，以及对工业喷码或档案系统的两条启发。",
    "refs": [
      "本次 RTX 3090 实测样本 01/04/05/08 原始 JSON 与局部裁图",
      "CVPR 2026 正文 Fig. 3 与 PaddleOCR-VL-1.5 公开演进说明"
    ],
    "rehearsalRubric": [
      "能举出至少 1 个经原论文核验的真实错例（如样本 08 第 11 块 Springenberg→Springberg 或样本 04 花体 LaTeX 漏字）且不武断下单一根因结论。",
      "能清晰区分 CVPR 论文原版、本次本地实测（含像素预算/默认关闭图表/原生 batch=1）与 v1.5。",
      "能说清为什么 8 页跑通不等于高准确率、无 GT 不能算 92.62。",
      "能理性分析工业喷码项目“哪些思想能迁移、为什么不能照搬 0.9B 跑产线在线”。",
      "能说出法律卷宗/档案系统除单页解析外，还需补跨页合并、弯曲去畸变与识别置信度复核。"
    ],
    "bridge": "换一页没见过的文档，把找框、排序、识别、重建这四步自己走一遍。",
    "quiz": [
      {
        "q": "在样本 08 第 11 块的实测中，检测框分数高达 0.9695，但模型仍把 Springenberg 漏认成了 Springberg。在没有额外中间消融的情况下，最严谨的科研表述是？",
        "opts": [
          "这 100% 证明是 NaViT 视觉编码器分辨率不够造成的",
          "经原论文核验确认为高分框内漏字错误，说明检测置信度不能代表文字识别正确；至于根因偏向裁图缩放还是解码先验，需进一步做受控对照验证",
          "说明整个 0.9B 模型的英文文本识别能力不可用"
        ],
        "a": 1,
        "why": "严格区分“经一手来源核验的错误观察”与“待验证的根因推测”是做模型错误分析的基本功；同时也印证了上游检测高分不等于下游字符零误差。",
        "wrongReasons": [
          "未做不同分辨率对比或裁剪检查前，不能武断归因于单一子模块。",
          "",
          "同页其余正文与复杂表格大多还原正确，单处人名漏字不代表整体不可用。"
        ],
        "displayOrder": [
          0,
          2,
          1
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
          1,
          0,
          2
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
        "prompt": "以跨栏表格为例，写出检测、排序和区域识别各应交出什么（对照你在 整页解析实测 看到的真实 JSON 字段）。",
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
        "prompt": "最终 Markdown 里整张表格都不见了，结合 整页解析实测 的 JSON 结构，你会按什么顺序排查中间产物？",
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
        "answer": "可按四段收束：① 独立 Conda 隔离环境（Paddle 3.2.1 + PaddleOCR 3.3.2 + NumPy 1.26.4，切 BOS 源），经 YAML 与权重哈希确认原版 PP-DocLayoutV2 + 0.9B；② 8 页公开文档全部跑通，峰值显存 5.6 GB，原生均值 16.1 秒，输出长度和非空块数是可能的影响因素，需分阶段计时验证；③ 同页对比 PP-OCRv5（1.27s 碎文本 vs 26.5s 25×10 HTML 合并表）点出任务差异；④ 主动亮出经原论文核验的样本 08 第 11 块人名漏字（Springenberg→Springberg，检测分 0.9695）、样本 04 LaTeX 花体漏字和默认关图表的边界，严守“小样本推理验证、无 GT 不算精度”的口径。",
        "review": [
          "m11",
          "回看 8 页实测与对照"
        ]
      }
    ],
    "example": "",
    "facts": "本次 RTX 3090 实测样本 01/04/05/08 原始 JSON 与局部裁图；CVPR 2026 正文 Fig. 3 与 PaddleOCR-VL-1.5 公开演进说明",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。"
  },
  {
    "id": "m9",
    "num": "14",
    "title": "B4 · 实测数据与复现环境",
    "ppt": "备用 B4",
    "duration": "约 15 分钟",
    "slides": [
      22
    ],
    "lead": "被问到这八页是怎么跑的时，用这里的配置与原始记录回答。",
    "goal": "能用大白话讲清 Conda 隔离环境、驱动/框架/权重各自管什么、如何确认跑的是论文原版 v1 且真用了 GPU，并复盘本次遇到的三个真实环境坑。",
    "sections": [
      {
        "title": "八页实测与运行条件",
        "body": "<p>这里使用 RTX 3090 和论文原版 v1 组件，采用 Paddle 原生后端逐页推理。下面可以查看每页的输入、输出与计时。</p><div data-widget=\"exp-gallery\"></div>"
      },
      {
        "title": "复现细节",
        "body": "<details class=\"optional-detail\"><summary>范围与目的</summary><p>在课堂汇报里，最容易显得虚的是“全程只念论文表格”。自己把模型跑通至少有三层真实价值：① 验证论文原版流水线在消费级单卡上到底能不能跑、吃多少显存、一页要等多久；② 亲眼看到原始 JSON 和 Markdown 输出长什么样，而不是只看论文挑出来的漂亮样例；③ 亲手抓出模型在真实页面上的失败边界，上台回答老师追问才硬气。</p><p>同时我们必须<b>先划清实验边界</b>：本次在单张 RTX 3090 上，使用官方发布的原版 v1 权重，对 <b>8 页覆盖 5 类典型版面的公开文档</b>（全部来自公开论文页面，不含任何内部业务数据）运行完整推理，并增加普通文字识别模型 <b>PP-OCRv5</b> 作同页对照。这属于<b>原版模型小样本推理验证</b>，<b>不是</b>重新训练模型，也<b>没有</b>人工标注真值（GT），因此不宣称复现论文的 92.62 精度分。</p></details><details class=\"optional-detail\"><summary>查看本地软件栈</summary><p>很多同学一配深度学习环境就头大，其实把每一层的分工想成“盖房子”，就一点不神秘了：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>层级</th><th>本次实测版本（脱敏记录）</th><th>用大白话讲它在干嘛</th><th>怎么确认它装对了？</th></tr></thead><tbody><tr><td>GPU 显卡与驱动</td><td>RTX 3090（24 GB）· 驱动 550.163.01</td><td>干重活的算力车间；驱动负责让系统认出显卡，支持最高 CUDA 12.4。</td><td>终端敲 <code>nvidia-smi</code> 能看到 RTX 3090 和 24576 MiB 显存。</td></tr><tr><td>独立 Conda 环境</td><td>新建隔离环境 · Python 3.11.16</td><td>给自己单独隔出一间实验室，装删包绝不会把师兄师姐正在跑的旧环境弄坏。</td><td>敲 <code>which python</code> 指向自己的新环境目录，而非系统或他人环境。</td></tr><tr><td>深度学习框架</td><td>PaddlePaddle-GPU 3.2.1（cu118）</td><td>把矩阵乘法和神经网络送进显卡算的底层引擎（CUDA 12.4 驱动向下兼容 cu118）。</td><td>Python 里 <code>paddle.is_compiled_with_cuda()</code> 返回 <code>True</code>。</td></tr><tr><td>流水线与上层 API</td><td>PaddleX 3.3.12 + PaddleOCR 3.3.2</td><td>把“加载布局模型 → 裁图 → 调 0.9B 识别 → 拼 Markdown”串好的管家。</td><td>查 <code>PaddleOCR-VL.yaml</code> 确认默认加载原版两阶段组件。</td></tr><tr><td>模型权重文件</td><td>PP-DocLayoutV2 + PaddleOCR-VL-0.9B</td><td>真正学过海量文档的“大脑参数”，代码只是骨架，权重才是本领。</td><td>核对本地缓存目录里的文件体积与 SHA256 指纹，确认完整无损。</td></tr></tbody></table></div></details><details class=\"optional-detail\"><summary>三、如何证明跑的是论文原版 v1，而不是最新版默认 Pipeline？</summary><p>按 2026-12-16 核对的官方说明，<a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0\">PaddleOCR 3.8.0</a> 默认加载 PaddleOCR-VL-1.8。复核论文 v1 时，应确认实际加载的布局组件、识别权重和配置。</p><p>我们用了三道实证把版本锁死在论文原版 v1：① 锁定 <code>paddleocr==3.3.2</code> 与 <code>paddlex==3.3.12</code>（该发布线默认配置即为原版 v1）；② 实际检查配置 <code>configs/pipelines/PaddleOCR-VL.yaml</code>，确认布局模块为 <code>PP-DocLayoutV2</code>、识别模块为 <code>PaddleOCR-VL-0.9B</code>；③ 记录实际下载并加载的权重文件体积与 SHA256 哈希前 16 位：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>模块角色</th><th>官方模型名</th><th>核心权重文件</th><th>实测体积</th><th>SHA256（前 16 位）</th></tr></thead><tbody><tr><td>粗阶段布局与排序（对应论文 VRFM）</td><td>PP-DocLayoutV2</td><td>inference.pdiparams</td><td>202.34 MB</td><td><code>45404a84c9fdf91d</code></td></tr><tr><td>细阶段视觉语言识别</td><td>PaddleOCR-VL-0.9B</td><td>model.safetensors</td><td>1,828.44 MB</td><td><code>3085f1042e184f68</code></td></tr><tr><td>普通 OCR 基线对照（无版面/表格模块）</td><td>PP-OCRv5_server_det/rec</td><td>官方本地缓存</td><td>—</td><td>官方默认缓存</td></tr></tbody></table></div><div class=\"evidence-note\"><span>原始配置实证</span><b>核验细节（加分发现）：</b>检查已下载的 <code>PaddleOCR-VL/preprocessor_config.json</code> 发现，官方发布权重默认 <code>min_pixels = 147,384</code>、<code>max_pixels = 2,822,400</code>，与 CVPR 论文评测 L 档的 <code>[3,136, 627,200]</code> 并不完全相同。正因为亲手查了配置文件，我们才如实标明这是“原版模型默认推理验证”，而不夸大成“严格对齐论文 L 档评测”。</div></details><details class=\"optional-detail\"><summary>查看三次排障和判断依据</summary><p>实验室复现很少一路顺风。下面这 3 个都是本次真实遇到的报错，记住排查思路，以后换任何论文都用得上：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>真实报错现象</th><th>为什么会这样？</th><th>怎么解决的？</th><th>可迁移的通用习惯</th></tr></thead><tbody><tr><td><b>坑 1：</b>复用已有 Paddle 3.0.0 环境加载 <code>PP-DocLayoutV2</code> 报错 <code>Type of attribute: strides is not right</code></td><td>新发布的 PIR 静态图模型使用了新版算子属性格式，旧版 Paddle 3.0.0 不认识。</td><td><b>绝不改动已有旧环境</b>，新建独立 Python 3.11 Conda 环境，安装 <code>paddlepaddle-gpu==3.2.1</code>。</td><td>遇算子/序列化报错先看框架版本下限；多人共用服务器永远先建隔离环境。</td></tr><tr><td><b>坑 2：</b>下载权重一直卡住不动，终端没报错也没进度</td><td>跳过源检测后程序默认连向 HuggingFace，服务器直连海外节点卡在 TCP 握手（<code>SYN-SENT</code>）。</td><td>显式指定环境变量 <code>PADDLE_PDX_MODEL_SOURCE=BOS</code>，切回国内百度对象存储官方源高速拉取。</td><td>下载卡死时用网络状态检查确认连向哪个地址，优先切官方国内镜像源。</td></tr><tr><td><b>坑 3：</b>权重加载成功，首帧推理报错 <code>only 0-dimensional arrays can be converted to Python scalars</code></td><td>环境里装了较新的 <code>numpy 2.4.6</code>，移除了对 1 维单元素数组的隐式标量转换，与 PaddleX 3.3.12 冲突。</td><td>在隔离环境里把 NumPy 降级到兼容版本 <code>numpy==1.26.4</code>，全部 8 页一次跑通。</td><td>看到数组转标量/废弃 API 报错，第一时间查 <code>numpy.__version__</code> 是否误升 2.x。</td></tr></tbody></table></div></details><details class=\"optional-detail\"><summary>五、核心代码只有 10 行 + 如何确认程序真在用 GPU？</summary><p>别被庞大的仓库吓到，自己动手跑通一页文档并保存全部产物，核心代码其实只有下面这几行。你可以展开直接复制到实验室服务器上亲手跑一遍：</p><details class=\"optional-detail\"><summary>展开：2 分钟亲手跑通命令与 10 行核心代码（可复制）</summary><div class=\"code-card\"><div class=\"code-head\"><span>终端准备与环境自检命令</span><button type=\"button\" class=\"copy-code-btn\" data-copy-code>复制</button></div><pre class=\"code-body\"><code class=\"bash\"># 1. 激活隔离环境并锁定国内官方源\nconda activate &lt;你的隔离环境名&gt;\nexport PADDLE_PDX_MODEL_SOURCE=BOS\nexport PADDLE_PDX_DISABLE_MODEL_SOURCE_CHECK=True\n\n# 2. 一行命令确认 GPU 与环境可用\npython -c \"import paddle, paddleocr, numpy; print(paddle.__version__, paddle.is_compiled_with_cuda(), paddleocr.__version__, numpy.__version__)\"</code></pre></div><div class=\"code-card\"><div class=\"code-head\"><span>最小可运行推理代码（10 行核心）</span><button type=\"button\" class=\"copy-code-btn\" data-copy-code>复制</button></div><pre class=\"code-body\"><code class=\"python\">from paddleocr import PaddleOCRVL\n\n# 实例化原版 v1 流水线（关闭无需的旋转分类与曲面去畸变，聚焦核心两阶段）\npipeline = PaddleOCRVL(\n    use_doc_orientation_classify=False,\n    use_doc_unwarping=False,\n    use_layout_detection=True,   # 开启粗阶段 PP-DocLayoutV2\n    use_chart_recognition=False, # 本次推理关闭图表转数据表\n    device=\"gpu:0\",\n)\n\n# 对一页文档执行完整解析并保存可视化图、JSON 与 Markdown\nres = list(pipeline.predict(\"samples/08_real_mixed_page.png\"))[0]\nres.save_to_img(\"out\")       # 布局检测框图 + 阅读顺序连线图\nres.save_to_json(\"out\")      # 每块的 bbox、类别、顺序与内容\nres.save_to_markdown(\"out\")  # 可直接阅读或导入知识库的 Markdown</code></pre></div></details><p><b>怎么确认它真在用 RTX 3090，而不是偷偷回退到 CPU？</b>看三处实证就够了：① 启动日志打印 <code>cuda: True</code> 与 <code>gpu_cnt: 1</code>；② 推理期间另开终端跑 <code>nvidia-smi</code>，会看到 GPU 显存占用从空闲约 700 MiB 跃升到 <b>5,528–5,764 MiB</b>（纯 CPU 推理显存不会涨）；③ 单页耗时约 9–26 秒（如果 0.9B VLM 掉到 CPU 跑，一页往往需要几分钟以上）。</p></details><details class=\"optional-detail\"><summary>六、顺手算一笔时间账：为什么这次选 8 页而不是盲目跑 1,355 页？</summary><p>我们用本地实测的原生均值 <b>16.1 秒/页</b> 填进下面估算器就会发现：在原生单页（<code>batch_size=1</code>、未搭 vLLM 服务）模式下，跑完 OmniDocBench v1.5 全量 1,355 页纯推理就要 <b>6 个多小时</b>，且还需另配官方评测环境与 XeLaTeX 算公式 CDM。因此针对课程汇报，优先用 8 页覆盖 5 类典型版面的公开文档跑通整套流程、留全证据并做普通 OCR 对照，是最务实的科研策略。</p><div data-widget=\"reproduction\" data-default-sec=\"16.1\"></div></details>"
      }
    ],
    "example": "",
    "takeaway": "复现论文最值钱的不是最后那一行跑通命令，而是隔离环境、锁定原版架构与权重哈希、定位框架/网络/NumPy 冲突，以及用显存和日志证明 GPU 真在干活的整套工程习惯。",
    "talk": "讲清 3090、环境版本、原版组件与 8 页样本范围。把排障留作追问材料。",
    "bridge": "回到同页对照，试着说清两种运行结果各自适合哪些任务。",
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
    "part": "备用",
    "shortTitle": "实测环境与复现细节",
    "pptIs": "P22",
    "pptMl": "P13",
    "slidesIs": [],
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
  }
];
const BACKUP_PAGES = [
  [
    "B1",
    "阅读顺序的计算细节",
    "#reading-order-math"
  ],
  [
    "B2",
    "训练超参数与数据规模",
    "#training-settings"
  ],
  [
    "B3",
    "分辨率预算与补充实验",
    "#paper-extra"
  ],
  [
    "B4",
    "3090 配置与完整八页数据",
    "#m9"
  ]
];

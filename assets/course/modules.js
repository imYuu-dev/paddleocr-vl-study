/* Refactored 6-chapter (15 core units) + 5 independent appendix course data.
 * Legacy module IDs and verified paper / RTX 3090 facts stay intact. */
const modules = [
  {
    "id": "m0a",
    "num": "01",
    "part": "第一章 · 研究背景",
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
        "title": "沿着论文标题第一行看懂普通 OCR 三步",
        "body": "<p>无论是工厂包装上的生产日期喷码，还是论文页顶的英文标题，普通光学字符识别（OCR）都要拆成先后两件不同的事：先由<b>文本检测</b>画框回答「字在哪里」，再把框里的区域裁成单行小图，交给<b>文本识别</b>把像素翻译成可复制的字符串。</p><div data-widget=\"ocr-line\"></div><p>留意最后一步的输出：即使绿框已经完整框住标题，识别结果里依然可能在一个英文单词中间多出一个空格。因此排查文字错误时，顺序永远是先看裁图有没有切掉笔画，再核对识别模型输出的字符串。</p>"
      },
      {
        "title": "一页有几十行，直接把单行 OCR 拼起来行吗？",
        "body": "<p>如果一整页里既有左右双栏正文，又夹着横跨两栏的表格和数学公式，简单把几十行单行识别结果按从上到下拼在一起，左右两栏的句子就会彼此插队、表头和数值也会脱钩。要真正恢复整页文档，机器除了认对字，还必须看懂版面结构和阅读顺序。</p><details class=\"optional-detail\"><summary>延伸背景：OCR 怎样从单字、单行走向整页理解？</summary><p>早期规则清晰的印刷字可以先切成单个字符逐个比对；字体变杂、字距贴近后，单字切分很容易失误，深度学习时代便转向「先检出行框、再整行识别」。进入复杂学术论文、财报和卷宗后，单行文本已不够用，于是演进出多模块版面流水线以及结合图像与语言的视觉语言模型（VLM）。</p></details>"
      }
    ],
    "takeaway": "普通 OCR 由「文本检测找框 → 裁剪单行 → 文本识别读字」组成，只交付零散文本行；一旦进入双栏、公式和表格混排的整页文档，只认对字远远不够。",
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
    "bridge": "下一节看真实论文页（样本 08）：哪怕所有字符全都认对了，缺少结构和顺序时究竟会读错什么？",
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
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "kind": "core",
    "chapterId": "ch1",
    "question": "机器拿到一张带文字的图片后，具体分哪几步才能把像素变成可复制的字符？",
    "contextBridge": "本节是全课起点，无需计算机视觉或大模型基础：从最熟悉的单行文字识别出发，建立「找位置」与「认字符」的分工概念。"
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
        "title": "沿着真实样本 08 看清「内容、结构、阅读顺序」的差异",
        "body": "<p>切换下方真实样本 08 的两处局部，亲眼观察为什么只把字抄下来远远不够：看表格里的 <code>RiR</code>，人眼会自动往左找行名、往上找横跨三列的表头；看公式里的第一个 <code>x</code>，人眼能一眼分清右下角是下标而非并列字母。</p><div data-widget=\"case-spread\"></div><p>把整页图片变成保留完整内容与版面关系的机读结果，叫作<b>文档解析（Document Parsing）</b>。它必须同时交出三层信息：① <b>文本内容</b>（每个字和符号是什么）；② <b>布局结构</b>（表格哪个表头跨三列、公式谁在下标）；③ <b>阅读顺序</b>（双栏正文该先读完左栏再跳右栏）。在知识库检索（RAG）场景里，系统通常会同时交付方便阅读切块的 <b>Markdown</b> 和带每块坐标、类别的 <b>JSON</b>，方便程序按坐标回到原图溯源。</p>"
      },
      {
        "title": "三类主流文档解析路线对比：为什么需要「由粗到细」？",
        "body": "<p>论文 §1–2 把现有的文档解析方法归纳为三条典型路线（Pipeline 指把多个专用小模型串成流水线；VLM 指同时能看图和按指令生成文本的视觉语言模型）。下面直接对照它们的做法与瓶颈：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"三类文档解析技术路线对比\"><table><thead><tr><th>技术路线</th><th>核心做法</th><th>代表方案</th><th>论文指出的主要瓶颈</th></tr></thead><tbody><tr><td>传统多模块 Pipeline</td><td>先做版面检测，再分别调用文字、表格、公式等独立小模型，最后靠规则拼装。</td><td>PP-StructureV3、早期规则串联</td><td>链路长、模块割裂；上游一旦漏框或裁歪，误差会一路传到最终结果。</td></tr><tr><td>通用视觉大模型（通用 VLM）</td><td>直接把整页高清图片喂给大参数多模态模型，让模型一口气读出整页内容。</td><td>GPT-4o、Qwen2.5-VL-72B</td><td>整页高清视觉输入开销极大；参数动辄数十亿至百亿，密集页容易乱序或凭空编字（幻觉）。</td></tr><tr><td>专用文档 VLM</td><td>针对文档场景专门训练视觉语言模型，有的整页自回归生成，有的先定位再识别。</td><td>Nougat、dots.ocr、MinerU2.5、<b>PaddleOCR-VL</b></td><td>若整页一口气生成，长输出延迟高；若直接让语言模型写框坐标，密集复杂页容易把框写偏。</td></tr></tbody></table></div><p>对照这三类瓶颈，本文提出一个直截了当的工程解法：<b>先用轻量专门模块在整页上找准有效区域并排好顺序，再把紧凑的 0.9B 视觉语言模型集中用在这些裁出的有效区域上细读</b>——这就是论文标题里的 <b>Coarse-to-Fine（由粗到细）</b>。</p><details class=\"optional-detail\"><summary>可能追问：为什么不能把整页图先缩小再交给通用 VLM 省算力？</summary><p>整页缩小最先牺牲的正是小字号正文、表格密排数字和公式上下标。一旦笔画糊成一团，再大的语言模型也只能靠猜。第二章会定量拆解整页缩小与整页高清之间的两难矛盾。</p></details>"
      }
    ],
    "example": "",
    "takeaway": "整页文档解析要同时保住文本内容、布局结构与阅读顺序；对比传统串联、通用大模型和整页专用 VLM 的瓶颈后，作者选择了「先轻量定位排序、再聚焦精细识别」的粗到细路线。",
    "talk": "读表格时，眼睛会自动往上找列名、往左找行名。程序也得保存这些关系，才能把一个格子读完整。",
    "bridge": "同样挂在 PaddleOCR 体系下，读一行喷码和恢复整页论文表格分别属于哪一条路线？下一节锁定本文的研究对象。",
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
    "part": "第一章 · 研究背景",
    "shortTitle": "从认字到整页解析",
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
    ],
    "kind": "core",
    "chapterId": "ch1",
    "question": "如果一页文档里的文字已经全部认对，为什么依然读不回正确的表格数值、公式层级和双栏段落？",
    "contextBridge": "上一节看到普通 OCR 只交出零散文字行；本节把视野拉到贯穿全课的真实学术文档（样本 08），分清内容、布局与顺序，并对比三类主流解析路线。"
  },
  {
    "id": "m0b",
    "num": "03",
    "part": "第一章 · 研究背景",
    "shortTitle": "PaddleOCR 路线与对象",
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
    "title": "PaddleOCR 有哪些技术路线？本文研究哪一条？",
    "lead": "要一串字、要规则版面的结构，还是要读含公式和跨栏表格的论文？先从你需要的输出选工具。",
    "goal": "能按任务区分文字识别、专用模块文档解析和基于 VLM 的文档解析，能说出本课论文与实测采用的版本。",
    "sections": [
      {
        "title": "先按交付目标分清 PaddleOCR 的三条能力线",
        "body": "<p>初学者翻看 PaddleOCR 仓库时，最容易把「套件版本号」「普通认字模型」和「视觉语言文档解析系统」混为一谈。其实只要先问自己<b>需要交付什么结果</b>，三条能力线立刻泾渭分明：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"PaddleOCR 三条能力线与本文研究对象\"><table><thead><tr><th>需要交付什么</th><th>PaddleOCR 对应能力线</th><th>在本文与本课中的角色</th></tr></thead><tbody><tr><td>单行文字与文本框坐标</td><td><b>PP-OCR</b>（最新线为 PP-OCRv6；2025 版为 PP-OCRv5）</td><td>面向高速单行/票面/喷码文字识别；本课第 14 节用本机实测的 <b>PP-OCRv5</b> 作同页普通 OCR 对照基线。</td></tr><tr><td>规则版面的多模块结构化结果</td><td><b>PP-StructureV3</b></td><td>传统多模块文档解析流水线；论文里既作为对照基线，也用来辅助生成训练数据的伪标注初稿。</td></tr><tr><td>复杂整页（双栏/公式/合并表/多语种）结构化解析</td><td><b>PaddleOCR-VL</b>（本文精读 <b>VL v1</b>；官方后续已迭代至 VL-1.5 / VL-1.8）</td><td><b>本课唯一核心研究对象</b>：CVPR 2026 论文提出的粗到细两阶段系统，由布局排序模块 <code>PP-DocLayoutV2</code> 与识别模型 <code>PaddleOCR-VL-0.9B</code> 组成。</td></tr></tbody></table></div><p>这里有一个答辩时最常被追问的名称边界：<b>PaddleOCR-VL</b> 指的是整套「先定位排序、再精细识别」的两阶段文档解析系统；而 <b>PaddleOCR-VL-0.9B</b> 仅仅指其中第二阶段负责读图写内容的视觉语言识别组件，并不包含第一阶段的布局检测网络参数。</p><div class=\"appendix-callout\"><b>延伸查阅：</b><a href=\"#app-refs\">附录 B5 · 官方版本演进对照与 CVPR/arXiv 论文出处 →</a><span>需要核对 PaddleOCR 3.7.0 / 3.8.0 发布时间、VL-1.5/1.8 差异或 CVPR 2026 与 arXiv 标题对照时点击查阅。</span></div>"
      }
    ],
    "takeaway": "PaddleOCR 并行维护 PP-OCR（通用认字）、PP-Structure（多模块文档）与 PaddleOCR-VL（粗到细 VLM 文档解析）三条线；本课锁定研究 CVPR 2026 论文原版 VL v1，且 0.9B 仅指细阶段识别组件。",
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
    "bridge": "研究背景与对象已经锁清。进入第二章前先问一个底层问题：视觉语言模型到底怎么读取一整页图片？",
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
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "kind": "core",
    "chapterId": "ch1",
    "question": "面对 PaddleOCR 里众多版本号和模型名，三条并行能力线各自负责什么？本课精读和实测锁定的具体是哪一版？",
    "contextBridge": "上一节已经梳理完文档解析的三类通用技术路线；本节不再重复通用分类，而是直接对应到 PaddleOCR 平台的三条产品能力线，帮你在进入方法前把研究对象和组件边界锁死。"
  },
  {
    "id": "m2a",
    "num": "04",
    "kind": "core",
    "chapterId": "ch2",
    "part": "第二章 · 研究动机",
    "shortTitle": "视觉编码与视觉 Token",
    "duration": "约 10 分钟",
    "ppt": "P06（前导机制）",
    "pptIs": "P06",
    "pptMl": "P03",
    "slides": [
      6
    ],
    "slidesIs": [
      {
        "n": 6,
        "title": "整页高清与缩小输入的矛盾",
        "cue": "先用两句话讲清图片被切成 14×14 小格（Patch），再经 2×2 合并成视觉 Token，听众就能立刻懂为什么整页高清很贵。",
        "img": "assets/paper/figure-2.png"
      }
    ],
    "slidesMl": [
      {
        "n": 3,
        "img": "assets/slides/p03.jpg"
      }
    ],
    "title": "视觉语言模型怎样读取一整页图片？",
    "question": "语言模型本来只处理排成一串的文字 Token，视觉语言模型到底怎样把一张二维图片变成它能读懂的「视觉 Token」？",
    "contextBridge": "第一章提到，直接把整页高清图片送进视觉语言模型算力代价极高。要真正听懂「为什么贵」，本节先补齐通用视觉编码链路：从原始像素网格走到视觉 Token，并把最容易混淆的概念一次划清。",
    "lead": "图片在电脑眼里并不是字和表格，而是密密麻麻的像素亮度数字。视觉语言模型先把整张图切成规则方格（Patch），逐格提取视觉特征，再把相邻四格合并成视觉 Token 交给语言模型。",
    "goal": "能从零讲清「原始图片 → Patch → 视觉编码 → 视觉特征 → 视觉 Token」的完整链路与 2×2 合并含义，并严格区分视觉 Patch 与布局检测区域。",
    "sections": [
      {
        "title": "第一步：图片在电脑眼里是一张像素数字网格",
        "body": "<p>人眼扫一眼论文页面就能认出黑字白底，但电脑收到的只是每个像素点的亮度数字。拿下面这张极简 4×4 灰度方块举例，<code>255</code> 代表纯白背景，<code>0</code> 代表黑色笔画：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"极简 4×4 灰度像素数字网格示意\"><table><tbody><tr><td>255</td><td>255</td><td>255</td><td>255</td></tr><tr><td>255</td><td><b>0</b></td><td><b>0</b></td><td>255</td></tr><tr><td>255</td><td><b>0</b></td><td><b>0</b></td><td>255</td></tr><tr><td>255</td><td>255</td><td>255</td><td>255</td></tr></tbody></table></div><p>一页清晰的文档图片动辄 <code>1700 × 2200</code> 像素，总共超过 <b>370 万个像素点</b>。如果把每个像素点单独当成一个输入位置塞给语言模型，计算量会立刻爆炸。所以视觉语言模型绝不会逐像素读图，而是先按方格「打包」处理。</p>"
      },
      {
        "title": "第二步：从 Patch 到视觉特征，再到视觉 Token",
        "body": "<figure class=\"teaching-flow\"><ol><li>原始图片（像素网格）</li><li>按固定方格切分（Patch）</li><li>视觉编码器提取特征</li><li>视觉特征向量</li><li>2×2 合并 → 视觉 Token</li></ol><figcaption>通用视觉语言模型把二维图像变成一维序列的基础流程（具体 NaViT 与投影器实现留在第三章第 09 节详讲）。</figcaption></figure><p>这三个名字在论文和汇报里高频出现，却经常被人混用。记住下面这张对照表，就能一秒分清它们处于流水线的哪一站：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Patch、视觉特征与视觉 Token 的区别\"><table><thead><tr><th>概念</th><th>大白话比喻</th><th>它长什么样？</th><th>在整条链路里的角色</th></tr></thead><tbody><tr><td><b>Patch（图像小块）</b></td><td>铺在原图上的固定方格纸（例如每格 14×14 像素）</td><td>一小块原始像素矩阵</td><td>把上百万像素先粗切成有限个规则小格，方便视觉网络并行读取。</td></tr><tr><td><b>视觉特征（Visual Feature）</b></td><td>视觉编码器看完每个小格并结合周围格子后写下的「数字体检报告」</td><td>每个小格对应一排特征数字（向量）</td><td>不再是孤立亮度值，而是融合了笔画形状、横竖线和邻域关系的语义向量。</td></tr><tr><td><b>视觉 Token（Visual Token）</b></td><td>把相邻 2×2 四个小格的视觉特征拼成 1 份浓缩摘要，再送进语言模型</td><td>语言模型输入序列里的 1 个占位向量</td><td>语言模型处理长序列时按 Token 数量耗费显存与注意力计算，<b>视觉 Token 越多，计算越贵</b>。</td></tr></tbody></table></div><p><b>为什么要多做一步「2×2 合并」？</b>因为把相邻 2 行 × 2 列共 4 个 Patch 的视觉特征合并成 1 个视觉 Token 后，送进后面语言模型的序列长度立刻<b>缩减为原来的四分之一（÷ 4）</b>，同时又把这四格紧挨着的局部笔画关系保留在同一个位置里，大幅省下语言模型阶段的计算和显存。</p>"
      },
      {
        "title": "第三步：动手算一遍——图片尺寸、Patch 与 2×2 合并",
        "body": "<p>在下面切换三种不同尺寸的输入图，直接观察按 <code>14 × 14</code> 像素切出小格、再把相邻 <code>2 × 2</code>（也就是 <code>28 × 28</code> 像素）合并为 1 个视觉 Token 时，数量是怎么成倍变化的：</p><div data-widget=\"patch-budget\"></div><p>注意看前两档的对比：从 <code>112 × 56</code> 变成 <code>224 × 112</code>，宽和高各自只放大了 2 倍，但图像面积、Patch 数（<code>32 → 128</code>）和合并后的视觉 Token 数（<code>8 → 32</code>）全都变成了 <b>4 倍</b>！如果把一页高分辨率整页文档不加筛选地直接喂给模型，视觉 Token 数量就会按面积平方级飙升。</p>"
      },
      {
        "title": "最关键的防混边界：视觉 Patch ≠ 布局检测区域",
        "body": "<p>学到这里，务必把两个长得都有「切分」意思的概念彻底分开，否则后面看第三章两阶段架构时很容易绕晕：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"视觉 Patch 与布局检测区域的严格区分\"><table><thead><tr><th>对比维度</th><th>视觉 Patch（视觉编码切块）</th><th>布局检测区域（版面定位框）</th></tr></thead><tbody><tr><td>怎么划分</td><td>像方格纸一样按固定像素步长（如 14×14）机械切满整张输入图。</td><td>由目标检测模型根据语义找出的外框（标题、正文、公式、表格各一个框）。</td></tr><tr><td>大小和形状</td><td>每格尺寸统一，完全不管格子里是黑字还是纯白页边。</td><td>大小形状各不相同，紧贴真实内容外沿，天然跳过大块空白。</td></tr><tr><td>发生在哪一步</td><td>发生在图像送进视觉编码器内部时。</td><td>发生在送进识别模型之前的整页版面分析阶段（粗阶段）。</td></tr></tbody></table></div><div class=\"evidence-note\"><span>章节分工提示</span>本节只讲通用视觉语言模型怎样把任意图片转成视觉 Token。至于 PaddleOCR-VL 具体如何用 NaViT 保持细长公式的长宽比、以及 2 层 MLP 投影器怎样把 4608 维压缩成 1024 维，我们留在第三章第 09 节（<a href=\"#m6\">区域识别 0.9B 模型</a>）结合真实公式案例展开，这里不重复堆细节。</div>"
      }
    ],
    "example": "",
    "takeaway": "视觉语言模型先将图片切成规则小格（Patch），经视觉编码器得到视觉特征，再通过 2×2 合并压缩为视觉 Token 送给语言模型；宽高翻倍会让视觉 Token 暴增 4 倍，而且规则视觉 Patch 并不管里面是不是空白。",
    "talk": "先用方格纸比喻 14×14 的 Patch，说明视觉编码器给每格提取特征，再用 2×2 合并说明语言模型收到的视觉 Token 数量减为四分之一。最后顺势抛出矛盾：既然白边也占方格，整页高清输入究竟浪费了多少？",
    "practice": "不看页面，用 45 秒向没听过 VLM 的同学讲清：Patch、视觉特征、视觉 Token 三者有什么区别？为什么视觉 Patch 不能替代版面布局检测框？",
    "refs": [
      "CVPR 2026 正文 §1 & §3.1.2：视觉切块、2×2 空间合并与视觉 Token 预算",
      "PaddleOCR-VL 原版图像处理器配置：patch_size = 14, merge_size = 2"
    ],
    "rehearsalRubric": [
      "能顺畅说出「原始图片 → Patch → 视觉编码 → 视觉特征 → 2×2 合并 → 视觉 Token」的完整链路。",
      "能用大白话区分 Patch（原始像素小格）、视觉特征（编码后的特征向量）和视觉 Token（合并后送给语言模型的输入位置）。",
      "能解释 2×2 合并让视觉序列长度缩成 1/4 的作用。",
      "能明确区分机械方格切分的视觉 Patch 与按语义定位的布局检测区域。"
    ],
    "bridge": "现在知道图片宽高翻倍会让视觉 Token 暴增 4 倍、而且空白页边也会占方格。下一节回到真实文档统计：整页里到底有多少空白，作者为什么非要「先找区域再细读」？",
    "quiz": [
      {
        "q": "在视觉语言模型读图链路里，按先后顺序排列正确的一项是？",
        "opts": [
          "原始图片 → 视觉 Token → 视觉编码器 → 布局检测框",
          "原始图片 → 切分 Patch → 视觉编码提取视觉特征 → 2×2 合并成视觉 Token",
          "原始图片 → 直接逐像素送进语言模型 → 切分 Patch"
        ],
        "a": 1,
        "why": "图片先按固定小格切成 Patch，经视觉编码器提取每个位置的视觉特征，再经相邻 2×2 合并缩减长度后形成视觉 Token 交给语言模型。",
        "wrongReasons": [
          "视觉 Token 是在视觉编码和合并之后才得到的，不是第一步。",
          "",
          "逐像素直接输入语言模型序列过长，实际必须先切 Patch 并编码合并。"
        ],
        "displayOrder": [
          0,
          1,
          2
        ]
      },
      {
        "q": "关于「视觉 Patch」和「布局检测区域」，下面哪句区分最准确？",
        "opts": [
          "两者完全一样，只是英文和中文的叫法不同",
          "视觉 Patch 会自动跳过空白页边，只切有文字的地方",
          "视觉 Patch 按固定像素方格机械切满输入图（含空白），而布局检测区域按文档语义框出正文、公式、表格等有效块"
        ],
        "a": 2,
        "why": "固定网格切分（Patch）无法区分内容与留白，空白页边照样消耗视觉 Token；先用布局检测找有效区域，正是为了把高分辨率预算留给真正有内容的地方。",
        "wrongReasons": [
          "一个属于视觉编码器内部的固定像素切块，一个属于语义版面定位，处于不同阶段。",
          "视觉 Patch 是规则网格切分，不会自行跳过留白。",
          ""
        ],
        "displayOrder": [
          0,
          2,
          1
        ]
      }
    ],
    "facts": "CVPR 2026 正文 §1 & §3.1.2；官方 PaddleOCR-VL 图像处理器参数（14×14 patch，2×2 merge）",
    "analysis": "本节补齐零基础视觉编码概念，与第三章第 09 节 NaViT/MLP 具体实现严格分工、不重复堆砌。"
  },
  {
    "id": "m2",
    "num": "05",
    "title": "整页高清输入有什么代价？为什么先找区域？",
    "ppt": "P06",
    "duration": "约 9 分钟",
    "slides": [
      9
    ],
    "lead": "图像缩得越小，计算通常越轻，但最先看不清的往往是小字和下标。论文把找位置与看细节交给两步完成。",
    "goal": "能用九类文档有效面积说明冗余分布，并且准确区分“页面面积、图像小块、视觉 Token 与实际推理耗时”四个概念，不把 42.5% 有效面积直接等同于浪费 57.5% 算力。",
    "sections": [
      {
        "title": "两难矛盾：整页缩小看糊小字，整页高清暴增冗余",
        "body": "<p>面对一整页密集学术论文，直接把整图塞给 VLM 会撞上两头为难的墙：<b>如果为了省算力把整页大幅缩小</b>，最先消失的就是细小笔画和公式上下标——看看下面样本 08 的真实公式局部，想想继续缩小后还能否分清下标里的 <code>l</code> 和 <code>1</code>；<b>如果为了看清小字强行提高整页分辨率</b>，宽和高各放大一倍，视觉格子数就暴涨 4 倍，而且大量格子切出来的都是毫无信息的白纸边。</p><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/crops/08_real_mixed_page_b15.jpg\" data-caption=\"真实实测图 · 样本 08 的公式局部\" aria-label=\"放大 样本 08 的公式局部\"><img src=\"assets/experiment/crops/08_real_mixed_page_b15.jpg\" alt=\"样本 08 的公式局部\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 的公式局部</b>　留意第一个 x 右下角紧贴的下标笔画：整页强行压缩时，最先糊掉的就是这类细节。</figcaption></figure><div data-widget=\"tokens\"></div>"
      },
      {
        "title": "论文 Figure 2 统计：九类文档有效面积均值只有 42.5%",
        "body": "<p>整页里到底有多少空间其实不需要高清细读？作者在论文 Figure 2 统计了九类真实文档的有效内容面积占比：演示文稿（PPT）有效区只占 <b>39.3%</b>，紧凑的双栏学术论文也只有 <b>45.1%</b>，九类文档算术均值仅为 <b>42.5%</b>（精确均值 42.48%），哪怕最密实的新闻报纸也仍有近四成面积是留白和边距。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-2.png\" data-caption=\"正文 Figure 2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 2\"><img src=\"assets/paper/figure-2.png\" alt=\"正文 Figure 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 2</b>　左：PPT 有效区域占比 39.3%；中：9 类文档有效面积统计（均值 42.5%）；右：整页编码 vs 先框有效区域。</figcaption></figure><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Figure 2 九类文档有效面积占比统计\"><table><thead><tr><th>文档类型（Fig. 2b）</th><th>有效区域面积占比</th><th>空白与非目标区占比</th><th>直观版面特点</th></tr></thead><tbody><tr><td>杂志（Magazine）</td><td>32.0%</td><td>68.0%</td><td>九类最低，大量插图留白与装饰排版</td></tr><tr><td>彩色教材（Colorful Textbook）</td><td>33.5%</td><td>66.5%</td><td>配图、页边距和留白占比很大</td></tr><tr><td>书籍（Book）</td><td>38.4%</td><td>61.6%</td><td>页眉页脚与宽页边距占去大半</td></tr><tr><td>演示文稿（PPT2PDF）</td><td>39.3%</td><td>60.7%</td><td>大段空白背景，论文正文重点举的例子</td></tr><tr><td>试卷 / 研究报告</td><td>41.2% / 41.4%</td><td>58.8% / 58.6%</td><td>留有大块作答空隙或图表白边</td></tr><tr><td>学术论文（Academic）</td><td>45.1%</td><td>54.9%</td><td>双栏较紧凑，但仍有一半多面积无需细读</td></tr><tr><td>笔记（Note）</td><td>51.1%</td><td>48.9%</td><td>手写或满页文字记录占比偏高</td></tr><tr><td>报纸（Newspaper）</td><td>60.3%</td><td>39.7%</td><td>九类最密集，依然有近四成面积为空白边距</td></tr></tbody></table></div><div class=\"evidence-note\"><span>关键口径红线（必考）</span><b>42.5% 是有效区域的页面面积占比，绝不能直接说成「节省了 57.5% 的计算量或推理时间」！</b>原因有三层：① 面积比例经过缩放对齐和 2×2 合并后，不直接等于视觉 Token 比例（论文正文按面积统计，图 2(b) 标题字面写成 Vision Tokens，汇报时应以正文面积口径为准）；② 先定位本身需要跑一次布局检测和裁图；③ 识别长表格时，自回归逐字生成大量 HTML 标记的时间常常超过看图时间。面积揭示的是「整页输入的冗余空间」，真实快慢必须看第五章的计时实验。</div>"
      },
      {
        "title": "既然大半是白边，为什么先定位有效区域？",
        "body": "<figure class=\"teaching-flow\"><ol><li>粗阶段：整页低开销找框、分类、排顺序</li><li>按框回原图裁剪出高清晰局部区域</li><li>细阶段：把视觉 Token 预算集中花在裁出的字、表、公式上</li></ol><figcaption>粗到细（Coarse-to-Fine）的核心思路：用轻量模块避开整页空白，把高分辨率算力精准留给有内容的局部。</figcaption></figure><p>这种设计同时缓解了「看不清」和「算太慢」两头压力，但也天然引入了一个核心前提：<b>上游布局模块必须把有效区域框全、框准</b>。一旦第一步漏掉一整块表格，或者把公式下标裁掉了一截，后面的识别模型压根收不到那一块像素，再聪明也无从补救。</p><details class=\"optional-detail\"><summary>可能追问：视觉位置少一半，识别速度就会快一倍吗？</summary><p>不会线性成比例。端到端耗时由整页布局检测、裁图预处理、视觉编码以及语言模型逐 Token 解码共同组成。像第 14 节的样本 05 那样包含 25×10 合并单元格的大表，即使只裁出表格区域，语言模型生成上万字符的解码时间仍是主要开销。</p></details>"
      }
    ],
    "example": "",
    "takeaway": "九类文档有效区域平均只占页面面积 42.5%，先找区域再放大细读可以把高分辨率视觉预算集中在真正有字、有公式、有表的裁片上；但页面面积、视觉 Token 与推理耗时是三层不同的量，不能画等号。",
    "talk": "用面积统计交代空白与细节的矛盾，用 2×2 合并后的位置数解释从 Patch 到视觉序列。",
    "bridge": "为什么需要「先找区域再细读」已经想透。进入第三章，先看整套系统的全局架构图 Figure 3，再沿样本 08 逐模块拆解。",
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
    "part": "第二章 · 研究动机",
    "shortTitle": "整页代价与粗到细动机",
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
    ],
    "kind": "core",
    "chapterId": "ch2",
    "question": "把整页文档直接缩小会丢什么？保持高清整页送进 VLM 又会付出什么代价？论文 Figure 2 的 42.5% 究竟说明了什么？",
    "contextBridge": "上一节弄清了图片怎样切分成 Patch 并合并为视觉 Token，也明白宽高翻倍会让视觉 Token 暴增 4 倍且空白页边照样占位置；本节把这套机制落回真实文档页面，推导作者提出「粗到细」的直接动机。"
  },
  {
    "id": "m3",
    "num": "06",
    "title": "先看全貌：Coarse-to-Fine 整体架构",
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
        "title": "先看完整 Figure 3：沿着一块表格走通全流程",
        "body": "<p>不要一上来背模块缩写，先盯住左侧真实论文页（样本 08）上方那张横跨三列的表格。依次点击下方五个按钮，跟着橙框从左走到右，观察「坐标」和「类别」这两条线索在哪里分开、又在哪里汇合：</p><div data-widget=\"pipeline\"></div>"
      },
      {
        "title": "各模块在系统里的位置：输入、处理、输出与分工",
        "body": "<p>让一个模型一口气写出整页，它既要管双栏先后，又要盯住角落里的微小下标，顾此失彼。PaddleOCR-VL 把工作明确拆成四个前后接力的环节：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"PaddleOCR-VL 整体架构模块分工表\"><table><thead><tr><th>阶段 / 模块</th><th>输入什么</th><th>核心处理</th><th>输出什么</th><th>为什么需要这一步</th></tr></thead><tbody><tr><td>1. 粗阶段定位<br>（RT-DETR）</td><td>整页文档图像</td><td>提取多尺度特征并回归候选区域</td><td>边界框坐标、25 类标签、检测分 score</td><td>把真正有内容的块找出来，标明去哪裁、按哪种任务读。</td></tr><tr><td>2. 粗阶段排序<br>（Pointer Network）</td><td>所有框的坐标 + 类别向量</td><td>6 层 Transformer 读全局关系 + 两两比先后</td><td>整页区域的逻辑阅读顺序</td><td>防止双栏左右串行、跨栏表格插错位置。</td></tr><tr><td>3. 裁图与指令路由</td><td>原图 + 坐标 + 类别</td><td>回原图高清裁剪局部，按类别匹配识别指令</td><td>高清局部裁图 + 任务提示词</td><td>避开空白浪费，把高清分辨率留给需要细读的小字与公式。</td></tr><tr><td>4. 细阶段识别<br>（0.9B VLM）</td><td>局部裁图 + 任务指令</td><td>NaViT 编码 + 2 层 MLP 投影 + ERNIE-4.5-0.3B 生成</td><td>纯文本 / LaTeX 公式 / OTSL→HTML 表格</td><td>一套紧凑权重统一读懂 109 种语言、公式、表格与图表，最后按序拼回整页。</td></tr></tbody></table></div><p>这里记住两个高频细节：① <b>为什么排好顺序后还要保留坐标？</b>因为顺序只决定「拼在谁前面」，坐标才决定「去原图哪里裁像素」；② <b>0.9B 是参数量，不是输入大小</b>：它专指右侧细阶段区域识别模型（约 9 亿参数，不含左侧布局模块），换更复杂的图片会让视觉 Token 变多，模型本身的参数量始终不变。</p>"
      },
      {
        "title": "论文术语与官方开源 v1 组件怎么一一对应？",
        "body": "<p>看论文时作者把粗阶段叫做 <b>VRFM</b>（视觉区域查找模块），落到官方开源代码和我们 RTX 3090 实测配置 <code>PaddleOCR-VL.yaml</code> 里，它对应的具体组件名是 <b>PP-DocLayoutV2</b>。对照下面这张关系图，以后读论文和看代码就不会对不上号：</p><div data-widget=\"component-map\"></div>"
      }
    ],
    "example": "",
    "takeaway": "整套系统把任务清晰解耦：粗阶段 VRFM（官方 v1 为 PP-DocLayoutV2）负责回答「在哪、是什么、先读谁」，细阶段 0.9B VLM 负责按指令读懂「里面写了什么」，最后按顺序拼回 JSON 与 Markdown。",
    "talk": "沿 Figure 3 按顺序读完框、类别、裁图、识别结果和整页重建，再指给听众看样本 08 的同一块表格。",
    "bridge": "全局地图已经清晰。下一节打开粗阶段第一个模块：RT-DETR 怎样在整页里框出所有区域并判断类别？",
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
    "part": "第三章 · 核心方法",
    "shortTitle": "粗到细整体架构",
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
    ],
    "kind": "core",
    "chapterId": "ch3",
    "question": "把「先找区域、再放大细读」做成一套真正能跑通的系统，一共包含哪些模块？数据在模块之间怎样交接？",
    "contextBridge": "第二章推导出了「先定位、再细读」的动机；本章先完整展开论文 Figure 3，先认清整套系统的全局地图和每个模块的定位，后面四节再逐个打开内部黑盒。"
  },
  {
    "id": "m4",
    "num": "07",
    "title": "区域定位：找到内容在哪里",
    "ppt": "P08",
    "duration": "约 9 分钟",
    "slides": [
      12
    ],
    "lead": "先在原页找表格和公式，再看检测器怎样把这些位置交给裁图程序。",
    "goal": "能用通俗语言讲清 RT-DETR 的输入、处理和两路输出，说明边界框与类别分别交给后续哪一步，并理解此时尚未读字也尚未排序。",
    "sections": [
      {
        "title": "先明确 RT-DETR 的输入、处理与输出",
        "body": "<div class=\"io-summary\"><div><span>输入</span><p>整页文档图像（如样本 08，尺寸 1654×2339 px）</p></div><div><span>核心处理</span><p>多尺度特征提取 + 可学习区域查询（RT-DETR 解码器）单次前向回归</p></div><div><span>输出</span><p>每个候选块的边界框 <code>bbox</code>、25 类标签 <code>label</code>、检测置信分 <code>score</code></p></div><div><span>为何需要</span><p>用一次轻量前向找出所有有效区，决定下游去原图哪裁、发哪条识别指令（此时不读字、也不排序）</p></div></div><p>以页面左上角为原点，向右是 x、向下是 y。样本 08 顶部的表格框坐标是 <code>[564, 352, 1115, 479]</code>（宽 551 px、高 127 px）。点下面按钮把上边界往下移 40 像素，亲眼看看上游裁歪一点点对下游有多致命：</p><div data-widget=\"crop-test\"></div><p>坐标决定裁出哪些像素，类别决定下游走哪条识别指令。哪怕裁图一模一样，如果把表格错标成了普通正文，识别模型就可能只按纯文本抄字，直接丢掉跨三列的合并表头关系。</p><details class=\"optional-detail\"><summary>对照样本 08 的 20 个真实检测框与第 3 块裁图记录</summary><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/layout/08_real_mixed_page_det.jpg\" data-caption=\"真实实测图 · 样本 08 · 布局检测\" aria-label=\"放大 样本 08 · 布局检测\"><img src=\"assets/experiment/layout/08_real_mixed_page_det.jpg\" alt=\"样本 08 · 布局检测\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 布局检测</b>　实测原始输出共 20 个检测框，先找页顶表格再对照裁片。</figcaption></figure><figure class=\"paper-figure exp-figure\"><button class=\"zoom-image\" data-zoom=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" data-caption=\"真实实测图 · 样本 08 · 第 3 块\" aria-label=\"放大 样本 08 · 第 3 块\"><img src=\"assets/experiment/crops/08_real_mixed_page_b03.jpg\" alt=\"样本 08 · 第 3 块\" loading=\"lazy\"><span>点击查看高清实测图 ↗</span></button><figcaption><b>真实实测图 · 样本 08 · 第 3 块</b>　按框 <code>[564, 352, 1115, 479]</code> 重建，IoU 匹配检测分 <b>0.9829</b>。 <a href=\"#m10\">到第 10 节查看完整串联 →</a></figcaption></figure></details>"
      },
      {
        "title": "RT-DETR 内部怎样找出候选区域？",
        "body": "<p>骨干网络先像拿着不同放大倍数的放大镜扫过整页，把原始像素变成多尺度<b>特征图</b>：细网格保留小字笔画和表格边框线，粗网格一眼抓住整张表格和双栏大轮廓。接着，RT-DETR 准备好一组可学习的<b>区域查询向量</b>（可以想成一批空白的「区域侦察卡」），解码器拿着卡片反复去多尺度特征图里检索线索，把位置和类别一步步填准，最后一次前向直接输出所有候选框、类别与检测分。</p><figure class=\"teaching-flow\"><ol><li>整页像素与线条</li><li>多尺度特征图</li><li>筛选初始区域查询</li><li>解码器交互更新位置与类别</li><li>一次输出 bbox + 类别 + score</li></ol><figcaption>RT-DETR 定位流程示意（到这一步为止，模型一个字都没读，也没有排阅读顺序）。</figcaption></figure><details class=\"optional-detail\"><summary>深入核对：Figure 4 检测出口、IoU 匹配与按类别阈值（0.4 / 0.5）</summary><p><b>交并比（IoU）</b>是两个框重叠面积除以合并总面积，越接近 1 越重合。我们在分析样本 08 时，就是按 IoU 把最终解析块和 <code>layout_det_res.boxes</code> 里的检测分（如第 3 块 <code>0.9829</code>、第 11 块 <code>0.9695</code>）一一对上的。</p><p><b>过滤阈值按类别配置，不是所有类别统一 0.5：</b>在本次实测版本的 PaddleX 配置中，PP-DocLayoutV2 按类别单独配置检测阈值（部分类别为 0.4、部分类别为 0.5）。工程排查漏检时，正确顺序是：先读出框的类别 → 再查该类别实际配置的阈值 → 最后比较 <code>score</code>。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4-detection.png\" data-caption=\"正文 Figure 4 · 检测局部 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 4 · 检测局部\"><img src=\"assets/paper/figure-4-detection.png\" alt=\"正文 Figure 4 · 检测局部\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4 · 检测局部</b>　在 RT-DETR 的出口停下，看边界框与类别如何送往下一节的排序网络。</figcaption></figure></details><details class=\"optional-detail\"><summary>可能追问：表格检测分 0.9829，说明表里 98.29% 的字都读对了吗？</summary><p>完全不是。<code>0.9829</code> 只反映第一阶段检测器认为「这里有一张表格」的把握，和后面 0.9B 模型有没有认错字没有直接关系。比如样本 08 第 11 块图注的检测分高达 <code>0.9695</code>，里面的人名依然漏掉了两个字母。</p></details>"
      }
    ],
    "example": "",
    "takeaway": "RT-DETR 一次前向交出「框坐标、25 类标签、检测置信分」，决定去原图哪里裁、用哪条指令读；此时还未读字、也未排序，且检测分高不等于文字认对。",
    "talk": "拿样本 08 的框说明检测器给出的坐标、类别和分数，接着解释候选查询如何找区域。",
    "bridge": "所有区域都找齐并贴好标签了，但双栏正文和跨栏表格到底先读哪一块？下一节拆解 Pointer Network 排序机制。",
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
    "part": "第三章 · 核心方法",
    "shortTitle": "区域定位 RT-DETR",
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
    ],
    "kind": "core",
    "chapterId": "ch3",
    "question": "面对整页文档像素，RT-DETR 检测器怎样一次找出所有区域的位置框、类别和置信分？框歪了或类标错了会带来什么后果？",
    "contextBridge": "上一节在 Figure 3 中看清了两阶段全局分工；本节正式进入粗阶段第一步，继续追踪真实样本 08 的第 3 块合并表格，看清 RT-DETR 的输入、处理、输出与排查口径。"
  },
  {
    "id": "m5",
    "num": "08",
    "title": "阅读排序：双栏和跨栏内容怎样排列？",
    "ppt": "P09、P10",
    "duration": "约 12 分钟",
    "slides": [
      13
    ],
    "lead": "左栏一句话刚读到一半，眼睛就跳到了右栏。下面四个框里的字都对，换个顺序读一遍，意思就变了。",
    "goal": "能用统一编号的四区域双栏案例讲清横向扫描为什么错，手算一对区域的反向分数，并分清论文 0/1 示意与开源连续分数累加的区别。",
    "sections": [
      {
        "title": "先看问题：为什么双栏页面不能按高度横扫？",
        "body": "<div class=\"io-summary\"><div><span>输入</span><p>整页所有区域的边界框坐标 + 类别标签（各编成向量）</p></div><div><span>核心处理</span><p>6 层 Transformer 融合全页版面上下文 + 关系打分头计算两两先后概率 + 按列求和排序</p></div><div><span>输出</span><p>覆盖整页各区域的逻辑阅读顺序（如 A → C → B → D）</p></div><div><span>为何需要</span><p>左右双栏同高度段落、跨栏通栏表格和图注无法靠简单 y 坐标规则排对</p></div></div><p>在下面切换「按行横扫」与「按栏阅读」：四个框里的字一字未改，仅仅调换先后顺序，两句话的意思就完全断裂或恢复通顺。</p><div data-widget=\"order\"></div>"
      },
      {
        "title": "核心直觉：知道前面有几块，就知道自己排第几",
        "body": "<p>想象全班同学按身高排队，每个同学身高都不一样：如果没人比你矮，你就排第一；如果刚好有两个人比你矮，你就排第三。<b>你不需要知道每个人的绝对坐标规则，只要知道有几块排在你前面就行。</b></p><p>Pointer Network 就是用这个思路处理阅读顺序：构造一张 N×N 的两两先后表，每一行问「我是否排在这一列的区域前面？」，再把每一列加起来——<b>列和越小，说明排在它前面的区域越少，阅读次序就越靠前</b>。点下面按钮体验从 0/1 理想表过渡到真实连续概率累加的过程：</p><div data-widget=\"matrix\"></div>"
      },
      {
        "title": "6 层 Transformer 与关系打分头怎样算出 0.82？",
        "body": "<p>单看左栏正文 C 自己的坐标，模型根本不知道右边有没有另一栏、下面有没有跨栏大表。所以排序前必须先让所有区域的向量通过 <b>6 层 Transformer</b> 互相沟通，把每个块的表示更新成「带着全页版面上下文的新向量」，再交给关系打分头逐对判断谁先谁后：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Transformer 自注意力与关系打分头的分工\"><table><thead><tr><th>计算环节</th><th>解决什么问题</th><th>输出什么</th></tr></thead><tbody><tr><td>6 层 Transformer（Self-Attention）</td><td>当前区域该参考整页哪些其他区域（标题、邻栏、跨栏表）来补充上下文？</td><td>融合了全页布局关系的新区域向量</td></tr><tr><td>Pointer Network 关系打分头</td><td>拿更新后的向量两两比较：区域 A 和区域 B 谁应该先读？</td><td>两两先后概率（经 Sigmoid 压到 0~1；反向用 <code>1 − p</code> 补全）</td></tr></tbody></table></div><p>例如算出 A 先于 B 的概率为 <code>0.82</code>，反过来 B 先于 A 就是 <code>0.18</code>；把 B 这一列前面所有区域的概率相加（<code>0.82 + 0.86 + 0.04 = 1.72</code>），最后按各列总和从小到大排列，B 就稳稳排在第三。</p><div class=\"appendix-callout\"><b>延伸查阅：</b><a href=\"#app-b1\">附录 B1 · 阅读顺序完整数学推导（Self-Attention 与 0.82 手算 + Figure 4 原图） →</a><span>想亲手验算 Q/K 点积、Sigmoid(1.5) ≈ 0.82，以及为何关系头用 Sigmoid 而注意力用 Softmax，点击直达附录 B1。</span></div><details class=\"optional-detail\"><summary>回到样本 08 核对：实测 JSON 能直接看到这张两两矩阵吗？</summary><p>样本 08 导出的真实 JSON 只保存最终排好后的块列表和正文块的 <code>block_order</code>（表格、图注、页眉等非正文类别的 <code>block_order</code> 字段为 <code>null</code>），并未把模型内部的两两概率矩阵导出落盘。下面可结合论文 Figure S12 观察跨栏编号。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s12.png\" data-caption=\"补充材料 Figure S12 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S12\"><img src=\"assets/paper/figure-s12.png\" alt=\"补充材料 Figure S12\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S12</b>　观察复杂双栏与跨栏元素的编号走势。</figcaption></figure></details>"
      }
    ],
    "example": "",
    "takeaway": "Pointer Network 先用 6 层 Transformer 让每个区域看清全页版面，再用关系头两两比较先后、反向补全并按列求和升序排列，从而稳健恢复双栏和跨栏阅读顺序。",
    "talk": "想象全班从矮到高排队，只有一个同学比我矮，我就排第二。读文档也可以先问每块前面有几块。模型没那么确定时，我们把每一对的概率加起来，再按总分从小到大排。",
    "bridge": "框、类别和阅读顺序全部就绪，裁图程序已经把高清局部切出来了。下一节进入细阶段核心：0.9B 视觉语言模型怎样把小图写成正文、公式和合并表格？",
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
    "part": "第三章 · 核心方法",
    "shortTitle": "阅读排序 Pointer Network",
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
    ],
    "kind": "core",
    "chapterId": "ch3",
    "question": "拿到整页所有区域的框和类别后，为什么不能简单按从上到下横扫？Pointer Network 怎样靠「两两比先后」排出正确顺序？",
    "contextBridge": "上一节 RT-DETR 找到了页面上所有有效区域的坐标和类别；本节进入粗阶段第二步——Pointer Network，它不看像素文字内容，专门根据全页框位置和类别关系恢复人类阅读顺序。"
  },
  {
    "id": "m6",
    "num": "09",
    "title": "区域识别：0.9B 模型怎样理解文字、公式和表格？",
    "ppt": "P11、P12",
    "duration": "约 13 分钟",
    "slides": [
      14
    ],
    "lead": "看左边第一个 x。我们一眼就知道右下角是下标。语言模型收到的是一串数字，它怎么知道该把这个字符写在哪里？",
    "goal": "能用大白话讲清 NaViT 视觉编码器、2 层 MLP 投影器和 ERNIE-4.5-0.3B 各自的角色，并说清 OTSL、HTML、Markdown 转换时的结构保真边界。",
    "sections": [
      {
        "title": "0.9B 模型内部拆解：NaViT、2 层 MLP 与 ERNIE-4.5-0.3B",
        "body": "<div class=\"io-summary\"><div><span>输入</span><p>按框裁出的局部高清图（如样本 08 公式 #15 或表格 #03）+ 按类别选好的任务指令</p></div><div><span>核心处理</span><p>NaViT 动态分辨率视觉编码 → 2×2 合并 + 2 层 MLP 投影（4608→1024）→ ERNIE-4.5-0.3B 结合 3D-RoPE 自回归生成</p></div><div><span>输出</span><p>纯文本段落、LaTeX 数学公式、OTSL→HTML 表格或图表结构化内容</p></div><div><span>为何需要</span><p>用一套不到 10 亿参数的统一紧凑模型，替代传统流水线里互相割裂的文字、公式、表格多个专用识别器</p></div></div><p>传统视觉编码器常把输入图强行拉成固定正方形（例如 224×224），一旦遇到样本 08 第 15 块这种又细又长的公式，上下标立刻被压扁变糊。PaddleOCR-VL-0.9B 采用 <b>NaViT 风格动态分辨率</b>：在像素预算内尽量保持裁图原始长宽比，把宽高对齐到 <code>28</code>（<code>14×2</code>）的倍数再编码。沿着下方四个步骤向右点，盯着样本 08 的真实公式裁图看清哪一步才真正出现可复制的代码：</p><div data-widget=\"vlm\"></div><p><b>为什么中间一定要夹一座「2 层 MLP 投影器」？</b>因为左右两边的向量宽度对不上：NaViT 编码后每格是 <code>1152</code> 维，相邻 <code>2×2</code> 合并后变成 <code>4608</code> 维；而右侧语言模型 <b>ERNIE-4.5-0.3B</b> 每个输入位置只接收 <code>1024</code> 维向量。2 层 MLP 投影器负责把 <code>4608</code> 维翻译对齐成 <code>1024</code> 维——<b>注意它交出去的依然是一排数字向量，还不是文字</b>。随后语言模型借助 <b>3D-RoPE</b> 记住每个视觉特征在二维图片里的行、列相对位置（从而分清上标 <code>x²</code> 与下标 <code>x₂</code>），结合任务指令和已经写出的前缀，像接龙一样逐片段预测下一个最可能的符号（自回归生成）。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-3-vlm.png\" data-caption=\"正文 Figure 3 · 区域识别 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 3 · 区域识别\"><img src=\"assets/paper/figure-3-vlm.png\" alt=\"正文 Figure 3 · 区域识别\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 3 · 区域识别</b>　右半部展示局部裁图经视觉编码器与 ERNIE-4.5-0.3B 按任务指令生成结果；正文 §3.1.2 补充了中间的 2 层 MLP 投影器。</figcaption></figure><details class=\"optional-detail\"><summary>动手步进：看语言模型如何逐段写出样本 08 公式前缀</summary><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"下一个 Token 候选概率教学示意\"><table><thead><tr><th>当前已生成前缀（教学示意）</th><th>候选下一个符号</th><th>模拟概率</th><th>模型动作</th></tr></thead><tbody><tr><td rowspan=\"3\"><code>\\mathbf{r}_{l+</code></td><td><code>1</code></td><td><b>0.84</b></td><td>概率最高，选中拼成 <code>\\mathbf{r}_{l+1</code> 后继续预测</td></tr><tr><td><code>l</code></td><td>0.11</td><td>笔画相近的干扰项（图像太糊时可能反超）</td></tr><tr><td><code>2</code></td><td>0.05</td><td>其余低概率候选</td></tr></tbody></table></div><div data-widget=\"formula-prefix\"></div></details><details class=\"optional-detail\"><summary>深入手算：2 层 MLP 投影器怎样把 4608 维变成 1024 维？</summary><p>这一步只用到三种基本操作：① <b>归一化</b>（先把特征拉回平稳数值范围）；② <b>线性变换</b>（乘上可学习权重矩阵并改变维度）；③ <b>GELU 激活</b>（平滑的非线性开关，让两层变换不会退化成单层乘法）。</p><figure class=\"teaching-flow\"><ol><li>4 个视觉位置 × 1152 维</li><li>归一化 + 2×2 合并 → 1 × 4608</li><li>两层 MLP（4608→4608→1024，中间 GELU）</li><li>1 个语言输入位置 × 1024 维</li></ol><figcaption>原版公开实现真实张量宽度，同时视觉序列长度缩成 1/4。</figcaption></figure><p>极简 2 维到 3 维手算示例：设输入 <code>[1, 2]</code>，第一层得 <code>[3, 0]</code>，过 GELU 约 <code>[2.996, 0]</code>，第二层映射到 <code>[a, b, a+b]</code> 得 <code>[2.996, 0, 2.996]</code>——维度变了，但输出依然是数字向量，还未出现汉字或 LaTeX。可查 <a href=\"https://github.com/PaddlePaddle/PaddleX/blob/v3.3.12/paddlex/inference/models/doc_vlm/modeling/paddleocr_vl/_projector.py\" target=\"_blank\" rel=\"noopener\">PaddleX 投影器源码 ↗</a>。</p></details>"
      },
      {
        "title": "同一套 0.9B 权重，怎样按指令切换正文、公式和表格？",
        "body": "<p>粗阶段 RT-DETR 已经为每个裁片贴好了类别标签。系统据此把对应的短指令（如 <code>OCR:</code>、<code>Formula Recognition:</code>、<code>Table Recognition:</code>）拼在视觉 Token 旁边。因为模型在训练阶段见过海量不同指令与对应答案，所以无需换权重，只需切换提示指令就能输出截然不同的结构化格式。下面直接对比样本 08 同一页上的三种真实输出：</p><div data-widget=\"task-examples\"></div>"
      },
      {
        "title": "复杂合并表头怎样保真：OTSL 速记 → HTML → 内嵌 Markdown",
        "anchor": "table-encoding",
        "body": "<p>回到样本 08 第 3 块表格：顶部的 <code>generalized residual blocks</code> 横跨三列（<code>colspan=\"3\"</code>），首列又纵跨三行（<code>rowspan=\"3\"</code>）。普通 Markdown 管道表语法压根不支持合并单元格，所以最终 <code>.md</code> 文件直接把标准 HTML <code>&lt;table&gt;</code> 嵌在正文中。</p><p>但在模型内部解码时，如果让 0.3B 语言模型逐字吐出冗长的 <code>&lt;tr&gt;&lt;td colspan=\"3\"&gt;...&lt;/td&gt;&lt;/tr&gt;</code>，既拖慢速度又容易漏掉闭合标签。因此训练与内部输出阶段，论文先让模型生成更短、更规则的表格速记 <b>OTSL</b>（只用 <code>&lt;fcel&gt;</code> 起新格、<code>&lt;lcel&gt;</code> 延续左格、<code>&lt;ucel&gt;</code> 延续上格、<code>&lt;nl&gt;</code> 换行几个短标记），交付前再无损转成标准 HTML。点击下方按钮亲手体验转换过程：</p><div data-widget=\"table-structure\"></div>"
      }
    ],
    "example": "",
    "takeaway": "0.9B 识别模型用 NaViT 保持裁图长宽比、用 2 层 MLP 把 4608 维视觉特征对齐到 1024 维、再由 ERNIE-4.5-0.3B 结合 3D-RoPE 按指令自回归输出；复杂合并表经 OTSL 速记无损转 HTML 嵌回 Markdown。",
    "talk": "图像先被切成小格，视觉编码器从中提取笔画和位置。投影器像一座翻译桥，把这些数字换成语言模型能接收的表示。最后，语言模型按指令写出公式。",
    "bridge": "定位、排序、识别全部拆完了。下一节把它们放回同一页真实样本 08，从原图一直追踪到最终落盘的 JSON 和 Markdown。",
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
    "part": "第三章 · 核心方法",
    "shortTitle": "区域识别 0.9B VLM",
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
    ],
    "kind": "core",
    "chapterId": "ch3",
    "question": "拿到按框裁出的高清局部图后，只有 0.9B 参数的识别模型怎样兼顾细长公式与合并表格，按指令输出文字、LaTeX 与 HTML？",
    "contextBridge": "第二章第 04 节已经打通了「原图 → Patch → 视觉特征 → 2×2 合并 → 视觉 Token」的通用视觉编码基础，上一节也排好了阅读顺序；本节不再重复基础切块概念，直接聚焦 PaddleOCR-VL-0.9B 自己的三大设计：NaViT 动态分辨率、2 层 MLP 投影器 + ERNIE-4.5-0.3B，以及表格速记 OTSL。"
  },
  {
    "id": "m10",
    "num": "10",
    "part": "第三章 · 核心方法",
    "shortTitle": "样本 08 完整串联",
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
    "title": "完整串联：追踪真实样本 08 的处理过程",
    "lead": "回到贯穿案例，用真实布局图、坐标和最终内容核对前面学过的每一步。",
    "goal": "能沿着一张真实文档说出从原图到 JSON/Markdown 的每一步数据形态，能自己读懂预测 JSON 字段，并理解为什么跨栏合并会让 JSON 中某些块内容变空。",
    "sections": [
      {
        "title": "七步首尾串联：原图 → 20 框 → 类别 → 排序 17 块 → 裁图 → 识别 → JSON/Markdown",
        "body": "<figure class=\"teaching-flow\"><ol><li>样本 08 原始整页</li><li>20 个原始检测框与类别</li><li>排序与后处理整理为 17 块</li><li>按框裁出 17 份局部图</li><li>0.9B 按指令逐块识别</li><li>组装为 JSON 与 Markdown</li></ol><figcaption>样本 08 真实落盘统计：原始检测 20 框 → 最终解析列表 17 块（其中 15 个非空块）。</figcaption></figure><p>在下方真实产物查看器中，你可以直接切换整页检测图、阅读顺序图与每个区域的裁图/输出：点 <b>#03</b> 核对横跨三列的合并表头 HTML；点 <b>#11</b> 查看检测分 <code>0.9695</code> 却漏认 <code>Springenberg</code> 的真实图注；点 <b>#15</b> 核对忠实还原的 LaTeX 公式。</p><div data-widget=\"real-pipeline\"></div>"
      },
      {
        "title": "读懂真实 JSON 字段：从坐标溯源到排查错误环节",
        "body": "<p>拿到结果不能只看漂亮的渲染页，学会直接读落盘的 <code>*_res.json</code>，才能在出问题时立刻判断是哪一步掉了链子。下面对照本机实测 JSON 里最关键的三个顶层字段，并在下方交互器里逐块核对 #03、#11 和 #15 的真实记录：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"真实输出 JSON 关键字段说明\"><table><thead><tr><th>JSON 顶层字段</th><th>来自哪一阶段</th><th>核心子键</th><th>工程排查最易忽略的边界</th></tr></thead><tbody><tr><td><code>layout_det_res.boxes</code></td><td>第一阶段（PP-DocLayoutV2）原始检测</td><td><code>cls_id</code>、<code>label</code>、<code>score</code>、<code>coordinate</code></td><td><b>只有这里有检测置信分 <code>score</code></b>；过滤阈值按类别配置（本次 PaddleX 中部分类别为 0.4、部分为 0.5），排查须先读类别再查该类阈值。</td></tr><tr><td><code>parsing_res_list</code></td><td>两阶段识别与后处理合并后的最终块</td><td><code>block_id</code>、<code>block_order</code>、<code>block_label</code>、<code>block_bbox</code>、<code>block_content</code></td><td><b>当前默认 JSON 不提供 VLM 识别置信度</b>；表格/图注/页眉等非正文块的 <code>block_order</code> 为 <code>null</code>。</td></tr><tr><td><code>model_settings</code></td><td>本次运行参数开关记录</td><td><code>use_layout_detection</code>、<code>use_chart_recognition</code> 等</td><td>排查缺内容时第一眼先查这里（例如确认图表未识别是否因默认关闭图表开关）。</td></tr></tbody></table></div><div data-widget=\"output-fields\"></div><div class=\"evidence-note\"><span>两条必守排查口径</span><b>① 按类别检测阈值：</b>本次实测使用的 PaddleX 配置按类别分别设定检测过滤阈值（部分类别为 0.4、部分类别为 0.5，因此样本 04/05 保留了 score 为 0.407–0.413 的行内公式框），切勿把 0.5 当成所有类别的统一规则，排查时应先读类别 → 查该类阈值 → 比对 <code>score</code>。<br><b>② VLM 识别置信度与 Token Logprobs：</b>当前默认 JSON 不提供 VLM 识别置信度，本次实验也未实现 Token Logprobs 置信度输出；即便某些底层生成后端支持采集 Token Logprobs，接入前也须核实实际接口能力，且它只是生成对数概率，<b>不等于经过校准的识别正确概率</b>，质量复核仍须结合业务字段规则、结构一致性校验与人工抽检。</div><details class=\"optional-detail\"><summary>真实排错加分发现：为什么样本 01 的右栏首段 #10 在 JSON 里是空字符串？</summary><p>初查全部 8 页 JSON 时曾发现样本 01 的 <code>#10</code>、样本 04 的 <code>#14</code>、样本 05 的 <code>#09</code> 虽然标着 <code>text</code>，<code>block_content</code> 却是空的。顺着坐标和配置文件 <code>merge_layout_blocks: True</code> 核对才真相大白：这三个块都位于右栏顶部，是左栏末尾未完长段的续段，后处理把它们自动并入了前一块（例如样本 01 的 <code>#09</code>），并清空被吸收块以防 Markdown 重复输出。切记：不要看到空字符串就草率判定模型漏读，一定要交叉核对相邻块和最终 Markdown。</p></details>"
      }
    ],
    "takeaway": "在样本 08 上完整串联原图、20 个检测框、类别标签、17 个后处理块、裁图、0.9B 识别与最终 JSON/Markdown 后，每个模块的接口与排错切入点就彻底落到了实处。",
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
    "bridge": "第三章走完了推理时的全部步骤。第四章往回追一步：布局模块 VRFM 和识别模型 0.9B 分别靠什么训练目标与数据学会这些本领？",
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
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "kind": "core",
    "chapterId": "ch3",
    "question": "把 RT-DETR、Pointer Network、裁图、0.9B 识别和后处理全部合回同一张真实文档（样本 08），每一步的数据形态究竟长什么样？",
    "contextBridge": "前四节分别拆解了整体架构、区域定位、阅读排序和 0.9B 识别；作为第三章核心方法的收尾，本节用 RTX 3090 真实跑出的样本 08 完整产物，把整条数据流从原图一路追踪到 JSON 与 Markdown。"
  },
  {
    "id": "m7",
    "num": "11",
    "title": "VRFM 和 VLM 分别怎样训练？",
    "ppt": "P14",
    "duration": "约 10 分钟",
    "slides": [
      16
    ],
    "lead": "拿一次漏字错例当训练示例，先区分训练与推理，再区分模型在学的两类任务。",
    "goal": "能分清 VRFM 和 VLM 各自的训练阶段与监督目标，讲清伪标注精修与难例定向合成的思路，并避免把 29M/2.7M 相加或混淆三套“两阶段”。",
    "sections": [
      {
        "title": "先分清训练与推理：从一次漏字看懂损失、梯度与冻结",
        "body": "<p>在下面切换「训练」与「推理」，先建立一条基本认知：<b>两条训练线是完全解耦、各自独立训练的</b>，推理处理新页时参数全部固定不动，只靠坐标、类别和裁图衔接。</p><div data-widget=\"training\"></div><p>训练具体怎么把模型改准？拿样本 08 第 11 块 <code>Springenberg → Springberg</code> 的真实漏字来演示：训练时我们把正确答案交给模型，模型给正确字符分配的概率越低，惩罚——也就是<b>损失（Loss）</b>——就越大。点击下方按钮看概率从 0.2 升到 0.8 时负对数损失 <code>−ln(p)</code> 如何从 <code>1.609</code> 降到 <code>0.223</code>：</p><div data-widget=\"training-example\"></div><details class=\"optional-detail\"><summary>一分钟手算：模型参数到底怎样靠梯度一步步改准？（单参数教学算例）</summary><p>假设模型只有 1 个参数 <code>w</code>，输入为 <code>2</code>，标准答案是 <code>6</code>，预测按 <code>2 × w</code> 算。初始瞎猜 <code>w = 1</code>，学习率设为 <code>0.05</code>：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"单参数梯度更新一步手算演示\"><table><thead><tr><th>步骤</th><th>计算式</th><th>结果</th><th>大白话意思</th></tr></thead><tbody><tr><td>1. 前向预测</td><td><code>2 × 1</code></td><td><code>2</code></td><td>离答案 6 还差 4</td></tr><tr><td>2. 计算损失</td><td><code>(2 − 6)²</code></td><td><code>16</code></td><td>差得越远，惩罚越大</td></tr><tr><td>3. 计算梯度</td><td><code>4 × (2w − 6)</code></td><td><code>−16</code></td><td>负号说明：把 w 往大调会让损失下降</td></tr><tr><td>4. 更新参数</td><td><code>1 − 0.05 × (−16)</code></td><td><code>1.8</code></td><td>反方向迈一小步，w 调到 1.8</td></tr><tr><td>5. 再次测试</td><td><code>2 × 1.8</code></td><td><code>3.6</code></td><td>明显靠近答案 6，新损失从 16 降到 5.76</td></tr></tbody></table></div><p>明白第 4 步，<b>参数冻结</b>和<b>推理</b>立刻就通了：冻结检测核心，就是前向照常让它画框，但第 4 步更新参数时跳过它不动；推理处理新页时没有标准答案，所有参数固定，只跑第 1 步。</p></details><details class=\"optional-detail\"><summary>可能追问：发现样本 08 漏字后，模型下次自己会改过来吗？</summary><p>不会。推理不修改权重。想让模型真正学会这类难例，必须收集带真值的样本重新训练更新参数，并在留出测试集上验证；手动修改输出文件改的只是这一份文档。</p></details>"
      },
      {
        "title": "区分四件事：检测、排序、预适配与指令微调",
        "body": "<p>论文里一共出现了三套容易混的「两阶段」（系统推理分粗/细两阶段、VRFM 训练分检测/排序两阶段、0.9B 训练分预适配/指令微调两阶段）。对照下表，把两个训练对象各自的两步目标一次分清：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"VRFM 与 0.9B VLM 训练阶段对比\"><table><thead><tr><th>训练对象</th><th>第一阶段（打基础）</th><th>第二阶段（练专项）</th><th>关键训练口径</th></tr></thead><tbody><tr><td><b>粗阶段 VRFM</b><br>（布局与排序）</td><td><b>区域检测与分类：</b>RT-DETR 从 PP-DocLayout Plus-L 初始化，学习画准框并区分 25 类文档元素。</td><td><b>阅读顺序排序：</b><b>冻结 RT-DETR 检测核心</b>，只训练 6 层 Pointer Network，用成对先后标签和鲁棒损失 <b>GCE</b> 学习排序。</td><td>冻结检测核心既保住画框精度，又让排序梯度只更新指针网络；GCE 用于减轻含噪排序标签的干扰。</td></tr><tr><td><b>细阶段 0.9B VLM</b><br>（区域识别）</td><td><b>视觉-语言预适配（Pre-adaptation）：</b>使用 <b>29M（2,900 万）</b>图文样本，对齐视觉编码器与 ERNIE-4.5-0.3B 的表示空间。</td><td><b>多任务指令微调（Instruction Tuning）：</b>使用 <b>2.7M（270 万）</b>精细指令样本，专门训练文本、公式、表格（OTSL）和图表识别。</td><td>论文 Table 1 两阶段均标注全参数可训练；<b>29M 与 2.7M 是两阶段各自规模，未交代去重重叠率，绝不能简单相加写成 31.7M 独立样本</b>。</td></tr></tbody></table></div>"
      },
      {
        "title": "千万级高质量训练数据怎么来：伪标注、精修过滤与难例合成",
        "body": "<p>靠人工逐页抄写 3,000 万份多语言公式与表格成本不可承受。论文用一套自动化四步提纯管线造出了高质量监督数据：① 先用现有多模块工具 <b>PP-StructureV3</b> 对海量文档跑出<b>伪标注初稿</b>；② 让参数更大的先进 VLM 对照原图<b>逐块精修</b>，补正复杂公式与表头；③ 用规则和一致性检查<b>过滤幻觉与错标样本</b>；④ 针对手写体、倾斜旋转表格、低资源小语种等薄弱场景，专门做<b>难例定向合成</b>补齐短板。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s1.png\" data-caption=\"补充材料 Figure S1 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S1\"><img src=\"assets/paper/figure-s1.png\" alt=\"补充材料 Figure S1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S1</b>　展示训练数据如何从多来源汇聚、自动伪标注、精修过滤并补齐难例。</figcaption></figure><div class=\"appendix-callout\"><b>延伸查阅：</b><a href=\"#app-b2\">附录 B2 · 论文 Table 1 完整训练超参数、学习率与批次设置 →</a><span>需要查阅阶段 1/2 像素预算、上下文长度、学习率与优化器细节时点击直达附录 B2。</span></div>"
      }
    ],
    "example": "",
    "takeaway": "VRFM（先训检测、后冻结检测核心用 GCE 训排序）与 0.9B VLM（先 29M 预适配、再 2.7M 指令微调）解耦训练；3,000 万级数据靠「伪标注 → 大模型精修 → 过滤 → 难例定向合成」提纯，且 29M 与 2.7M 不可直接相加。",
    "talk": "用一次漏字示例解释训练答案和损失。再区分检测核心冻结与 0.9B 两阶段适配。",
    "bridge": "模型怎么训已经清楚。但训完到底好不好、快不快？进入第五章，我们先立下评价尺子，再读论文实验与本地 RTX 3090 实测。",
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
    "part": "第四章 · 模型训练",
    "shortTitle": "VRFM 与 VLM 训练策略",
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
    ],
    "kind": "core",
    "chapterId": "ch4",
    "question": "画框、排双栏和按指令写公式/表格的目标完全不同，作者怎样分工训练 VRFM 与 0.9B VLM？千万级训练数据又是怎样造出来的？",
    "contextBridge": "第三章走完了整套两阶段推理流水线；本章回到模型上岗之前，先用样本 08 的真实漏字案例讲清损失、梯度更新与参数冻结，再对比两条解耦训练线和四步数据提纯管线。"
  },
  {
    "id": "m8a",
    "num": "12",
    "kind": "core",
    "chapterId": "ch5",
    "part": "第五章 · 实验验证",
    "shortTitle": "文档解析评价指标",
    "duration": "约 9 分钟",
    "ppt": "P15",
    "pptIs": "P15",
    "pptMl": "P09",
    "slides": [
      15
    ],
    "slidesIs": [
      {
        "n": 15,
        "title": "怎样评价一份解析结果？",
        "cue": "用文字、公式、表格、阅读顺序各举一种错。明确前三项合成 Overall，阅读顺序单独报告。",
        "img": null
      }
    ],
    "slidesMl": [
      {
        "n": 9,
        "img": "assets/slides/p09.jpg"
      }
    ],
    "title": "怎么判断一份文档解析得好不好？",
    "question": "一份整页解析结果里，漏掉两个字母、公式下标写错、合并表头拆碎和双栏读反分别怎么扣分？总分 Overall 又是怎么算出来的？",
    "contextBridge": "第四章讲清了模型如何训练；在翻开第五章的论文实验表格之前，必须先建立一套透明的评价尺子，搞清每个指标抓什么错、又不看什么错。",
    "lead": "文档解析不是简单的对错判断题：文字错一笔、表格少一个跨列、双栏跳错了段，对下游系统的伤害完全不同，必须分维度打分。",
    "goal": "能说清 Text Edit、Formula CDM、Table TEDS/TEDS-S、Reading Order Edit 各自抓哪类错误，复算 OmniDocBench v1.5 的 Overall 公式，并牢记阅读顺序不进总分。",
    "sections": [
      {
        "title": "四类常见错误，分别用哪把尺子量？",
        "body": "<p>依次点击下方四个标签，对照标注答案与错误预测，看清文档解析里四类互不相同的扣分方式：</p><div data-widget=\"metrics\"></div><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"OmniDocBench v1.5 四大核心评价指标\"><table><thead><tr><th>评测维度</th><th>指标名与方向</th><th>具体怎么算？</th><th>落在样本 08 上对应什么错？</th></tr></thead><tbody><tr><td>文字内容</td><td><b>Text Edit ↓</b><br>（越低越好）</td><td>归一化编辑距离：把预测改成真值最少需要几次插入/删除/替换，再除以两串中较长者的长度。</td><td>第 11 块把 <code>Springenberg</code> 漏写成 <code>Springberg</code>，就会拉高 Text Edit。</td></tr><tr><td>数学公式</td><td><b>Formula CDM ↑</b><br>（越高越好）</td><td>先把 LaTeX 真正渲染成公式图像，再比对每个字符的种类和二维空间位置，而不只死比字符串写法。</td><td>即使不同 LaTeX 写法等价也能判对；但把上标 <code>x²</code> 写成下标 <code>x₂</code> 会被立刻扣分。</td></tr><tr><td>表格结构与内容</td><td><b>Table TEDS ↑</b> / <b>TEDS-S ↑</b><br>（越高越好）</td><td>把 HTML 表格看成一棵树算树编辑距离：<b>TEDS</b> 同时考结构+格内文字；<b>TEDS-S</b> 只考行列与合并拓扑。</td><td>第 3 块里数字全对但丢掉 <code>colspan=\"3\"</code> 跨三列表头，TEDS 与 TEDS-S 都会掉分。</td></tr><tr><td>阅读顺序</td><td><b>Reading Order Edit ↓</b><br>（越低越好）</td><td>把预测排出的块序列与真值顺序做编辑距离归一化，专门捕捉双栏穿插、跨栏表格错位。</td><td>左栏没读完就跳到右栏正文，或者把跨栏大表塞到页尾，这里会明显变差。</td></tr></tbody></table></div><p><b>小手算巩固 Text Edit：</b>设参考答案是「区域识别」（4 字），预测写成「区域别」（3 字），只需补回 1 个「识」字即可完全一致。编辑距离 = 1，除以较长串长度 4 得 <code>Text Edit = 0.25</code>；换成百分制正向分就是 <code>100 × (1 − 0.25) = 75</code> 分。</p>"
      },
      {
        "title": "Overall 总分怎么算？为什么阅读顺序单独报告？",
        "body": "<p>论文主实验采用 <b>OmniDocBench v1.5</b>（共 1,355 页）。它的综合总分 <b>Overall</b> 只由文字、公式和表格三项等权平均得到：</p><div class=\"formula-block\">Overall = [ 100 × (1 − Text Edit) + Formula CDM + Table TEDS ] ÷ 3</div><p>拿论文 Table 2 里 PaddleOCR-VL-L 的真实分项当场复算一遍：文字 <code>100 × (1 − 0.035) = 96.50</code>、公式 <code>90.90</code>、表格 <code>90.48</code>，三项平均得 <code>(96.50 + 90.90 + 90.48) ÷ 3 = 92.627</code>（因表中分项已四舍五入，论文精确汇总公布为 <b>92.62</b>）。</p><div class=\"evidence-note\"><span>读实验表前必防两个误区</span><b>误区 1：以为 Overall 高就代表阅读顺序一定没问题。</b>OmniDocBench v1.5 明确把 <b>Reading Order Edit 单独列为一列，不计入 Overall</b>。如果一个模型把左右两栏完全拼反，但字、公式、表格本身都对，它的 Overall 依然可以很高！<br><b>误区 2：把 92.62 读成「92.62% 的页面完全正确」。</b>92.62 是三项元素级质量得分的均值——一页里哪怕错了一个人名或下标，其余 98% 的文字和表格照样得分。想统计「全页零错误率」，必须按整页精确匹配另算。</div>"
      }
    ],
    "example": "",
    "takeaway": "评价一份文档解析必须同时看文字（Text Edit ↓）、公式（CDM ↑）、表格（TEDS/TEDS-S ↑）和阅读顺序（Reading Order Edit ↓）；OmniDocBench v1.5 的 Overall 仅平均前三项，阅读顺序单独报告。",
    "talk": "先用四个具体错例说清四把评价尺子，再带听众当场复算一遍 92.62，重点点破两件事：Reading Order 不进总分，92.62 也不是 92.62% 的页面全对。",
    "practice": "合上网页，用 45 秒回答两个追问：① 为什么公式不用字符串匹配而要用 CDM？② 如果某个模型把双栏顺序全读反了，Overall 总分一定会暴跌吗？",
    "refs": [
      "CVPR 2026 正文 §4.1 & Table 2：OmniDocBench v1.5 评测指标定义",
      "OmniDocBench v1.5 官方评测仓库：Overall 与 Reading Order Edit 计算口径"
    ],
    "rehearsalRubric": [
      "能准确说出文字、公式、表格、阅读顺序各自对应的指标名与高低方向（↑ / ↓）。",
      "能解释为什么公式要用渲染比对 CDM、表格要区分 TEDS 与纯结构 TEDS-S。",
      "能写出或口述 Overall 公式，并强调 Reading Order 单独报告、不进总分。",
      "能明确区分 92.62 综合质量均值与「92.62% 页面全对」。"
    ],
    "bridge": "尺子已经握在手里。下一节正式打开论文的全部实验表：主实验、分辨率预算、布局消融、效率与元素级短板，逐组核验它们究竟证明了什么。",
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
      }
    ],
    "facts": "CVPR 2026 正文 §4.1, Table 2；OmniDocBench v1.5 指标口径",
    "analysis": "先立指标再读实验表，防止看懂了 92.62 却忽略阅读顺序与结构短板。"
  },
  {
    "id": "m8",
    "num": "13",
    "title": "论文实验：整体效果、消融和效率",
    "ppt": "P16、P17",
    "duration": "约 16 分钟",
    "slides": [
      17,
      18,
      19,
      20,
      21
    ],
    "lead": "看实验不能只记一个 92.62。把输入条件、对照对象、指标、结果和结论边界并排摊开，才能分辨哪些是铁证、哪些不能过度推演。",
    "goal": "能讲清实验设计三问、每项指标在查什么错、Table S2 能证明与不能证明的边界，以及为什么 A100 批处理吞吐不能直接类比 RTX 3090 单页耗时。",
    "sections": [
      {
        "title": "实验 1：主实验（Table 2）——整页解析综合效果",
        "body": "<div class=\"exp-card\"><dl><dt>输入条件</dt><dd>OmniDocBench v1.5 全量 1,355 张完整文档页面（中英多版面端到端解析）。</dd><dt>对照对象</dt><dd>传统多模块流水线（PP-StructureV3）、通用视觉大模型（Qwen2.5-VL-72B）、专用文档 VLM（MinerU2.5 等）。</dd><dt>评价指标</dt><dd>Overall ↑、Text Edit ↓、Formula CDM ↑、Table TEDS / TEDS-S ↑，以及单独报告的 Reading Order Edit ↓。</dd><dt>核心结果</dt><dd>PaddleOCR-VL-L 取得 <b>Overall 92.62</b>（领先 MinerU2.5 的 90.67 约 1.95 分、领先 72B 通用大模型 5.60 分），公式 90.90 与表格 90.48 均高出最强对照约 2 分；阅读顺序 0.043 与 MinerU2.5（0.044）基本持平。</dd><dt>有效结论</dt><dd>证明「先粗定位排序 + 0.9B 紧凑识别」在整页复杂文档综合质量上可以反超参数量大 80 倍的通用大模型与主流专用方案，优势最集中在公式与表格分项。</dd></dl></div><div data-widget=\"results\"></div><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-2.png\" data-caption=\"正文 Table 2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 2\"><img src=\"assets/paper/table-2.png\" alt=\"正文 Table 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 2</b>　关注底部 PaddleOCR-VL-S / M / L 三行，留意 Text Edit 和 Reading Order 越低越好。</figcaption></figure>"
      },
      {
        "title": "实验 2：S / M / L 分辨率预算档位——一套权重如何权衡精度与成本？",
        "body": "<div class=\"exp-card\"><dl><dt>输入条件</dt><dd>保持 <b>同一套 PaddleOCR-VL-0.9B 权重</b> 不变，仅在推理时调整单页允许的图像像素上限（S / M / L 三档）。</dd><dt>对照对象</dt><dd>同一模型在低、中、高三种视觉 Token 预算下的自身纵向对照。</dd><dt>评价指标</dt><dd>页均视觉 Token 数与 OmniDocBench v1.5 Overall 综合分。</dd><dt>核心结果</dt><dd>S 档平均用 <b>1,898 个视觉 Token</b> 即达 <b>91.55</b>（已高于 MinerU2.5 的 90.67）；放宽到 L 档用 <b>2,561 个视觉 Token</b> 时，分数继续升至 <b>92.62</b>（+1.07 分）。</dd><dt>有效结论</dt><dd>S/M/L 并非三个不同模型，而是「一套权重 + 可调像素预算」的弹性开关：算力紧张时可降档省 Token，追求细小公式与密集表格极限精度时可升到 L 档。</dd></dl></div>"
      },
      {
        "title": "实验 3：布局模块对照消融（Table S2）——换掉粗阶段会怎样？",
        "body": "<div class=\"exp-card\"><dl><dt>输入条件</dt><dd>严格固定同一个 PaddleOCR-VL-0.9B 细阶段识别器，只替换上游粗阶段布局方案。</dd><dt>对照对象</dt><dd>旧布局模块 <code>PP-DocLayout</code> vs 本文完整布局排序模块 <code>VRFM</code>（PP-DocLayoutV2）。</dd><dt>评价指标</dt><dd>Table S2 报告的 Acc.(%)（对应综合分）与平均视觉 Token 数。</dd><dt>核心结果</dt><dd>换成 VRFM 后，分数从 <b>89.96 提升至 92.62（+2.66 分）</b>，同时送入识别器的页均视觉 Token 从 <b>2,347 增至 2,561（+214）</b>。</dd><dt>有效结论与边界</dt><dd>证明<b>整套粗阶段布局方案</b>对最终识别有显著提升（多出的 214 个 Token 可能是找回了漏检小区域，也可能是裁框尺寸变化，需逐框叠图验证）；但<b>绝不能据此宣称「Pointer Network 单独贡献了 2.66 分」</b>，因为实验整体替换了布局模块，且论文未单独报告 3D-RoPE、GCE 或 MLP 的单项消融。</dd></dl></div><div data-widget=\"ablation\"></div><details class=\"optional-detail\"><summary>查看补充材料 Table S2 论文原表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s2.png\" data-caption=\"补充材料 Table S2 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table S2\"><img src=\"assets/paper/table-s2.png\" alt=\"补充材料 Table S2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S2</b>　只看固定 0.9B 识别器的两行对比，不要与更换识别器的其他行混读。</figcaption></figure></details>"
      },
      {
        "title": "实验 4：效率与吞吐量（Table 7 & Table S4）——对齐硬件与运行方式再谈快慢",
        "body": "<div class=\"exp-card\"><dl><dt>输入条件</dt><dd>Table 7：单张服务器级 <b>A100 GPU + vLLM 0.10.2</b> 推理加速后端 + 批量并发（PDF batch = 512）；Table S4 另测多款显卡。</dd><dt>对照对象</dt><dd>MinerU2.5、dots.ocr 等同条件批量运行的文档 VLM 系统。</dd><dt>评价指标</dt><dd>页面吞吐量（pages/s ↑，一批任务每秒平均处理几页）与平均显存占用（GB ↓）。</dd><dt>核心结果</dt><dd>对比 MinerU2.5，吞吐从 <b>1.0574 升至 1.6192 pages/s（提升约 53.1%）</b>，两者平均显存均约 42 GB；相比 dots.ocr，平均显存下降约 46%。</dd><dt>有效结论与边界</dt><dd>证明在服务器端高并发批处理下，0.9B 紧凑方案具备显著吞吐优势；但<b>批量吞吐 ≠ 单页等待延迟</b>，绝不能把 A100 + vLLM 的 1.62 页/秒直接外推成自己 RTX 3090 原生单页推理的速度预期。</dd></dl></div><div data-widget=\"efficiency\"></div><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-7.png\" data-caption=\"正文 Table 7 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 7\"><img src=\"assets/paper/table-7.png\" alt=\"正文 Table 7\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 7</b>　单张 A100 + vLLM 0.10.2 批处理实测，显存降幅约 46% 的参照对象为 dots.ocr。</figcaption></figure>"
      },
      {
        "title": "实验 5：元素级能力与真实短板（Tables 3–6 & Table S3）",
        "body": "<div class=\"exp-card\"><dl><dt>输入条件</dt><dd>直接向模型提供已裁好的单个元素图块（表格块、文字块、1,050 张公式块、1,801 张图表块、10 语种文本块），独立考察细阶段识别力。</dd><dt>对照对象</dt><dd>MinerU2.5、PP-StructureV3、dots.ocr、MonkeyOCR、Qwen2.5-VL-72B 等。</dd><dt>评价指标</dt><dd>表格 TEDS / TEDS-S ↑、文字与多语种 Edit ↓、公式 CDM ↑、图表 RMS-F1 ↑。</dd><dt>核心结果</dt><dd><b>强项：</b>9 类文字块全部第一或并列第一；公式 CDM <b>0.9404</b> 明显领先 MinerU2.5（0.9187）；具备竞品缺失的图表解析能力（RMS-F1 <b>0.8440</b>）；支持 109 语种（如泰卢固语 Edit 0.011 远优于竞品 0.758–0.937）。<b>短板：</b>在 Table 3 单块表格任务里，虽然综合 TEDS（0.9046）第一，但<b>纯结构 Structural TEDS（TEDS-S）为 0.9420，略低于 MinerU2.5 的 0.9539</b>。</dd><dt>有效结论</dt><dd>整页总分第一不代表每个单项都绝对领先：PaddleOCR-VL 在文字、公式、多语言和图表覆盖面上更全面，但纯表格拓扑结构预测仍有追赶空间。</dd></dl></div><div class=\"appendix-callout\"><b>延伸查阅：</b><a href=\"#app-b3\">附录 B3 · 查看完整元素级原表（Tables 3–6、Table S3 与 Table S4 多显卡实测） →</a><span>想逐张核对论文原始数据表、109 语种细分结果和消费级显卡官方数据时点击查阅。</span></div>"
      }
    ],
    "example": "",
    "takeaway": "按「条件—对照—指标—结果—边界」读完五组实验：92.62 证明了 0.9B 粗到细方案在整页、公式、多语言与图表上的综合优势，但也必须诚实交代 Table 3 纯表结构略逊 MinerU2.5、Table S2 不能单独归因排序网络、A100 批吞吐不能类比本机单页延迟。",
    "talk": "按精度、布局对照、效率三个问题读表。说明 92.62 的来源，指出可以独立归因的范围。",
    "bridge": "论文实验是在统一基准和 A100 集群上测的。下一节回到我们自己在单张 RTX 3090 上的真实 8 页复现与 PP-OCRv5 同页对照。",
    "facts": "CVPR 2026 正文 §4, Tables 2–7；补充材料 §III, Tables S2–S4：消融、多语言与消费级 GPU 实测",
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "quiz": [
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
    "part": "第五章 · 实验验证",
    "shortTitle": "论文主实验与消融效率",
    "pptIs": "P16–P17",
    "pptMl": "P10–P12",
    "slidesIs": [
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
    ],
    "kind": "core",
    "chapterId": "ch5",
    "question": "沿刚建立的评价体系读论文全部核心实验：主实验、S/M/L 档位、Table S2 布局消融、效率吞吐和元素级评测，每组实验分别证明了什么、又有什么边界？",
    "contextBridge": "上一节明确了四类指标和 Overall 公式；本节不再泛泛报数字，而是对论文五组核心实验逐一标清「输入条件、对照对象、指标、结果与有效结论」，帮你读出真正站得住脚的科研判断。"
  },
  {
    "id": "m11",
    "num": "14",
    "part": "第五章 · 实验验证",
    "shortTitle": "3090 实测与 OCR 对照",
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
    "title": "本地复现：RTX 3090 实测与普通 OCR 对照",
    "lead": "光念论文表格很难摸清真实部署脾气。本节展示单张 RTX 3090 跑通 8 页公开文档的实测记录，以及同一页上普通 OCR 与文档解析的正面交锋。",
    "goal": "能区分初始化、预热、单页耗时与峰值显存，用 8 页散点图讲清耗时是多因素共同作用的结果，并说透普通 OCR 与文档解析的任务边界。",
    "sections": [
      {
        "title": "先划清本地实测边界：8 页公开文档推理验证，显存与耗时实测",
        "body": "<div class=\"evidence-note\"><span>实验边界声明（必守）</span>本次实验在单张 <b>RTX 3090（24 GB）</b> 上加载官方原版 v1 权重（PP-DocLayoutV2 + PaddleOCR-VL-0.9B），采用 Paddle 原生后端（<code>batch=1</code>、未部署 vLLM、默认关闭图表识别），对 <b>8 页覆盖 5 类典型版面的公开论文页面</b> 跑完端到端推理。<b>这 8 页没有人工标注真值（GT），属于小样本推理验证，不是全量精度复现</b>，绝不自算精度分去比论文的 92.62。</div><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"RTX 3090 原生推理实测耗时与显存\"><table><thead><tr><th>测量项</th><th>本地实测值</th><th>准确记录口径</th></tr></thead><tbody><tr><td>模型初始化</td><td><b>1.725 s</b></td><td>权重已提前下载至本地缓存</td></tr><tr><td>首帧预热耗时</td><td><b>13.617 s</b></td><td>单独记录，不混入稳态均值</td></tr><tr><td>单页端到端耗时</td><td><b>8.604–26.498 s</b>（均值 <b>16.129 s</b>）</td><td>RTX 3090，Paddle 原生 <code>batch=1</code> 热启动 8 页统计</td></tr><tr><td>显存采样峰值</td><td><b>5,764 MiB</b>（约 <b>5.63 GiB</b>）</td><td>每 0.1 秒采样记录；说明消费级 8–12 GB 显卡也有望运行</td></tr></tbody></table></div><p>下面先浏览全部 8 页真实文档的输入原图、布局结果与落盘 Markdown，再看右侧散点图分析单页耗时究竟受什么影响：</p><div data-widget=\"exp-gallery\"></div><div data-widget=\"latency-scatter\"></div><p>留意散点图里的一个反直觉现象：<b>样本 07（参考文献页）只输出 5,710 字符，却耗时 23.477 秒，比字数更多的样本 04（6,550 字符、16.386 秒）还慢 7 秒！</b>对比两者的非空块数就会发现，样本 07 碎裂成 27 个非空块而样本 04 只有 20 块。仅凭 8 页数据不能下强统计结论（字符数与耗时 Pearson <code>r=0.828</code>、非空块数 <code>r=0.400</code>；去掉最长的样本 05 后立刻翻转为 <code>0.699</code> 与 <code>0.848</code>），但它直观提醒我们：耗时由输出长度与区域数等多因素共同影响，精确定因需做逐阶段计时。</p>"
      },
      {
        "title": "同页对照：PP-OCRv5 vs PaddleOCR-VL v1（样本 05 复杂表）",
        "body": "<p>为了把第一章的「普通 OCR vs 文档解析」落到同一页真实数据上，我们在同一张 RTX 3090 上用普通文字识别模型 <b>PP-OCRv5</b> 和 <b>PaddleOCR-VL v1</b> 跑了同一页复杂主实验表（样本 05）：PP-OCRv5 用时 <b>1.27 秒</b>交出 298 条散碎文字行，VL v1 用时 <b>26.50 秒</b>交出带 <code>rowspan</code>/<code>colspan</code> 的完整 25×10 HTML 合并表格。试着在下方对照器里找出 <code>Pipeline Tools</code> 究竟管哪三行：</p><div data-widget=\"ocr-compare\"></div><div class=\"evidence-note\"><span>对比红线</span><b>普通 OCR 与完整文档解析的任务边界完全不同，绝不能用 1.27 秒 vs 26.50 秒直接宣称谁速度领先 20 倍！</b>前者只做单行文字识别，后者额外完成了版面检测、阅读排序与复杂表格结构重建。要公平比速度，必须先约定相同的最终交付格式（例如让 PP-OCRv5 再外接表格重建模块），再在同一硬件上测端到端耗时与结构质量。</div>"
      },
      {
        "title": "8 页实测中的典型成功与已核验失败速览",
        "body": "<p>亲手跑完 8 页后，我们既看到了真实亮点，也直接抓到了局限，绝不只挑漂亮图展示：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"本地 8 页实测典型成功与失败案例\"><table><thead><tr><th>类型</th><th>具体样本与块</th><th>亲眼看到的真实结果</th></tr></thead><tbody><tr><td>典型成功</td><td>样本 01 双栏首页 / 样本 05 大表 / 样本 08 #03 合并表</td><td>跨栏续段自动衔接（#09 吸收 #10），25×10 复杂表和跨三列表头完整保留 HTML <code>colspan</code> / <code>rowspan</code>。</td></tr><tr><td>典型成功（防误判）</td><td>样本 08 #15 数学公式</td><td>输出 <code>x_{l+l}</code>，经查阅原论文 arXiv:1603.08029 LaTeX 源码确认系原作者印刷笔误，模型实际忠实还原。</td></tr><tr><td>已核验失败</td><td>样本 08 #11 图注（检测分 0.9695）</td><td>检测框完整且置信分极高，但 0.9B 仍把英文人名 <code>Springenberg</code> 漏认成了 <code>Springberg</code>。</td></tr><tr><td>边界现象</td><td>样本 04 花体公式 / 含图表页面</td><td>样本 04 个别特殊 LaTeX 花体符号出现漏字；默认关闭 <code>use_chart_recognition</code> 时图表仅裁图不转数据表。</td></tr></tbody></table></div><div class=\"appendix-callout\"><b>延伸查阅：</b><a href=\"#m9\">附录 B4 · RTX 3090 复现环境、权重哈希校验与三次排障记录 →</a><span>想查看 Conda 隔离栈、PP-DocLayoutV2/0.9B SHA256 核验、Paddle/BOS/NumPy 排障、10 行可复制代码和全量耗时估算器，点击直达附录 B4。</span></div>"
      }
    ],
    "takeaway": "单张 RTX 3090 以约 5.63 GiB 峰值显存完整跑通 8 页原版 v1（原生均值 16.129 s），同页对照直观展示了散碎文本行与结构化合并表格的任务差异；本地 8 页无 GT 仅作小样本推理与工程开销验证。",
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
    "bridge": "实验与实测都摆在桌面上了。进入整门课程的最后一章（第六章）：直面高分错例、架构局限与版本边界，把论文沉淀为面向工业喷码和智能档案的工程思考。",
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
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "kind": "core",
    "chapterId": "ch5",
    "question": "把论文原版 v1 放到实验室单张 RTX 3090 上亲自跑 8 页公开文档，显存、耗时和真实输出表现如何？和普通 OCR（PP-OCRv5）同页对比差在哪里？",
    "contextBridge": "上一节看清了论文在 A100 集群与 1,355 页基准上的成绩；本节切回我们自己完成的本地小样本实测，先划死实验边界，再用真实产物核验部署成本、同页能力差异和成功/失败样例。"
  },
  {
    "id": "m12",
    "num": "15",
    "part": "第六章 · 总结与思考",
    "shortTitle": "错例、局限与工程迁移",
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
    "title": "真实错例、研究局限与工业场景迁移",
    "lead": "真正读懂一篇论文的标志，不是背出 92.62，而是能拿着亲手核验过的真实错例，说清方法强在哪里、脆在哪里、以及带回自己场景时该借什么、不该搬什么。",
    "goal": "能严谨复盘经原论文源码核验的真实错误、讲清论文原版/本地实测/v1.5 三方条件差异、合理评估向工业喷码与档案系统的迁移边界，并独立应对 8 道高频实验答辩追问。",
    "sections": [
      {
        "title": "真实错例剖析与原论文真值核验",
        "body": "<p>回到贯穿全课的样本 08：同一页上，第 3 块表格稳稳还原了跨三列表头，但第 11 块 Table 4 图注在检测框高达 <b>0.9695</b>、裁图完整清晰的前提下，依然把英文人名 <code>Springenberg</code> 漏认成了 <code>Springberg</code>。同时，千万别草率把看起来奇怪的输出都算成模型错——同页第 15 块公式里的 <code>x_{l+l}</code>，经我们一手核对原论文（arXiv:1603.08029）LaTeX 源码，发现原作者当年确实把 <code>l+1</code> 笔误打成了 <code>l+l</code>，模型反而忠实还原了纸面印刷！</p><div data-widget=\"formula-evidence\"></div><p>排查任何模型错误，第一原则都是<b>先核一手真值，再分离「确凿观察」与「待查假设」</b>。展开下方交互错例分析器，沿着检测框、裁图与生成条件走一遍完整的逆向排查：</p><div data-widget=\"error-inspector\"></div>"
      },
      {
        "title": "核心架构局限：上游 VRFM 漏检与错裁的上限风险",
        "body": "<p>两阶段粗到细架构用轻量化换来了高性价比，但也付出了明确的结构代价——<b>上游决定下游的理论天花板</b>。在下面切换四种故障模式，观察错误分别卡在哪一环、以及该如何对着真实 JSON 顺藤摸瓜：</p><div data-widget=\"failures\"></div><p>这也是为什么官方后续在 PaddleOCR-VL-1.5 中把水平矩形框检测器 <code>PP-DocLayoutV2</code> 升级成了多边形实例分割 <code>PP-DocLayoutV3</code>，并补上跨页表格/段落衔接：面对手机斜拍、装订页弯曲或倾斜红章，水平矩形框容易夹进干扰背景或切坏弯曲文本行，升级本质上正是在修补「上游裁剪定生死」这条架构边界。</p>"
      },
      {
        "title": "论文、本地实测与后续版本边界 + 工业场景迁移思考",
        "body": "<p>汇报或做工程选型前，必须把三套不同条件清清楚楚分开，绝不混用数字：</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"论文原版、本地 3090 实测与后续版本三方边界对照\"><table><thead><tr><th>对比维度</th><th>CVPR 2026 论文原版（v1 评测）</th><th>本次 RTX 3090 本地实测</th><th>后续开源演进（v1.5 / VL-1.8）</th></tr></thead><tbody><tr><td>布局定位</td><td>VRFM（RT-DETR 矩形框 + 6 层 Pointer Network）</td><td>官方 v1 组件 <code>PP-DocLayoutV2</code></td><td>v1.5 升级多边形 <code>PP-DocLayoutV3</code>；3.8.0 默认 VL-1.8</td></tr><tr><td>像素预算</td><td>L 档单区 <code>[3,136, 627,200]</code></td><td>官方默认 <code>[147,384, 2,822,400]</code>（与论文 L 档不同）</td><td>按新版配置自适应</td></tr><tr><td>图表与硬件</td><td>Table 6 开图表；A100 + vLLM + batch 512</td><td>默认关图表；RTX 3090 + 原生 <code>batch=1</code></td><td>支持图表/印章/跨页，高吞吐仍需 vLLM/SGLang</td></tr><tr><td>结论边界</td><td>1,355 页带 GT 基准（Overall 92.62）</td><td>8 页无 GT 推理验证（不自算精度）</td><td>评测集升级（VL-1.8 报告 OmniDocBench v1.6）</td></tr></tbody></table></div><p><b>把方法思想迁移回真实场景，该怎么理性取舍？</b></p><ul class=\"transfer-list\"><li><b>面向高速工业喷码在线检测：</b>千万不要照搬 0.9B 自回归 VLM 跑毫秒级在线产线（本次实测单页已达秒级）。真正值得迁移的是三条核心思想：① <b>粗定位聚焦有效区</b>（先把大面积包装背景切掉）；② <b>保持原始长宽比细读</b>（把清晰度留给反光下容易看混的 8/3、0/O）；③ <b>薄弱难例定向合成</b>（专门合成反光、低对比度和磨损字符喂给轻量在线识别器，必要时把紧凑 VLM 留作离线抽检或疑难复核）。</li><li><b>面向智能档案与知识库（RAG）系统：</b>单页解析只是起点，真正上线还必须补齐三项工程底座：① 保留页码、<code>block_bbox</code> 与原图实现可追溯核验；② 补上跨页合并表格/跨页长段衔接；③ 因默认 JSON 缺少 VLM 识别置信度，必须用业务字段正则校验、表头行列一致性检查和人工抽检兜住底线。</li></ul><div class=\"appendix-callout\"><b>延伸查阅：</b><a href=\"#app-refs\">附录 B5 · 查看完整官方版本时间线、术语速查与论文外部链接 →</a><span>需要系统复习全部术语或查阅官方仓库/CVPR 原文链接时点击。</span></div>"
      },
      {
        "title": "高频答辩追问演练与最终挑战",
        "body": "<p>学完六章后，先用下面 8 道高频追问检视自己能不能把「观察、证据、边界与待查假设」说圆，再完成底部的陌生文档 8 题最终挑战：</p><details class=\"optional-detail\"><summary>展开：8 道高频实验与架构追问自练</summary><p>挑一道追问，先写下你的判断和对应证据，再对照参考答法查漏补缺。</p><div data-widget=\"defense-trainer\"></div></details><div class=\"appendix-callout\"><b>准备课堂上台演讲？</b><a href=\"#report-plan\">进入独立的「课堂汇报模式」 →</a><span>切换上台版 20 页 / 机器学习 14 页双课件路线、按页码跳回知识点并启动脱稿演练。</span></div>"
      }
    ],
    "takeaway": "粗到细方案用 0.9B 紧凑参数在文档解析上实现了精度与吞吐兼顾，但受限于上游定位上限与自回归延迟；学会带着真实错例、版本边界和任务约束去做迁移判断，才算真正读透了这篇论文。",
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
    "bridge": "下面就是全课收官的「最终挑战（8 题）」——换一页从未见过的双栏跨表文档，独立把定位、排序、识别、排错与复述走完一遍。",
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
          "m8a",
          "复习评价指标（第 12 节）"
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
    "analysis": "论文原图、真实 RTX 3090 实测图与教学示意图均已分开标记，绝不混用。",
    "kind": "core",
    "chapterId": "ch6",
    "question": "在看清成绩和真实错例之后，粗到细方法的真正优势、脆弱前提和版本边界是什么？它能怎样理性迁移到工业喷码与智能档案系统？",
    "contextBridge": "第五章完成了论文基准与本地 RTX 3090 实测的定量核验；作为整门精读课程的真正最后一课，本节把真实错例剖析、上游漏检风险、三方版本边界、工业场景迁移和 8 题最终挑战融为一体，完成全课收束。"
  },
  {
    "id": "app-b1",
    "num": "B1",
    "kind": "appendix",
    "chapterId": "appendix",
    "returnTo": [
      "m5",
      "返回第 08 节 · 阅读排序"
    ],
    "part": "附录区",
    "shortTitle": "B1 · 阅读顺序计算细节",
    "title": "B1 · 阅读顺序的完整数学推导与手算示例",
    "question": "Pointer Network 里的 6 层 Transformer 自注意力如何更新区域向量？关系打分头又是怎样算出 0.82 这个先后概率的？",
    "contextBridge": "本附录承接第三章第 08 节（阅读排序），完整收纳论文 Figure 4 的向量投影、Self-Attention 手算示例、Sigmoid(1.5) ≈ 0.82 推导以及 Sigmoid vs Softmax 辨析。",
    "lead": "不需要强行背公式，沿着下面两个极简小数字算例，就能亲眼看清「向量 → 注意力加权 → 点积 → Sigmoid 概率 → 按列求和」每一步到底在算什么。",
    "duration": "参考附录",
    "ppt": "备用 B1",
    "pptIs": "备用 B1",
    "pptMl": "P06（延伸）",
    "slides": [
      13
    ],
    "slidesIs": [
      {
        "n": 10,
        "title": "两两比较如何恢复阅读顺序？",
        "cue": "展示 Figure 4 细节，演示 0.82 点积 + Sigmoid 以及为什么关系头不用 Softmax。",
        "img": "assets/paper/figure-4.png"
      }
    ],
    "slidesMl": [
      {
        "n": 6,
        "img": "assets/slides/p06.jpg"
      }
    ],
    "sections": [
      {
        "title": "一、前置手算：Self-Attention 怎样让每个块读懂整页版面？",
        "body": "<p>把一个区域的坐标 <code>[x1, y1, x2, y2]</code> 和类别标签压成一排数字，这排数字叫<b>向量（Embedding）</b>，里面有几个数字就叫几<b>维</b>。刚出来时每个块只带自己的信息；送进 6 层 Transformer 后，每个块会生成三排数字：<b>Query（Q）</b>像「我要找什么线索」，<b>Key（K）</b>像「别人贴着什么标签供匹配」，<b>Value（V）</b>像「匹配上后实际带走的信息」。</p><p><b>极简手算演示：</b>假设当前区域和另外两块区域的匹配得分算出来是 <code>[0, ln 3]</code>，经过 <b>Softmax</b> 归一化后变成注意力权重 <code>[0.25, 0.75]</code>（整行加起来等于 1）。设那两块的 Value 简化为单个数字 <code>2</code> 和 <code>6</code>，加权汇总结果就是 <code>0.25 × 2 + 0.75 × 6 = 5</code>。真实网络只是把单个数字换成多维向量，连叠 6 层后每个区域就吃透了全页的双栏和跨栏结构。</p>"
      },
      {
        "title": "二、对照 Figure 4 亲手算出 0.82（点积 + Sigmoid）",
        "body": "<figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4.png\" data-caption=\"正文 Figure 4 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure 4\"><img src=\"assets/paper/figure-4.png\" alt=\"正文 Figure 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4</b>　上排经过 RT-DETR 与位置/类别编码进入 6 层 Transformer，下排经关系头点积、Sigmoid、反向补全与列求和得出顺序。</figcaption></figure><figure class=\"teaching-flow\"><ol><li>框坐标和类别</li><li>位置与类别 Embedding</li><li>6 层 Transformer 上下文更新</li><li>关系头投影 Q / K</li><li>点积 + Sigmoid → 0.82</li></ol><figcaption>Figure 4 中产生矩阵两两先后分数的完整路径。</figcaption></figure><p><b>手算 0.82（教学数值）：</b>经过 6 层 Transformer 更新后，关系打分头为每个区域投影出专用于比先后的 <code>q</code> 和 <code>k</code>。设区域 A 的 <code>q<sub>A</sub> = [1, 0.5]</code>，区域 B 的 <code>k<sub>B</sub> = [1, 1]</code>。点积即对应位相乘再相加：<code>1×1 + 0.5×1 = 1.5</code>。把它代入 Sigmoid 函数 <code>σ(1.5) = 1 / (1 + e<sup>−1.5</sup>) ≈ 0.818</code>，四舍五入得 <b>0.82</b>；反方向「B 先于 A」的概率用 <code>1 − 0.82 = 0.18</code> 补全。</p><details class=\"optional-detail\" open><summary>高频追问：为什么关系打分头用 Sigmoid，而 Transformer 注意力里用 Softmax？</summary><p>因为排序关系是<b>每对区域独立判断</b>——区域 A 完全可以同时排在 B、C、D 三块前面，不需要整行概率相加等于 1，所以各自用 Sigmoid 压进 <code>(0, 1)</code> 即可；而 Self-Attention 是在给所有参考对象分配「注意力比例」，整行权重必须加起来等于 1，因此使用 Softmax。</p></details>"
      }
    ],
    "takeaway": "Transformer 自注意力用 Softmax 汇总整页上下文，Pointer Network 关系头用点积 + Sigmoid 独立判断每对区域先后，再经反向补全与按列求和得到阅读顺序。",
    "talk": "遇到老师追问 0.82 怎么算时，直接打开 Figure 4 讲两步：6 层 Transformer 拿全页上下文，关系头做 Q·K 点积过 Sigmoid 独立打分。",
    "practice": "口述一遍 Sigmoid 与 Softmax 在本模块里的不同作用。",
    "bridge": "",
    "refs": [
      "CVPR 2026 正文 §3.1.1, Figure 4",
      "官方 PP-DocLayoutV2 开源排序后处理实现"
    ],
    "rehearsalRubric": [
      "能讲清 Q/K/V 在 Self-Attention 中的通俗分工。",
      "能手算点积与 Sigmoid(1.5) ≈ 0.82。",
      "能说明关系头为何用 Sigmoid 而不用 Softmax。"
    ],
    "quiz": [],
    "facts": "CVPR 2026 正文 §3.1.1, Figure 4",
    "analysis": "本附录不计入核心 15 节学习进度，供深入数学推导和答辩备查。"
  },
  {
    "id": "app-b2",
    "num": "B2",
    "kind": "appendix",
    "chapterId": "appendix",
    "returnTo": [
      "m7",
      "返回第 11 节 · 模型训练"
    ],
    "part": "附录区",
    "shortTitle": "B2 · 训练超参数与数据规模",
    "title": "B2 · 训练超参数、Table 1 原表与数据口径核对",
    "question": "VRFM 和 0.9B VLM 具体的学习率、批次大小、图像像素预算和上下文长度是多少？论文里三套「两阶段」怎样避免混说？",
    "contextBridge": "本附录承接第四章第 11 节（模型训练），提供论文 Table 1 原始超参数表、Figure S1 数据构建图和精确的数据统计口径。",
    "lead": "汇报中若被追问训练超参数、冻结范围或 29M/2.7M 数据口径，直接对照本附录的原始论文表作答。",
    "duration": "参考附录",
    "ppt": "备用 B2",
    "pptIs": "备用 B2",
    "pptMl": "P08（延伸）",
    "slides": [
      16
    ],
    "slidesIs": [
      {
        "n": 14,
        "title": "模型如何获得这些能力？",
        "cue": "展示 Table 1 原表，核对两阶段可训练组件、29M/2.7M 口径及 GCE 排序损失。",
        "img": "assets/paper/table-1.png"
      }
    ],
    "slidesMl": [
      {
        "n": 8,
        "img": "assets/slides/p08.jpg"
      }
    ],
    "sections": [
      {
        "title": "一、论文 Table 1 原表与两阶段训练配置",
        "body": "<figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-1.png\" data-caption=\"正文 Table 1 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Table 1\"><img src=\"assets/paper/table-1.png\" alt=\"正文 Table 1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 1</b>　完整记录 0.9B VLM 阶段 1（预适配）与阶段 2（指令微调）的数据规模、像素预算、上下文长度、学习率与批次配置。</figcaption></figure><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"三套两阶段概念辨析\"><table><thead><tr><th>三套容易混的「两阶段」</th><th>第一阶段</th><th>第二阶段</th></tr></thead><tbody><tr><td>系统推理（Inference）</td><td>粗阶段 VRFM：整页定位、分类、排顺序</td><td>细阶段 0.9B VLM：按框裁图并按指令精细识别</td></tr><tr><td>VRFM 训练</td><td>RT-DETR 从 PP-DocLayout Plus-L 初始化学检测</td><td>冻结 RT-DETR 核心，用成对标签与 GCE 训 Pointer Network</td></tr><tr><td>0.9B VLM 训练</td><td>29M 图文样本预适配（Table 1 标 All 可训练）</td><td>2.7M 指令样本任务微调（Table 1 标 All 可训练）</td></tr></tbody></table></div><div class=\"evidence-note\"><span>数据规模准确口径</span>29M 与 2.7M 分别是 VLM 阶段 1 和阶段 2 的训练样本规模；由于论文未公布两阶段样本的重叠去重比例，<b>绝不可把两者相加宣称「总计 31.7M 独立不重复样本」</b>。同时须向老师说明：本次本地 RTX 3090 实验使用官方预训练权重做推理验证，未重跑千万级训练。</div>"
      },
      {
        "title": "二、数据自动精修管线原图（Figure S1）",
        "body": "<figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s1.png\" data-caption=\"补充材料 Figure S1 · 论文原图裁剪，未修改图内内容\" aria-label=\"放大 Figure S1\"><img src=\"assets/paper/figure-s1.png\" alt=\"补充材料 Figure S1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S1</b>　多来源汇聚 → PP-StructureV3 伪标注初稿 → 大 VLM 精修 → 幻觉过滤 → 难例定向合成。</figcaption></figure>"
      }
    ],
    "takeaway": "备查训练超参数时紧扣 Table 1 原表，分清三套「两阶段」，且绝不将 29M 与 2.7M 直接相加。",
    "talk": "被问到学习率、批次、上下文长度或冻结细节时，直接切到 Table 1 原表逐项核对。",
    "practice": "口述一遍系统推理、VRFM 训练和 VLM 训练这三套「两阶段」分别指什么。",
    "bridge": "",
    "refs": [
      "CVPR 2026 正文 §3.2–3.3, Table 1",
      "补充材料 §I, Figure S1"
    ],
    "rehearsalRubric": [
      "能准确分清三套「两阶段」。",
      "能解释为何 29M 与 2.7M 不能简单相加。"
    ],
    "quiz": [],
    "facts": "CVPR 2026 正文 Table 1；补充材料 Figure S1",
    "analysis": "本附录不计入核心 15 节学习进度，供查阅完整训练配置。"
  },
  {
    "id": "app-b3",
    "num": "B3",
    "kind": "appendix",
    "chapterId": "appendix",
    "returnTo": [
      "m8",
      "返回第 13 节 · 论文实验"
    ],
    "part": "附录区",
    "shortTitle": "B3 · 分辨率预算与补充实验",
    "title": "B3 · 分辨率预算、元素级原表与多显卡吞吐实测",
    "question": "表格、文字、公式、图表和 109 语种的完整元素级原始数据表分别怎样？论文在消费级 GPU（Table S4）上测出的吞吐和显存又是多少？",
    "contextBridge": "本附录承接第五章第 13 节（论文实验），完整汇总论文正文 Tables 3–6 与补充材料 Tables S2–S4 原表，供逐项核验和答辩抽查。",
    "lead": "这里保留了所有元素级评测与补充材料原表，确保主线阅读保持清爽的同时，每一项论文数据都能一秒追溯到原图。",
    "duration": "参考附录",
    "ppt": "备用 B3",
    "pptIs": "备用 B3",
    "pptMl": "P10–P12（延伸）",
    "slides": [
      17,
      18,
      19,
      20,
      21
    ],
    "slidesIs": [
      {
        "n": 16,
        "title": "主实验与布局模块对照",
        "cue": "需要展开元素级亮短板（TEDS-S 0.9420 vs 0.9539、109 语种、图表 0.8440）或消费级 GPU 吞吐时切这里。",
        "img": "assets/paper/table-3.png"
      }
    ],
    "slidesMl": [
      {
        "n": 11,
        "img": "assets/slides/p11.jpg"
      }
    ],
    "sections": [
      {
        "title": "一、元素级评测总览（Tables 3–6 & Table S3）",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"元素级与多语言评测结果总表\"><table><thead><tr><th>论文原表</th><th>评测集与输入</th><th>核心结果与亮点/短板</th></tr></thead><tbody><tr><td>Table 3（表格块）</td><td>OmniDocBench-Table-block（直接给表格裁图）</td><td>综合 TEDS <b>0.9046</b> 第一；但<b>纯结构 Structural TEDS 0.9420 略低于 MinerU2.5 的 0.9539</b>。</td></tr><tr><td>Table 4（文字块）</td><td>17,148 块、9 类文档</td><td>9 类全部第一或并列第一（学术论文 0.021，最难的是试卷 0.115）。</td></tr><tr><td>Table 5（公式块）</td><td>1,050 张公式裁图</td><td>Overall CDM <b>0.9404</b>（英 0.9773 / 中 0.9035），显著领先 MinerU2.5（0.9187）。</td></tr><tr><td>Table 6（图表块）</td><td>1,801 张中英文内部人工核验图表</td><td>RMS-F1 <b>0.8440</b> > PP-StructureV3（0.8060）> Qwen2.5-VL-72B（0.7300）；MinerU2.5 / dots.ocr / MonkeyOCR 均缺该能力。</td></tr><tr><td>Table S3（多语言）</td><td>10 种代表文字（共支持 109 语种）</td><td>低资源复杂文字优势悬殊：泰卢固语 0.011（竞品 0.758–0.937）、阿拉伯语 0.122、日语 0.086。</td></tr></tbody></table></div><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-3.png\" data-caption=\"正文 Table 3 · 表格块评测\" aria-label=\"放大 Table 3\"><img src=\"assets/paper/table-3.png\" alt=\"正文 Table 3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 3</b>　留意 Structural TEDS 列中 MinerU2.5 为 0.9539，高于 PaddleOCR-VL 的 0.9420。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-4.png\" data-caption=\"正文 Table 4 · 九类文字块\" aria-label=\"放大 Table 4\"><img src=\"assets/paper/table-4.png\" alt=\"正文 Table 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 4</b>　9 类文档文字块归一化编辑距离（越低越好）。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-5.png\" data-caption=\"正文 Table 5 · 公式块 CDM\" aria-label=\"放大 Table 5\"><img src=\"assets/paper/table-5.png\" alt=\"正文 Table 5\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 5</b>　1,050 块公式 CDM 对比。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-6.png\" data-caption=\"正文 Table 6 · 图表块 RMS-F1\" aria-label=\"放大 Table 6\"><img src=\"assets/paper/table-6.png\" alt=\"正文 Table 6\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 6</b>　1,801 张中英文内部图表基准 RMS-F1。</figcaption></figure><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s3.png\" data-caption=\"补充材料 Table S3 · 多语言对比\" aria-label=\"放大 Table S3\"><img src=\"assets/paper/table-s3.png\" alt=\"补充材料 Table S3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S3</b>　10 种代表语种文本编辑距离对比（越低越好）。</figcaption></figure>"
      },
      {
        "title": "二、多显卡吞吐与显存补充表（Table S4）",
        "body": "<p>Table S4 展示了论文在不同服务器和消费级显卡上配合加速后端的吞吐与显存表现，阅读时务必与我们第 14 节单卡原生 Paddle <code>batch=1</code> 的测量条件区分开。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s4.png\" data-caption=\"补充材料 Table S4 · 多显卡效率对比\" aria-label=\"放大 Table S4\"><img src=\"assets/paper/table-s4.png\" alt=\"补充材料 Table S4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S4</b>　核对不同 GPU 硬件、推理框架和显存占用。</figcaption></figure>"
      }
    ],
    "takeaway": "元素级评测完整呈现了文字/公式/多语种/图表的优势与纯表格结构（TEDS-S 0.9420 vs 0.9539）短板；跨显卡比较速度时须先对齐后端与批大小。",
    "talk": "若台下追问多语言、图表、表格纯结构短板或消费级显卡吞吐，直接切到本附录对应原表核查。",
    "practice": "说明 Table 2（整页表格 TEDS）与 Table 3（单块裁图表格 TEDS-S）为什么输入条件不同。",
    "bridge": "",
    "refs": [
      "CVPR 2026 正文 Tables 3–6",
      "补充材料 Tables S2–S4"
    ],
    "rehearsalRubric": [
      "能准确说出 Table 3 中 TEDS-S 的相对短板。",
      "能说明 Table 6 图表解析是多个竞品缺失的能力。"
    ],
    "quiz": [],
    "facts": "CVPR 2026 正文 Tables 3–6；补充材料 Tables S2–S4",
    "analysis": "本附录不计入核心 15 节学习进度，供完整核对论文补充实验表。"
  },
  {
    "id": "m9",
    "num": "B4",
    "title": "B4 · RTX 3090 复现环境、权重核验与排障手册",
    "ppt": "备用 B4",
    "duration": "约 15 分钟",
    "slides": [
      22
    ],
    "lead": "被老师或同行追问「这 8 页到底怎么跑出来的、环境怎么配、遇到报错怎么解」时，直接对照这里的真实配置、命令和排障记录。",
    "goal": "能用大白话讲清 Conda 隔离环境、驱动/框架/权重各自管什么、如何确认跑的是论文原版 v1 且真用了 GPU，并复盘本次遇到的三个真实环境坑。",
    "sections": [
      {
        "title": "一、软件栈分工与三道原版 v1 实证核验",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"RTX 3090 本地软件栈\"><table><thead><tr><th>层级</th><th>本次实测版本（脱敏记录）</th><th>大白话分工</th><th>怎么确认装对了？</th></tr></thead><tbody><tr><td>GPU 显卡与驱动</td><td>RTX 3090（24 GB）· 驱动 550.163.01</td><td>干重活的算力车间；驱动支持最高 CUDA 12.4。</td><td>终端敲 <code>nvidia-smi</code> 可见 RTX 3090 与 24576 MiB 显存。</td></tr><tr><td>独立 Conda 环境</td><td>新建隔离环境 · Python 3.11.16</td><td>给自己单独隔出实验室，绝不弄坏他人旧环境。</td><td>敲 <code>which python</code> 指向自己的新环境目录。</td></tr><tr><td>深度学习框架</td><td>PaddlePaddle-GPU 3.2.1（cu118）</td><td>把神经网络计算送进显卡执行的底层引擎。</td><td><code>paddle.is_compiled_with_cuda()</code> 返回 <code>True</code>。</td></tr><tr><td>流水线与 API</td><td>PaddleX 3.3.12 + PaddleOCR 3.3.2</td><td>串起「布局 → 裁图 → 0.9B 识别 → 拼 Markdown」的管家。</td><td>查 <code>PaddleOCR-VL.yaml</code> 确认默认加载原版两阶段组件。</td></tr><tr><td>模型权重</td><td>PP-DocLayoutV2 + PaddleOCR-VL-0.9B</td><td>学过海量文档的参数文件。</td><td>核对本地文件体积与 SHA256 哈希指纹。</td></tr></tbody></table></div><p>按 2026-12-16 核对的官方记录，PaddleOCR 3.8.0 已默认加载 PaddleOCR-VL-1.8。为了锁死论文原版 v1，我们保留了三道实证：① 锁定 <code>paddleocr==3.3.2</code> 与 <code>paddlex==3.3.12</code>；② 核验 <code>PaddleOCR-VL.yaml</code> 组件名；③ 留存权重体积与 SHA256 前 16 位：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"原版 v1 权重体积与 SHA256 指纹\"><table><thead><tr><th>模块角色</th><th>官方模型名</th><th>权重文件</th><th>实测体积</th><th>SHA256（前 16 位）</th></tr></thead><tbody><tr><td>粗阶段布局与排序（VRFM）</td><td>PP-DocLayoutV2</td><td>inference.pdiparams</td><td>202.34 MB</td><td><code>45404a84c9fdf91d</code></td></tr><tr><td>细阶段区域识别 VLM</td><td>PaddleOCR-VL-0.9B</td><td>model.safetensors</td><td>1,828.44 MB</td><td><code>3085f1042e184f68</code></td></tr><tr><td>普通 OCR 基线对照</td><td>PP-OCRv5_server_det/rec</td><td>官方本地缓存</td><td>—</td><td>官方默认缓存</td></tr></tbody></table></div><div class=\"evidence-note\"><span>配置加分发现</span>查核已下载的 <code>preprocessor_config.json</code> 发现，官方发布权重默认 <code>min_pixels = 147,384</code>、<code>max_pixels = 2,822,400</code>，与论文评测 L 档的 <code>[3,136, 627,200]</code> 并不完全一致，因此我们严格标明这是「原版模型默认推理验证」。</div>"
      },
      {
        "title": "二、三次真实环境排障记录",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"三次真实排障与解决思路\"><table><thead><tr><th>真实报错现象</th><th>根因</th><th>解决方式</th><th>可迁移工程习惯</th></tr></thead><tbody><tr><td><b>坑 1：</b>旧 Paddle 3.0.0 加载 <code>PP-DocLayoutV2</code> 报 <code>Type of attribute: strides is not right</code></td><td>新版 PIR 静态图算子属性格式高于旧框架支持上限。</td><td>不改旧环境，新建 Python 3.11 Conda 环境并装 <code>paddlepaddle-gpu==3.2.1</code>。</td><td>遇算子序列化报错先查框架版本下限；公用服务器务必环境隔离。</td></tr><tr><td><b>坑 2：</b>拉权重长时间卡死无输出</td><td>默认连向 HuggingFace，海外直连卡在 TCP 握手（<code>SYN-SENT</code>）。</td><td>显式设置 <code>PADDLE_PDX_MODEL_SOURCE=BOS</code> 切官方国内源。</td><td>卡下载时先看网络连接目标，优先切官方国内镜像源。</td></tr><tr><td><b>坑 3：</b>首帧推理报 <code>only 0-dimensional arrays can be converted to Python scalars</code></td><td>环境装了 <code>numpy 2.4.6</code>，移除隐式标量转换与 PaddleX 3.3.12 冲突。</td><td>降级到 <code>numpy==1.26.4</code>，全部 8 页一次跑通。</td><td>遇数组转标量或废弃 API 报错，第一时间查 NumPy 是否误升 2.x。</td></tr></tbody></table></div>"
      },
      {
        "title": "三、10 行最小可运行代码、GPU 真伪核验与工作量估算",
        "body": "<div class=\"code-card\"><div class=\"code-head\"><span>终端环境自检命令</span><button type=\"button\" class=\"copy-code-btn\" data-copy-code>复制</button></div><pre class=\"code-body\"><code class=\"bash\">conda activate &lt;你的隔离环境名&gt;\nexport PADDLE_PDX_MODEL_SOURCE=BOS\nexport PADDLE_PDX_DISABLE_MODEL_SOURCE_CHECK=True\npython -c \"import paddle, paddleocr, numpy; print(paddle.__version__, paddle.is_compiled_with_cuda(), paddleocr.__version__, numpy.__version__)\"</code></pre></div><div class=\"code-card\"><div class=\"code-head\"><span>10 行核心推理代码（输出可视化图、JSON 与 Markdown）</span><button type=\"button\" class=\"copy-code-btn\" data-copy-code>复制</button></div><pre class=\"code-body\"><code class=\"python\">from paddleocr import PaddleOCRVL\n\npipeline = PaddleOCRVL(\n    use_doc_orientation_classify=False,\n    use_doc_unwarping=False,\n    use_layout_detection=True,   # 开启粗阶段 PP-DocLayoutV2\n    use_chart_recognition=False, # 本次保持默认关闭图表转表\n    device=\"gpu:0\",\n)\nres = list(pipeline.predict(\"samples/08_real_mixed_page.png\"))[0]\nres.save_to_img(\"out\")\nres.save_to_json(\"out\")\nres.save_to_markdown(\"out\")</code></pre></div><p><b>如何确认程序真在用 RTX 3090 而非回退 CPU？</b>看三处实证：① 启动日志打印 <code>cuda: True</code> 与 <code>gpu_cnt: 1</code>；② 推理期间 <code>nvidia-smi</code> 显存从空闲约 700 MiB 跃升至 <b>5,528–5,764 MiB</b>；③ 单页耗时 9–26 秒（若掉到 CPU，0.9B 单页往往需要数分钟）。</p><p><b>为什么选 8 页而不盲目跑全量 1,355 页？</b>把本地原生均值 <code>16.1 秒/页</code> 填入下方估算器，立即可见原生单卡跑全量纯推理就要 <b>6 小时以上</b>，还需另配公式 CDM 渲染环境。因此课堂验证优先精选覆盖 5 类典型版面的 8 页公开文档并做同页 OCR 对照。</p><div data-widget=\"reproduction\" data-default-sec=\"16.1\"></div>"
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
    "part": "附录区",
    "shortTitle": "B4 · 3090 复现环境与排障",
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
    ],
    "kind": "appendix",
    "chapterId": "appendix",
    "returnTo": [
      "m11",
      "返回第 14 节 · RTX 3090 实测"
    ],
    "question": "这套 RTX 3090 实测环境具体怎么搭建？怎样证明跑的是论文原版 v1 且真用了 GPU？踩过的三个环境坑怎么解？",
    "contextBridge": "本附录承接第五章第 14 节（本地复现），把软件栈、权重 SHA256 校验、三次真实排障、10 行可复制代码和全量耗时估算器独立收纳在此，既不打断结课收尾，又方便随时动手复现。"
  },
  {
    "id": "app-refs",
    "num": "B5",
    "kind": "appendix",
    "chapterId": "appendix",
    "returnTo": [
      "m0b",
      "返回第 03 节 · PaddleOCR 路线"
    ],
    "part": "附录区",
    "shortTitle": "B5 · 版本、术语与来源资料",
    "title": "B5 · 版本对照、官方实现、30 秒术语表与来源资料",
    "question": "PaddleOCR 套件与模型的版本演进怎么对应？课程里出现的英文缩写和术语分别是什么意思？所有论文和官方资料去哪里核验？",
    "contextBridge": "本附录集中收纳全课的版本对照、CVPR/arXiv 标题核验、30 秒大白话术语速查表、五类证据标签说明和全部外部一手资料链接。",
    "lead": "遇到陌生缩写、记不清哪个版本号对应哪篇论文，或者想直接打开 CVPR 2026 原文与官方仓库时，随时来这里一键速查。",
    "duration": "参考附录",
    "ppt": "资料与术语",
    "pptIs": "资料索引",
    "pptMl": "资料索引",
    "slides": [
      1
    ],
    "slidesIs": [],
    "slidesMl": [],
    "sections": [
      {
        "title": "一、30 秒核心术语大白话速查表",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"PaddleOCR-VL 30 秒核心术语速查\"><table><thead><tr><th>术语 / 缩写</th><th>一句话大白话意思</th><th>去哪一节细学</th></tr></thead><tbody><tr><td><b>Patch（图像小块）</b></td><td>铺在图片上的固定方格纸（如 14×14 像素一格），白边也会被切进去。</td><td><a href=\"#m2a\">04 视觉编码</a></td></tr><tr><td><b>视觉特征 / 视觉 Token</b></td><td>每个 Patch 经视觉编码器抽出一排特征数字，再把相邻 2×2 四格合并成 1 个视觉 Token 送给语言模型。</td><td><a href=\"#m2a\">04 视觉编码</a></td></tr><tr><td><b>VRFM / PP-DocLayoutV2</b></td><td>粗阶段布局与排序模块（论文称 VRFM，官方开源 v1 实现叫 PP-DocLayoutV2），负责画框、分类、排顺序。</td><td><a href=\"#m3\">06 整体架构</a></td></tr><tr><td><b>RT-DETR</b></td><td>粗阶段负责一次前向找框、分 25 类和打检测分的目标检测器。</td><td><a href=\"#m4\">07 区域定位</a></td></tr><tr><td><b>Pointer Network</b></td><td>6 层 Transformer + 关系打分头，用「两两比先后 + 按列求和」排出双栏与跨栏阅读顺序。</td><td><a href=\"#m5\">08 阅读排序</a></td></tr><tr><td><b>NaViT 动态分辨率</b></td><td>在像素预算内尽量保留裁图原始长宽比，不把细长公式强行压扁成正方形。</td><td><a href=\"#m6\">09 区域识别</a></td></tr><tr><td><b>2 层 MLP 投影器</b></td><td>把 2×2 合并后的 4608 维视觉特征翻译成语言模型能收的 1024 维向量的桥梁。</td><td><a href=\"#m6\">09 区域识别</a></td></tr><tr><td><b>OTSL</b></td><td>模型内部用来快速稳定输出复杂合并表格的紧凑结构速记，交付前无损转成 HTML。</td><td><a href=\"#m6\">09 区域识别</a></td></tr><tr><td><b>IoU（交并比）</b></td><td>两个框重叠面积除以合并总面积，用于匹配检测框与评估框重合度。</td><td><a href=\"#m4\">07 区域定位</a></td></tr><tr><td><b>Text Edit / CDM / TEDS</b></td><td>分别衡量文字改错成本、公式渲染空间匹配度、表格结构+内容保真度的三大核心指标。</td><td><a href=\"#m8a\">12 评价指标</a></td></tr></tbody></table></div>"
      },
      {
        "title": "二、官方版本演进对照与 CVPR / arXiv 论文信息",
        "body": "<p>按 2026-12-16 核对的官方发布记录，PaddleOCR 套件已更新至 <a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0\" target=\"_blank\" rel=\"noopener\">PaddleOCR 3.8.0 ↗</a>。套件、普通认字模型和 VLM 文档解析产线各有独立版本号：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"PaddleOCR 官方能力线与版本核对\"><table><thead><tr><th>能力线</th><th>官方最新版本</th><th>本课锁定用法</th></tr></thead><tbody><tr><td>普通文字行识别</td><td><a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.7.0\" target=\"_blank\" rel=\"noopener\">PP-OCRv6 ↗</a>（2026-06-11 随 3.7.0 发布，支持 50 语种）</td><td>第 01 / 14 节展示本机实测的 <b>PP-OCRv5</b>（2025 随 3.0 发布）真实文字行输出。</td></tr><tr><td>多模块文档解析</td><td>PP-StructureV3</td><td>论文对照基线，亦用于辅助生成训练伪标注初稿。</td></tr><tr><td>VLM 文档解析</td><td><a href=\"https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0\" target=\"_blank\" rel=\"noopener\">PaddleOCR-VL-1.8 ↗</a>（2026-12-03 随 3.8.0 发布，评测用 OmniDocBench v1.6）；2026-01 曾发 VL-1.5</td><td>本课精读 2025 开源、发表于 CVPR 2026 的原版 <b>PaddleOCR-VL v1</b>（PP-DocLayoutV2 + 0.9B）。</td></tr></tbody></table></div><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"CVPR 2026 论文与 arXiv 技术报告对照\"><table><thead><tr><th>核对项</th><th>准确信息</th></tr></thead><tbody><tr><td>CVPR 2026 正式标题</td><td><i>Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing</i>（CVPR 2026, pp. 16655–16665，百度与西安交通大学团队）</td></tr><tr><td>arXiv 技术报告标题</td><td><i>PaddleOCR-VL: Boosting Multilingual Document Parsing via a 0.9B Ultra-Compact Vision-Language Model</i>（arXiv:2510.14528）</td></tr><tr><td>三项核心贡献</td><td>① 粗到细解耦架构（VRFM + 0.9B VLM）；② 0.9B 小参数取得 OmniDocBench v1.5 92.62 并支持 109 语种与图表解析；③ 3,000 万级自动伪标注、精修过滤与难例定向合成管线。</td></tr></tbody></table></div>"
      },
      {
        "title": "三、五类证据来源标记与一手外部链接",
        "body": "<p>全站严格区分论文原图、RTX 3090 实测产物（2026-12-14 脱敏记录，局部图按真实输出框重建）与教学示意图，绝不混用或伪造数据：</p><div class=\"source-legend\"><span class=\"tag fact\">论文事实</span><span class=\"tag real-exp\">RTX 3090 实测</span><span class=\"tag implementation\">官方实现</span><span class=\"tag teaching\">教学简化</span><span class=\"tag analysis\">分析判断</span></div><div class=\"source-links\"><a href=\"https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_Boosting_Document_Parsing_Efficiency_and_Performance_with_Coarse-to-Fine_Visual_Processing_CVPR_2026_paper.pdf\" target=\"_blank\" rel=\"noopener\">CVPR 2026 正文 PDF ↗</a><a href=\"https://openaccess.thecvf.com/content/CVPR2026/supplemental/Cui_Boosting_Document_Parsing_Efficiency_and_Performance_with_Coarse-to-Fine_Visual_Processing_CVPR_2026_supplemental.pdf\" target=\"_blank\" rel=\"noopener\">CVPR 2026 补充材料 ↗</a><a href=\"https://www.paddleocr.ai/main/en/version3.x/pipeline_usage/PaddleOCR-VL.html\" target=\"_blank\" rel=\"noopener\">官方 Pipeline 文档 ↗</a><a href=\"https://huggingface.co/PaddlePaddle/PaddleOCR-VL\" target=\"_blank\" rel=\"noopener\">PaddleOCR-VL-0.9B 权重 ↗</a><a href=\"https://huggingface.co/PaddlePaddle/PP-DocLayoutV2\" target=\"_blank\" rel=\"noopener\">PP-DocLayoutV2 布局权重 ↗</a><a href=\"https://github.com/opendatalab/OmniDocBench/tree/v1_5\" target=\"_blank\" rel=\"noopener\">OmniDocBench v1.5 基准 ↗</a></div>"
      }
    ],
    "takeaway": "善用本附录的版本对照、术语表和一手论文链接，能把论文原版、官方最新产线和本地实测版本界定得一清二楚。",
    "talk": "如被问到最新版本号或论文正式标题，直接翻开这里的一手链接与对照表。",
    "practice": "挑三个不熟的术语，用自己的大白话复述一遍。",
    "bridge": "",
    "refs": [
      "CVPR 2026 正文与补充材料",
      "PaddleOCR 3.7.0 / 3.8.0 官方发布说明",
      "OmniDocBench v1.5 官方仓库"
    ],
    "rehearsalRubric": [
      "能准确说出 CVPR 正式标题与 arXiv 报告标题的侧重点差异。",
      "能分清论文 v1、实测 v1/v5 与最新官方产线版本。"
    ],
    "quiz": [],
    "facts": "CVPR 2026 正文与补充材料；PaddleOCR 官方发布记录（核对至 2026-12-16）",
    "analysis": "本附录不计入核心 15 节学习进度，作为全站资料中心与术语字典。"
  }
];
const BACKUP_PAGES = [
  [
    "B1",
    "阅读顺序的计算细节",
    "#app-b1"
  ],
  [
    "B2",
    "训练超参数与数据规模",
    "#app-b2"
  ],
  [
    "B3",
    "分辨率预算与补充实验",
    "#app-b3"
  ],
  [
    "B4",
    "RTX 3090 复现环境与排障",
    "#m9"
  ],
  [
    "B5",
    "版本对照、术语表与来源资料",
    "#app-refs"
  ]
];

const modules = [
  {
    "id": "m1",
    "num": "01",
    "title": "一页论文，怎样变成可继续使用的内容",
    "ppt": "P02（P01 为封面）",
    "duration": "约 10 分钟",
    "slides": [
      1,
      2
    ],
    "lead": "读一页论文时，我们会看标题、分栏和表头。程序也需要这些线索，才知道读出来的字和数字该放在哪里。",
    "goal": "能沿一页论文说明文档解析要恢复哪些内容与关系，并解释三类做法各自把计算放在哪里、要付出什么代价。",
    "sections": [
      {
        "title": "一页论文，人怎样读，程序收到什么",
        "body": "<p>翻到一页论文，你大概会先看标题。正文分成两栏时，通常读完左栏才转到右栏。碰到表格，你会沿行找方法，沿列找指标，这样才知道某个分数是谁的。公式也一样，写在右上角的小字和写在下一行的字，意思可能完全不同。</p><p>如果要用程序批量整理几十篇论文，做一张方法与分数的对照表，程序也得知道每个数属于哪一行、哪一列。它还要知道哪里是段落、哪里是公式，以及读完一块之后接哪一块。字都读对了，分数挂错了方法，对照表照样会错。</p><p>这篇论文从页面图像开始。扫描、拍照或把 PDF 页面渲染成图片，都能得到这样的输入。有些 PDF 带可选中的文字。即使有字符和位置，也需要确认段落、表格单元格和阅读顺序是否已被正确记录。</p><p>看下面这张教学页。先从标题往下找左右栏，注意公式放在哪栏，表格和图注又分别跟着什么。</p><div class=\"evidence-note\"><span>教学简化</span>这张页面、区域框和识别示例都由课程手工制作。</div><div data-widget=\"document\" data-stage=\"0\"></div><p>在这页上，可以从跨栏标题读到左栏的正文、公式和表格，再转向右栏的正文、图表和图注。点“只有文字”和“结构化结果”做个对照。比如表格里的 90，保留行列关系后才知道它是 Region model 的分数。</p>"
      },
      {
        "title": "把内容和关系一起保存",
        "body": "<p>把页面转为能检索、对照和重建的资料，就是这里说的文档解析。内容包括文字、公式和表格里的值。结构记录区域的类别和边界，也记录行列、公式上下标和阅读顺序。整理这页表格时，分数和它所在的单元格都要保留。</p><p>保存格式可以不同。Markdown 用简短标记组织标题、段落、列表和表格，适合人读和继续编辑；JSON 用字段与列表保存程序要用的数据，适合检索、对照和入库。两种文件都需要可靠的内容与结构，差别主要在表达方式。</p><p>补充材料给出真实文档的解析案例。先看左侧原页，再看右侧 Markdown：标题、段落、表格和公式在输出里各自落在什么位置。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s5.png\" data-caption=\"补充材料 Figure S5 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure S5\"><img src=\"assets/paper/figure-s5.png\" alt=\"补充材料 Figure S5\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S5</b>　补充材料展示了书籍、教材与学术论文的布局和 Markdown 输出。先看原页与解析结果如何对应。</figcaption></figure><p>这项任务做到能用的公式和表格就完成了。要判断表格能否支持论文结论，还要读作者的实验设置。</p>"
      },
      {
        "title": "三条路线：把计算放在不同位置",
        "body": "<p>OCR 从图像里读出文字。要把整页恢复成有结构的文档，还要安排布局、排序和其他内容识别。Pipeline 是把多步串起来的流程。VLM 是视觉语言模型，收到图像和文字指令后能生成文字或带结构的内容。读下表时，留意三种做法分别把这些活交给谁。</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>方法</th><th>处理方式</th><th>论文讨论的困难</th></tr></thead><tbody><tr><td>传统 Pipeline</td><td>布局检测后，分别调用文字、表格、公式等专用模型，再组合结果。</td><td>模块多，前面的漏检或错裁会传到后面。</td></tr><tr><td>通用 VLM</td><td>让视觉语言模型读取整页并生成输出。</td><td>高分辨率输入成本高；复杂页面可能编出原图没有的内容，或识别错误、顺序混乱。</td></tr><tr><td>专用文档 VLM</td><td>为文档任务设计整页生成或先定位再识别的流程。</td><td>整页输出很长时，生成难度与开销增加；让模型直接生成元素坐标时，在密集页面可能把框的位置写偏。</td></tr></tbody></table></div><p>这些做法也能组合。传统 Pipeline 可以先做版面分析再裁图，专用 VLM 也可以作为 Pipeline 的一个环节。论文在正文 §1–2 用代表方法说明各自的困难。</p>"
      },
      {
        "title": "问题收窄：精细识别的计算该用在哪里？",
        "body": "<p>小字、密集公式和表格线都需要足够清楚的图像。一页文档里同时有页边、空白和不需要转录的装饰；如果整页都按最高清晰度处理，大量计算会花在与任务无关的地方。</p><p>作者尝试先找出哪些区域需要读，再对这些区域做精细识别。论文把这种做法叫 Coarse-to-Fine，也就是先粗后细。这样安排能省多少计算，得先看页面上有多少区域需要仔细处理。</p>"
      }
    ],
    "example": "",
    "takeaway": "文档解析既要读对字，也要保留版面关系。表格里的分数放错了行，字再准也没法拿去比较。",
    "talk": "P02 先从那页合成文档讲起：人读时用了哪些版面线索，程序缺的又是哪些记录。再用 Figure S5 对照真实解析结果，最后把三类路线说成对同一成本问题的不同回答，落到 Coarse-to-Fine。",
    "bridge": "一页里有多少地方需要精细识别？先看作者的面积统计。",
    "facts": "正文 §1–2：任务定义、三类方法及其限制；补充材料 Figure S5：真实解析案例",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
          1,
          0,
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
          2,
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
          2,
          0
        ]
      }
    ],
    "practice": "不看提示，用这页文档说明：程序要保存哪些内容与关系；为什么只做文字识别不够；三类路线各自把计算放在哪里。",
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
    "refs": [
      "正文 §1–2：任务定义、三类方法及其限制",
      "补充材料 Figure S5：真实解析案例"
    ],
    "shortTitle": "一页论文的任务",
    "rehearsalRubric": [
      "能从同一个数值归错表格行的例子讲出需求。",
      "能区分页面图像、已识别的字符和结构化输出。",
      "能解释 OCR 之后还缺哪条结构关系。",
      "能用双栏或公式解释一种可能的错误。",
      "能说清输出表格无法替代对论文结论的判断。"
    ]
  },
  {
    "id": "m2",
    "num": "02",
    "title": "为什么先找区域，能为精细识别腾出计算？",
    "ppt": "P03",
    "duration": "约 8 分钟",
    "slides": [
      3
    ],
    "lead": "把整页放大，小字更清楚，空白也会一起变大。我们先看作者量过的面积，再看模型要处理多少图像块。",
    "goal": "能区分面积、视觉 Token 和计算开销，说明 Coarse-to-Fine 的动机及成立条件。",
    "sections": [
      {
        "title": "先看论文的观察：有效区域分布不均",
        "body": "<p>Figure 2 左边标出一页中哪些地方需要读。先把目光移到中间，比较 PPT 和报纸中的比例，再看右边两条路径把哪些图像送入识别模型。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-2.png\" data-caption=\"正文 Figure 2 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure 2\"><img src=\"assets/paper/figure-2.png\" alt=\"正文 Figure 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 2</b>　先看左侧页面，再看中间各类文档的面积比例，最后看右侧两条处理路径。</figcaption></figure><p>“有效视觉区域”指当前解析任务需要读取的内容所在范围。论文正文说明，PPT 的有效面积约占 39%，报纸约占 60%。即使是内容更密的报纸，仍有约四成面积无需按同样方式精细识别。这项统计为先筛选区域提供了动机。</p><p>图中把有效与冗余部分画成两种颜色。这里采用正文的面积解释：<strong>39.3% 是示例类别的有效面积比例，不能直接当成节省 60.7% 推理时间的测量。</strong>有效区域也由解析任务决定，例如图表中的数据需要识别时，图表就是有效内容。</p>"
      },
      {
        "title": "空白为什么也会占计算：从图像块到视觉 Token",
        "body": "<p>模型收到的是像素。为了让网络处理图像，可以先把图像切成小块，把每块变成一串数字，也就是向量。视觉 Token 是模型用来处理图像的表示单位。下面先按一块对应一个 Token 来画。图块即使都是空白，只要留在输入里，也占一个位置。</p><div data-widget=\"tokens\"></div><p>上图只演示输入面积与图像块数量的关系。真实模型还会缩放、合并表示并受预算限制，实际 Token 数要看预处理结果。</p><details class=\"optional-detail\"><summary>进阶：哪些量会随分辨率增长？</summary><p>固定图像块大小时，宽高各放大 2 倍，面积与块数约变为 4 倍。如果一层要让每个 Token 都参考其他所有 Token，就需要计算两两关系：Token 数变为 4 倍，关系数量约变为 4×4＝16 倍。这说明整页提高分辨率可能迅速增加计算。真实耗时还包含解码与调度，不能照这个倍数直接换算。</p></details>"
      },
      {
        "title": "粗阶段找范围，细阶段保留内容细节",
        "body": "<p>整页缩得太小，公式下标可能先看不清。整页保留高分辨率，识别器又得处理空白。作者让布局模块先从整页找到有效区域，给出位置、类别和阅读顺序。系统拿着框回到原图裁剪，再把裁图交给识别模型。这样，像下标这样的细节能留在裁图里，页边空白则不用跟着送入识别器。</p><div data-widget=\"pipeline\" data-selected=\"0\"></div><p>这样做同时缩短了单个识别任务需要生成的内容。多个区域可以组织成批量输入，但并行程度和收益取决于后端、区域数量及显存，不是裁图后自然得到的固定加速。</p>"
      },
      {
        "title": "这项选择也带来一个必须检查的前提",
        "body": "<p>如果第一阶段漏掉表格，表格图像就不会进入后续识别。裁剪若切掉公式下标，后面的模型拿到的信息也已经不完整。因此目标是减少无关输入，同时尽可能找全、裁准有效内容。接下来把整套流程接起来，看看这些信息如何传递。</p><div class=\"evidence-note\"><span>分析判断</span>漏检与错裁的风险由架构推得；论文没有逐项给出这些错误造成的损失比例。</div>"
      }
    ],
    "example": "",
    "takeaway": "先定位的价值来自信息分布不均；它能否有效，取决于筛选后保留的内容与结构。",
    "talk": "P03 沿 Figure 2 先交代面积观察，再解释整页缩小与高分辨率输入的矛盾。不要把有效面积比例直接换算成 Token 节省率或速度提升。",
    "bridge": "框找到了，表格还没读出来。下一节跟着它走到整页输出。",
    "facts": "正文 Figure 2、§1、§3.1：区域冗余与两阶段动机；图像块演示：教学简化，不代表模型实测",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
          0,
          1,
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
          0,
          2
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
          0,
          2,
          1
        ]
      }
    ],
    "practice": "解释为什么“有效面积只有 39.3%”不能推出“速度必然提高 60.7%”。用一句具体的漏检例子补充方法前提。",
    "slidesData": [
      {
        "n": 3,
        "img": "assets/slides/p03.jpg"
      }
    ],
    "refs": [
      "正文 Figure 2、§1、§3.1：区域冗余与两阶段动机",
      "图像块演示：教学简化，不代表模型实测"
    ],
    "shortTitle": "先定位的动机",
    "rehearsalRubric": [
      "能说出为什么小字需要足够清楚的输入。",
      "能解释什么是视觉 Token，并用网格变化举例。",
      "能交代区域筛选怎样影响下游识别的输入。",
      "能用 Figure 2 的 39.3% 说明作者观察了什么。",
      "能说出面积比例为何不能直接换算成节省时间。"
    ]
  },
  {
    "id": "m3",
    "num": "03",
    "title": "沿着同一页文档，走完整套解析流程",
    "ppt": "P04",
    "duration": "约 8 分钟",
    "slides": [
      4
    ],
    "lead": "这次拿同一张表格走完整套系统。留意什么时候拿到的是框，什么时候才读到了表里的数值。",
    "goal": "能沿数据流解释整套系统，并把位置、类别、顺序和识别内容分别交给正确的模块。",
    "sections": [
      {
        "title": "论文整体图：先认两类工作，再追踪箭头",
        "body": "<p>从 Figure 3 左边的整页图像出发。第一段箭头通向布局分析，下一段把裁出的区域交给识别模型。图下方写着各类区域的任务指令。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-3.png\" data-caption=\"正文 Figure 3 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure 3\"><img src=\"assets/paper/figure-3.png\" alt=\"正文 Figure 3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 3</b>　看最右侧：识别出的各块内容按页面顺序重新组织。</figcaption></figure><p>VRFM，即有效区域聚焦模块，负责位置、类别和阅读顺序。右边的元素识别模型叫 PaddleOCR-VL-0.9B，是一套视觉语言模型，后文简称 VLM。它接收裁剪区域与任务指令，读出元素内容。这里的 0.9B 是参数规模，不是版本号。组装时再使用 VRFM 保存的顺序，将各区域内容组织成整页结果。</p><p>例如表格在左栏中部，这是 VRFM 给出的定位。表格里写着哪些方法和分数，要等识别模型读过裁图才知道。</p>"
      },
      {
        "title": "点击模块，看它收到了什么、交出了什么",
        "body": "<p>整体图只画了模块边界。点击任意节点，可以看到它收到什么、交出什么；先沿表格这条线走一遍，再回到整页。</p><div data-widget=\"pipeline\"></div><p>例如表格框的坐标让系统从原图裁出表格，类别 table 指示需要执行表格识别。元素识别模型接收表格图像和对应指令，返回表格内容。组装环节再按 VRFM 先前预测的阅读顺序，把这段内容放到正确位置。</p><div class=\"evidence-note\"><span>教学简化</span>粗阶段由 VRFM 在整页上确定区域位置、类别与顺序；细阶段由元素识别模型读取裁剪图像。教学图将裁剪和组装单独展开，方便追踪接口。</div>"
      },
      {
        "title": "论文写 VRFM，运行官方代码时该找谁？",
        "body": "<p>如果你用官方代码复现 Figure 3，打开 v1 的配置找布局模型，会看到 PP-DocLayoutV2。把它放回论文的流程看，就知道该在哪一步调用它。</p><div data-widget=\"component-map\"></div><p>这张图对照两者的架构和分工。具体跑的是哪套权重和代码，要看这一次运行的版本与配置。复现时怎么记录，见 <a href=\"#m9\">M9</a>。</p><details class=\"optional-detail\"><summary>核对论文和官方文档</summary><p><a href=\"https://www.paddleocr.ai/latest/en/version3.x/module_usage/layout_analysis.html\">官方布局模块说明</a>给出了 PP-DocLayoutV2 的检测器和排序网络。<a href=\"https://www.paddleocr.ai/main/en/version3.x/pipeline_usage/PaddleOCR-VL.html\">官方 Pipeline 说明</a>列出了 v1 的布局和识别组件。论文对应正文 §3.1.1、Figure 3 和 Figure 4。</p></details>"
      },
      {
        "title": "让示例页面逐步变成结构化结果",
        "body": "<p>用“下一步”推进示例页。每次暂停一下，说出这一阶段多了哪项信息。</p><div data-widget=\"document\" data-stage=\"0\"></div><p>走到“区域裁剪”时，表格仍是一张图。到“内容识别”才会出现方法名和分数。最终文件按区域顺序排列，也可以把原来的页面坐标一并保存。</p>"
      },
      {
        "title": "给系统中的名称找到各自的位置",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>名称</th><th>指什么</th><th>本课程怎样使用</th></tr></thead><tbody><tr><td>PaddleOCR-VL</td><td>论文提出的完整解析方案</td><td>包括布局、区域识别及结果重建。</td></tr><tr><td>PaddleOCR-VL-0.9B</td><td>负责元素识别的视觉语言组件</td><td>包含视觉编码器、Projector 和语言模型。</td></tr><tr><td>ERNIE-4.5-0.3B</td><td>VLM 内部的语言模型</td><td>结合视觉信息与指令生成输出序列。</td></tr></tbody></table></div><p>0.9B 约为 9 亿参数，0.3B 约为 3 亿参数。二者描述模型规模；一页有多少视觉 Token、运行需要多少显存，是另外的问题。</p><details class=\"optional-detail\"><summary>复习路线：从一个问题找到对应章节</summary><ul class=\"knowledge-links\"><li><a href=\"#m1\">M1 要恢复什么？</a> → <a href=\"#m2\">M2 为什么先找区域？</a></li><li><a href=\"#m4\">M4 框和类别怎么来？</a> → <a href=\"#m5\">M5 谁先读？</a> → <a href=\"#m6\">M6 区域里写了什么？</a></li><li><a href=\"#m7\">M7 靠什么学会？</a> → <a href=\"#m8\">M8 实验验证了什么？</a> → <a href=\"#m9\">M9 怎样自己验证？</a></li></ul></details>"
      }
    ],
    "example": "",
    "takeaway": "前一阶段给出“处理哪里、什么类型、放在何处”，后一阶段读出“里面是什么内容”。",
    "talk": "P04 只沿 Figure 3 走一遍，始终追踪同一个表格。每经过一个箭头，都说出传递的是图像、坐标、类别、顺序还是识别内容。",
    "bridge": "要裁准表格，先得找准它的边界。下一节从页面像素追到边界框。",
    "facts": "正文 Figure 3、§3.1：整体流程；正文 §3.1.2：VLM 组成与规模；PaddleOCR 官方布局模块与 v1 Pipeline 说明：公开组件名称与分工",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
          1,
          0,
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
          2,
          1
        ]
      }
    ],
    "practice": "指着整体图讲 60 秒。讲到“表格”时，说明在哪一步才知道它的内部数值。",
    "slidesData": [
      {
        "n": 4,
        "img": "assets/slides/p04.jpg"
      }
    ],
    "refs": [
      "正文 Figure 3、§3.1：整体流程",
      "正文 §3.1.2：VLM 组成与规模",
      "PaddleOCR 官方布局模块与 v1 Pipeline 说明：公开组件名称与分工"
    ],
    "shortTitle": "整套系统的数据流",
    "rehearsalRubric": [
      "能先交代为什么把布局和内容识别拆开。",
      "能画出从整页到重建的流程，并标注每条箭头传什么。",
      "能说出 VRFM、PP-DocLayoutV2 和 0.9B 各指什么。",
      "能追踪一个表格框直到整页输出。",
      "能解释单跑 0.9B 只能测哪一段。"
    ]
  },
  {
    "id": "m4",
    "num": "04",
    "title": "先找到元素：检测框和类别怎样产生？",
    "ppt": "P05",
    "duration": "约 10 分钟",
    "slides": [
      5
    ],
    "lead": "程序要裁下表格，得先知道它占哪一块。我们回到刚才的页面，看框和类别怎样从图像里得出来。",
    "goal": "理解检测的输入输出，并能解释区域表示、候选框与类别各有什么用。",
    "sections": [
      {
        "title": "检测框是“去哪里裁图”的地址",
        "body": "<p>点选示例页里的表格。右边的四个数字分别标记了左上角和右下角。</p><div data-widget=\"document\" data-stage=\"2\"></div><p>这四个坐标圈出的矩形叫边界框，程序用它从原图取出相应像素。类别 table 指出接下来可以做表格识别。到此为止，单元格里的文字和分数还在那张图里。</p><div class=\"evidence-note\"><span>教学简化</span>交互框和坐标为课程手工设定，用于说明接口，没有实际运行检测模型。</div>"
      },
      {
        "title": "RT-DETR 怎样把像素变成候选元素",
        "body": "<p>RT-DETR 是一种目标检测模型，在这里负责寻找页面元素的位置与类别。它先把图像变成能够计算的特征。特征是模型从像素中提取的数字表示，例如某个位置附近存在文字纹理或表格边线。保留空间排列的一组特征通常称为特征图。它尚未给出最终答案，却让后续网络能依据页面信息寻找元素。</p><div class=\"process-strip\"><div><b>整页图像</b><span>像素与空间位置</span></div><i>→</i><div><b>页面特征</b><span>可学习的数字表示</span></div><i>→</i><div><b>候选元素</b><span>框坐标与类别分数</span></div></div><p>RT-DETR 的检测解码器用一组查询向量来汇总候选元素的信息。“查询”在这里也是一串数字，作用是从页面特征中选择和汇集相关线索。网络再根据候选表示预测一个框的位置与类别。训练会调整这些计算中的参数，让预测逐渐接近标注；查询并不是提前写好的“正文框”或“表格框”。</p><div class=\"evidence-note\"><span>教学简化</span>这是帮助理解 RT-DETR 的过程概述。PaddleOCR-VL 正文未展开其骨干与检测解码器的全部细节；课程不据此补造具体层数、查询数量或筛选阈值。</div>"
      },
      {
        "title": "回到 Figure 4：哪些信息进入排序网络",
        "body": "<p>排序网络既要知道区域在哪里，也要区分标题和正文。看 Figure 4 中检测器右边的两条箭头：一条传坐标，另一条传类别。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4-detection.png\" data-caption=\"正文 Figure 4 检测局部 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure 4 检测局部\"><img src=\"assets/paper/figure-4-detection.png\" alt=\"正文 Figure 4 检测局部\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4 检测局部</b>　看 RT-DETR 后的框坐标与类别，再看 Coordinate Embedding 和 Class Embedding 如何相加。</figcaption></figure><p>框坐标是数值，类别是标签，不能直接相加。图中的两个映射模块分别把它们变成相同长度的向量：坐标映射称为 Coordinate Embedding，类别映射称为 Class Embedding。两个向量逐项相加，形成同时含位置与类型信息的区域表示，交给排序网络使用。</p><p>M 是检测候选数，N 是待排序的元素数。图里出现了 background 和顺序未定的候选。筛选后数量可以变化，正文没有列出完整规则。</p>"
      },
      {
        "title": "两个输出，通向不同的后续工作",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>已有信息</th><th>后续用途</th><th>尚未得到的内容</th></tr></thead><tbody><tr><td>区域边界框</td><td>裁剪元素图像；为排序提供位置信息</td><td>文字、单元格内容、公式符号</td></tr><tr><td>元素类别</td><td>参与排序；选择合适识别任务</td><td>元素内部的详细结构</td></tr><tr><td>坐标与类别的向量表示</td><td>交给阅读顺序网络建模关系</td><td>整页最终阅读排列</td></tr></tbody></table></div><p>这些框已经告诉我们“去哪里看”，但双栏页面仍有多种排列方式。</p>"
      }
    ],
    "example": "",
    "takeaway": "检测阶段把图像变成位置和类型；内容识别与阅读顺序仍需后续模块完成。",
    "talk": "P05 先指框坐标，再指类别，分别说明裁图和任务选择的用途。补充解释特征时只讲“像素变成可学习的数字表示”，随后回到 Figure 4。",
    "bridge": "框找到以后，左栏的第二段该接在谁后面？下一节专门看顺序。",
    "facts": "正文 Figure 4、§3.1.1：检测、嵌入及排序关系；RT-DETR 通用机制：教学概述，未补充未披露配置",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
          0,
          2,
          1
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
          0,
          1,
          2
        ]
      }
    ],
    "practice": "同学说“检测出 table，就已经读懂表格”。请说明检测器接收什么、返回什么，以及读出单元格内容还需要哪一步，再画出从页面图像到表格内容的路径。",
    "slidesData": [
      {
        "n": 5,
        "img": "assets/slides/p05.jpg"
      }
    ],
    "refs": [
      "正文 Figure 4、§3.1.1：检测、嵌入及排序关系",
      "RT-DETR 通用机制：教学概述，未补充未披露配置"
    ],
    "shortTitle": "区域检测与分类",
    "rehearsalRubric": [
      "能解释为什么裁图前要找框。",
      "能举出一个框和一个类别的输出例子。",
      "能说清位置和类别怎样分别用于裁剪、选任务与排序。",
      "能用一个表格说明找到区域后还缺什么。",
      "能解释框切掉一行会怎样影响后面的识别。"
    ]
  },
  {
    "id": "m5",
    "num": "05",
    "title": "区域都找到了，为什么还要学习阅读顺序？",
    "ppt": "P06",
    "duration": "约 14 分钟",
    "slides": [
      6
    ],
    "lead": "同一页的框都找到了，拼起来还是可能读不通。先比较双栏的两种读法，再看 Pointer Network 怎样给区域排顺序。",
    "goal": "能用四区域示例解释成对顺序预测，并说明关系矩阵怎样经过后处理得到排列。",
    "sections": [
      {
        "title": "用同一页双栏文档，试一次按高度排序",
        "body": "<p>下面有四块正文，每栏两块。试着按高度读：读完左栏上段，很快就跳到了右栏上段。再点一次“按栏连续读”，看哪两块原本应该接在一起。</p><div data-widget=\"order\"></div><p>按栏读能让左栏两段接在一起。真实页面还可能有跨栏标题或表格，一条固定的坐标规则很难覆盖这些情况。作者用位置和类别来判断区域之间的关系。</p><div class=\"evidence-note\"><span>教学示例</span>四区域与两种读法均为教学示例，没有实际运行排序模型。</div>"
      },
      {
        "title": "先把每个区域写成网络能处理的表示",
        "body": "<p>论文把 VRFM 里负责判断先后的部分叫 Pointer Network，也就是指针网络。它给成对的区域打分。后处理再把这些分数变成整页的排列，正文里的文字留给识别模型读取。</p><p>Figure 4 中，坐标嵌入告诉网络区域的位置与范围，类别嵌入告诉网络它是标题、正文还是图表。嵌入就是把离散标签或坐标数值转换成一串可学习的数字。两种嵌入相加后，每个区域都有一个表示。</p><p>这些表示经过 6 层 Transformer。理解这里的用途，只需要知道：每个区域可以参考其他区域的信息，再更新自己的表示。这个“选择参考谁、参考多少”的过程称为注意力。层层处理后，区域表示包含了与页面其他元素的关系线索。</p><p>同在顶部的两个区域，若一个是通栏标题、另一个是正文，它们需要的关系不同。把类别与位置一起提供给网络，正是让它学习这种区别。</p>"
      },
      {
        "title": "从区域表示，得到“谁在谁前面”的矩阵",
        "body": "<p>沿 Figure 4 的上排往右看。Transformer 更新各区域的表示，后面的 Head 再用这些表示给区域对打分。绿色框展开了打分过程，粉色框说明怎样排顺序。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-4.png\" data-caption=\"正文 Figure 4 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure 4\"><img src=\"assets/paper/figure-4.png\" alt=\"正文 Figure 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 4</b>　上排先看 Transformer ×6 与 Head；下排绿色框解释 Head，粉色框解释排序后处理。</figcaption></figure><p>关系头是专门给区域对打分的小模块。它对每个区域的向量各做两种可学习的数值变换，这一步叫投影，结果记为 Q 和 K。将第 i 个区域的 Q 与第 j 个区域的 K 逐项相乘再求和，即点积，得到一项关系分数。对 N 个区域两两计算，就形成 N×N 的矩阵。</p><p>掩码决定哪些格子参与这次计算；Sigmoid 将分数变为 0 到 1 之间的值，用于预测相对阅读关系。随后还需要后处理，才能得到区域排列。</p><div class=\"evidence-note\"><span>教学简化</span>读矩阵时，固定一行一列。“行 i、列 j”代表区域 i 应在区域 j 之前的分数。Figure 4 的粉色框通过补全、列和与 ArgSort 得到排列。</div>"
      },
      {
        "title": "让四块正文从候选框走到阅读路径",
        "body": "<p>回到刚才的双栏页面。第 1 块在左栏上方，第 3 块在右栏上方，两块差不多高。点到“成对打分”，看看这对区域的先后判断怎样写进矩阵。</p><div data-widget=\"matrix\"></div><p>走到“按列排序”，再打乱候选列表。区域 3 换到了第一行；现在上三角里的同一对分数读作“3 在 1 前”。这次只换了矩阵的索引，所以结尾仍是同一条阅读路径。</p><details class=\"optional-detail\"><summary>进阶：Figure 4 的 0／1 和开源代码的分数</summary><p>Figure 4 用 0 和 1 演示补全、求列和与排序。<a href=\"https://www.paddleocr.ai/latest/en/version3.x/module_usage/layout_analysis.html\">官方文档</a>将这步解码称为 win-accumulation。<a href=\"https://github.com/huggingface/transformers/blob/4ddf4957e25c59dd7be7c1c68ae0ef674a50a93b/src/transformers/models/pp_doclayout_v2/image_processing_pp_doclayout_v2.py#L91-L117\">公开的 Transformers 实现</a>在 Sigmoid 后保留连续分数，再把上三角的分数和补出的反向分数按列相加，最后升序排序。列和是累计分。当各对的分数都是 0 或 1 时，才等于排在前面的块数。</p><p>演示用手工设定的分数走通这几步。实际预测可能有并列，也可能出现 1 在 2 前、2 在 3 前、3 又在 1 前的冲突。</p><p>Transformer 内部的注意力让每个区域参考其他区域；关系头另外使用 Q、K，为每一对区域打顺序分。</p></details>"
      },
      {
        "title": "顺序预测交给识别与重建怎样使用",
        "body": "<p>等各块内容识别完成，组装程序按这一阶段保存的名次拼接正文。比如左栏两段虽然分别识别，最后仍会按 1、2 连在一起。</p><details class=\"optional-detail\"><summary>对照真实页面：补充材料的阅读顺序案例</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s12.png\" data-caption=\"补充材料 Figure S12 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure S12\"><img src=\"assets/paper/figure-s12.png\" alt=\"补充材料 Figure S12\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S12</b>　先找页面上的区域编号，再沿编号检查跨栏与图文之间的转移。它展示论文结果，不等于上方四区域示例。</figcaption></figure></details>"
      }
    ],
    "example": "",
    "takeaway": "阅读顺序依赖区域关系；关系网络给出先后证据，后处理再把证据变成排列。",
    "talk": "P06 先让听众看到按行交叉读的错误，再沿 Figure 4 讲坐标与类别表示、关系建模、矩阵及后处理。四区域矩阵只解释排序直觉，明确它是无冲突教学示例。",
    "bridge": "有了顺序，裁下来的公式还需要识别。下一节看模型怎样写出 LaTeX。",
    "facts": "正文 Figure 4、§3.1.1：6 层 Transformer、Q/K 关系头及后处理；正文 §3.3.1：排序训练；PP-DocLayoutV2 Transformers 实现：Sigmoid 分数、反向补分、列和、升序排序；四区域矩阵：教学示例数据，未运行模型",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
          0,
          2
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
          0,
          2,
          1
        ]
      }
    ],
    "practice": "合上演示，说出框和类别为什么要一起用。试着从 0.82 算出反向分数，再解释为什么列和小的区域排在前面。",
    "slidesData": [
      {
        "n": 6,
        "img": "assets/slides/p06.jpg"
      }
    ],
    "refs": [
      "正文 Figure 4、§3.1.1：6 层 Transformer、Q/K 关系头及后处理",
      "正文 §3.3.1：排序训练",
      "PP-DocLayoutV2 Transformers 实现：Sigmoid 分数、反向补分、列和、升序排序",
      "四区域矩阵：教学示例数据，未运行模型"
    ],
    "shortTitle": "阅读顺序预测",
    "rehearsalRubric": [
      "能用双栏内容交叉说明按高度排序的问题。",
      "能说出排序网络收到框和类别，产出成对分数。",
      "能用一对区域手算反向分数，再说明如何按列排序。",
      "能沿一条路径说明顺序如何用于组装。",
      "能区分演示里的清晰顺序和实际可能出现的并列或冲突。"
    ]
  },
  {
    "id": "m6",
    "num": "06",
    "title": "区域图像怎样经过 VLM，变成文字与结构？",
    "ppt": "P07",
    "duration": "约 14 分钟",
    "slides": [
      7
    ],
    "lead": "裁到的公式还是一张图。要把它放进能编辑的文档，我们得先把上标、下标和符号的关系读出来。",
    "goal": "能区分视觉编码、表示映射和语言解码，并解释动态分辨率与任务指令的作用。",
    "sections": [
      {
        "title": "先跟着一个公式走，别急着记三个名字",
        "body": "<p>从示例页裁下公式，能看到求和符号旁边的小字和括号右上方的平方。我们需要把这些位置关系写进 LaTeX，这样公式重排后仍显示正确。点下面的步骤，追踪右上角的 2 到了哪里。</p><div data-widget=\"vlm\"></div><p>试试把“公式”换为“表格”。前两步仍传向量，到了语言模型，表格指令要求它把单元格和行列结构写出来。输出形式的变化发生在生成这一步。</p><div class=\"evidence-note\"><span>教学简化</span>裁图来自课程合成页面。方格、向量与输出由课程手工绘制或编写。</div>"
      },
      {
        "title": "对照原图：三个步骤在论文里画在哪里？",
        "body": "<p>回到 Figure 3，找 Vision Encoder 和 LLM Decoder 两个框。总览没有单独画 Projector，它的两层结构由正文 §3.1.2 说明。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-3-vlm.png\" data-caption=\"正文 Figure 3 局部：元素识别模型 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure 3 局部：元素识别模型\"><img src=\"assets/paper/figure-3-vlm.png\" alt=\"正文 Figure 3 局部：元素识别模型\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure 3 局部：元素识别模型</b>　上方 Vision Encoder 对应视觉编码，下方 LLM Decoder 对应语言生成。中间的 Projector 未在这张整体图中单列，其两层 MLP 结构由正文 §3.1.2 说明。</figcaption></figure><p>裁剪好的区域和任务指令进入识别分支。结果向右传给文档重建，刚才的公式会在那一步按阅读位置放回去。</p>"
      },
      {
        "title": "视觉编码器：让图像细节进入可计算的表示",
        "body": "<p>图像先划分成小块，每块变成一组数字，再通过视觉网络结合周围信息。这样，模型能利用字符笔画、表格边线和空间位置等线索。编码后得到一串视觉特征，也就是按位置排列的向量；它们作为视觉 Token 参与后续处理，还不是可读的转录文字。实际序列长度也受缩放与特征合并影响。</p><p>论文采用 NaViT 风格的原生动态分辨率编码器，初始化自 Keye-VL。它支持不同长宽比和分辨率的输入，避免把所有区域强行变成同一方形尺寸。注意：<strong>动态分辨率仍包含图像块划分，也可能为适配预算调整图像尺寸。</strong>它不承诺所有原始像素都无损进入模型。</p><details class=\"optional-detail\"><summary>进阶：裁区域与动态分辨率各解决什么？</summary><p>VRFM 先决定哪些页面区域值得识别；动态分辨率再决定这些区域怎样进入视觉编码器。前者减少无关空间内容，后者适应不同形状与细节需求。长条正文与近方形表格不必采用同一种强制尺寸。输入预算仍需限制，推理时要记录 min_pixels、max_pixels 及实际预处理。</p></details>"
      },
      {
        "title": "Projector：把视觉特征接到语言模型",
        "body": "<p>视觉编码器已经把图像写成一串向量。语言模型有自己的输入尺寸和表示方式，需要先把这串向量转换过去。论文为此接了一个 Projector，由两层 MLP 和 GELU 激活组成。</p><p>MLP 是多层感知机，这里负责可训练的数值变换。它交给下一步的仍是一串向量，公式的 LaTeX 会由语言模型生成。</p>"
      },
      {
        "title": "语言模型：结合指令，逐步生成内容",
        "body": "<p>ERNIE-4.5-0.3B 接收映射后的视觉信息和任务指令，逐步预测输出序列。文字区域需要转录正文，公式需要 LaTeX，表格需要表达单元格及结构，图表识别则可提取数据为 Markdown 表格。同一识别模型通过任务指令处理不同元素。</p><p>指令是一条说明任务的短提示。完整 Pipeline 根据区域类型选择对应任务，例如“识别公式并输出 LaTeX”；这句中文只解释指令含义，不是官方提示词的逐字复刻。OTSL 则是一套用标签表达表格单元格及连接关系的序列格式，帮助模型生成表格结构。</p><p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>输入区域</th><th>论文训练目标／任务</th><th>容易混淆的地方</th></tr></thead><tbody><tr><td>正文</td><td>不同粒度的 OCR 转录</td><td>识别内容与页面顺序分别来自对应阶段。</td></tr><tr><td>公式</td><td>LaTeX，区分行内与独立公式</td><td>不同源码可能渲染成相同公式。</td></tr><tr><td>表格</td><td>OTSL 结构表示</td><td>OTSL 是表格任务表示；整页 Markdown／JSON 是输出组织格式。</td></tr><tr><td>图表</td><td>提取数据为 Markdown 表格</td><td>图表数据提取不同于为图表写一段描述。</td></tr></tbody></table></div><p>0.9B 描述完整 VLM 组件的规模，0.3B 描述其中语言模型的规模。参数量不会随某页的区域数增加；输入 Token、激活与解码缓存会变化，因此显存不能只按参数量推算。</p><details class=\"optional-detail\"><summary>进阶：3D-RoPE 在哪里起作用？</summary><p>论文正文还说明，语言模型使用 3D-RoPE 进行位置表示，让网络利用多模态序列中的位置信息。论文没有独立实验量化它的贡献；页面区域顺序仍由 VRFM 预测。</p></details>"
      },
      {
        "title": "再把内容放回页面",
        "body": "<p>识别完成后，每个区域有了可读内容，但输出文件还需要顺序和类别。组装程序把这些内容与 VRFM 的布局结果结合，得到整页文档。语言模型的逐步解码顺序与页面区域的阅读顺序属于不同层次。</p>"
      }
    ],
    "example": "",
    "takeaway": "视觉编码保留图像线索，Projector 映射表示，语言解码生成内容；页面顺序仍由 VRFM 提供。",
    "talk": "P07 沿一个公式区域讲完整条链，讲到每个模块都说明输入和输出。需要主动修正 PPT 备注中“不切固定图块”和“小字不会被重采样抹掉”的绝对表述，改为动态适配仍受预算限制。",
    "bridge": "框、顺序和 LaTeX 都能由模型给出。训练时，这三步各需要怎样的答案？",
    "facts": "正文 §3.1.2：NaViT 风格、Keye-VL、两层 MLP、GELU、ERNIE、3D-RoPE；正文 §3.3.2：OCR、OTSL、LaTeX 与图表训练任务",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
          1,
          0,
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
          1,
          2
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
    "practice": "不看提示，解释“裁剪公式、视觉 Token、Projector、LaTeX”各处于哪个步骤。再说明动态分辨率为什么仍可能调整图像。",
    "slidesData": [
      {
        "n": 7,
        "img": "assets/slides/p07.jpg"
      }
    ],
    "refs": [
      "正文 §3.1.2：NaViT 风格、Keye-VL、两层 MLP、GELU、ERNIE、3D-RoPE",
      "正文 §3.3.2：OCR、OTSL、LaTeX 与图表训练任务"
    ],
    "shortTitle": "区域内部的识别",
    "rehearsalRubric": [
      "能从公式上下标说明为什么需要保留图像位置线索。",
      "能标出像素、视觉向量、映射后向量和 LaTeX 在哪一步。",
      "能解释为什么把视觉向量交给 Projector，再送进语言模型。",
      "能指出本例的平方怎样写进 LaTeX，并换一个任务举例。",
      "能说出动态分辨率仍可能缩放，以及漏裁上标后会缺什么。"
    ]
  },
  {
    "id": "m7",
    "num": "07",
    "title": "模型怎样从标注中学会定位、排序和识别？",
    "ppt": "P08",
    "duration": "约 11 分钟",
    "slides": [
      8
    ],
    "lead": "推理时，框、顺序和文字是模型给出的答案。训练时，这三类答案从标注来，模型才能知道自己错在哪里。",
    "goal": "能把检测、排序、内容识别对应到监督目标，并区分三套“两阶段”说法。",
    "sections": [
      {
        "title": "先说明监督信息：模型预测与什么比较",
        "body": "<p>以找表格为例。训练页上有参考框，检测器可以比较自己的框偏了多远。换成一页新文档做推理时，它用学好的参数直接给出位置。</p><div data-widget=\"training\"></div><p>训练样本同时提供输入和参考答案。模型先预测，再计算与参考答案的差异，这个差异称为损失。优化器根据损失更新可训练参数。推理则使用已经得到的参数处理新输入，通常没有参考答案参与，也不在这个过程中更新权重。</p><p>检测用框和类别作参考。排序要知道哪块先读，识别则要有与裁图对应的文字、LaTeX 或表格结构。给错一种答案，就学不到那一步需要的能力。</p>"
      },
      {
        "title": "数据先经过标注、检查与补充",
        "body": "<p>Figure S1 画出了制作文字数据的两条路径。一条给已有图像加标注，另一条直接合成内容。读图时，留意生成的标注在哪里会再被检查。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/figure-s1.png\" data-caption=\"补充材料 Figure S1 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Figure S1\"><img src=\"assets/paper/figure-s1.png\" alt=\"补充材料 Figure S1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Figure S1</b>　文字数据由自动标注和合成等路径构建，并覆盖不同语言、场景与粒度。</figcaption></figure><p>论文列出公开数据、合成数据、网络文档和内部积累四类来源。自动标注先由文档解析系统 PP-StructureV3 产生初步标签，再让更强 VLM 结合原图修正，之后过滤可能凭空生成的内容，这类错误称为幻觉。模型生成的参考答案叫伪标签，仍需检查质量。</p><p>对于手写、模糊密集文字或特殊表格等难例，作者先分析薄弱点，再有针对性地合成补充数据。正文与补充材料介绍了流程，但没有公开足以完整重建所有内部数据的清单。</p>"
      },
      {
        "title": "VRFM：先把元素找出来，再学习相对顺序",
        "body": "<p>检测部分从 PP-DocLayout Plus-L 权重初始化，在 20k+ 样本上训练 100 epochs。一个 epoch 表示按训练安排遍历一轮数据。随后冻结检测核心，也就是停止更新这部分参数，只训练 Pointer Network 200 epochs。</p><p>排序网络学习的是每对区域谁先谁后，监督答案记录在相对顺序矩阵中。预测与参考关系产生损失，再更新排序参数。冻结检测部分，使这一阶段的参数更新集中在排序网络；论文没有单独给出“冻结优于不冻结”的对照。</p><details class=\"optional-detail\"><summary>进阶：排序训练的优化配置</summary><p>论文采用广义交叉熵损失，以提高对噪声标签的耐受性；用 AdamW 优化器更新参数，学习率保持 2e-4。损失规定怎样衡量差异，优化器规定怎样据此调整参数，学习率控制每次调整的步长。</p></details>"
      },
      {
        "title": "VLM：先进行图文对齐，再适配文档任务",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>训练阶段</th><th>数据与轮次</th><th>这个阶段在学什么</th></tr></thead><tbody><tr><td>图文对齐预训练</td><td>29M 图文对，1 epoch</td><td>让视觉表示与语言生成配合，建立图像内容与输出序列的联系。</td></tr><tr><td>指令微调</td><td>2.7M 样本，2 epochs</td><td>在 OCR、表格、公式、图表等任务指令下生成所需表示。</td></tr></tbody></table></div><p>Table 1 写明两个阶段都训练全部组件，包括视觉编码器、Projector 和语言模型。两个阶段都将训练序列长度设为 16384；序列会涉及图像表示和文字，不能将这个上限读成“每页固定有 16384 个视觉 Token”。具体分辨率与学习率留在下方原表中核对。</p><details class=\"optional-detail\"><summary>核对原表：学习率、批量与训练组件</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-1.png\" data-caption=\"正文 Table 1 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Table 1\"><img src=\"assets/paper/table-1.png\" alt=\"正文 Table 1\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 1</b>　两个阶段的可训练组件均为 All。学习率第二阶段更小，batch size 均为 128。</figcaption></figure><p>29M 与 2.7M 是两个训练阶段使用的样本规模，论文没有说明它们完全不重叠。不能相加后断言有 31.7M 个互不重复样本。</p></details>"
      },
      {
        "title": "把三种“阶段”放回正确位置",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>说法</th><th>前一阶段</th><th>后一阶段</th></tr></thead><tbody><tr><td>系统推理</td><td>定位、分类和顺序</td><td>区域内容识别</td></tr><tr><td>VRFM 训练</td><td>训练检测核心</td><td>冻结检测，训练排序网络</td></tr><tr><td>VLM 训练</td><td>图文对齐预训练</td><td>文档任务指令微调</td></tr></tbody></table></div><p>本课程计划验证预训练权重在指定数据上的表现，训练部分按论文讲解。P13 的推理和评测结果仍待补。</p>"
      }
    ],
    "example": "",
    "takeaway": "检测、排序和识别各有监督目标；训练阶段的划分与推理阶段的分工应分别说明。",
    "talk": "P08 先解释框、类别、顺序和内容各需要什么参考答案，再沿两条训练线讲关键数字。回到课堂时只保留最重要的阶段与数据规模，细配置留作追问。",
    "bridge": "知道训练目标之后，再看作者用什么实验检查识别、布局和运行效率。",
    "facts": "正文 §3.2–3.3、Table 1：数据与训练；补充材料 §I、Figure S1：数据构建细节",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
          2,
          1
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
    "practice": "画出三行“两阶段”表，并说出 VRFM 排序训练时哪些参数会更新、哪些不会。再解释为什么预训练权重推理不能证明已复现训练。",
    "slidesData": [
      {
        "n": 8,
        "img": "assets/slides/p08.jpg"
      }
    ],
    "refs": [
      "正文 §3.2–3.3、Table 1：数据与训练",
      "补充材料 §I、Figure S1：数据构建细节"
    ],
    "shortTitle": "数据与训练",
    "rehearsalRubric": [
      "能说明为什么训练需要参考答案。",
      "能分别说出检测、排序和识别要用什么监督。",
      "能区分训练时更新参数与推理时使用参数。",
      "能举一个伪标签需要检查的例子。",
      "能交代哪些数据或配置仍无法从论文完整重建。"
    ]
  },
  {
    "id": "m8",
    "num": "08",
    "title": "读实验：每组数字究竟在回答什么？",
    "ppt": "P09–P12",
    "duration": "约 18 分钟",
    "slides": [
      9,
      10,
      11,
      12
    ],
    "lead": "分数更高，可能是文字少漏了，也可能是公式或表格认得更准。先分清这些错误，再看论文怎样比较系统、布局和运行效率。",
    "goal": "能解释指标、读懂主实验与消融，并在报告速度和显存时说明比较对象与限制。",
    "sections": [
      {
        "title": "评测前先把四类错误分开",
        "body": "<p>同一个“2”被读成下标，和整段正文读错顺序，是两种问题。切换下面的例子，看看每个指标在查哪种错误。</p><div data-widget=\"metrics\"></div><p>OmniDocBench v1.5 包含 1,355 页、9 类文档，提供文字、公式、表格和阅读顺序标注。页面级评测让完整系统处理整页，再将结果与标注匹配；元素级评测先用标注框裁好区域，重点检查识别能力。</p><p>文字 Edit 统计把预测改成标注需要插入、删除和替换多少个字符，再用长度归一化。官方代码对匹配文本使用预测与标注长度的较大值作分母，先在每页内累计，再跨页平均。它与把全部字符合并计算的字符错误率（CER）口径不同，不能直接替代。</p><p>公式 CDM 将预测和标注的 LaTeX 渲染成图像，比较字符与空间位置，减少不同 LaTeX 写法的影响；它不负责证明两个式子在数学上等价。TEDS 检查表格结构和内容，TEDS-S 侧重结构；阅读顺序 Edit 比较匹配元素的排列。</p><div class=\"formula-block\">Overall = [100 × (1 − Text Edit) + Formula CDM + Table TEDS] ÷ 3</div><p>此处 CDM 与 TEDS 使用百分制，三项等权平均。阅读顺序与 TEDS-S 单独报告，不进入这个 Overall。92.62 因此是综合得分，不能解释为 92.62% 的页面全部正确。</p>"
      },
      {
        "title": "主实验：完整系统在同一基准上表现怎样？",
        "body": "<p>先记住 Overall 再切到分项。一个系统可能在表格上拉开差距，在阅读顺序上却只领先一点。</p><div data-widget=\"results\"></div><p>Table 2 比较多种整页解析系统。图上三种方法 PP-StructureV3、MinerU2.5、PaddleOCR-VL-L 的 Overall 分别为 86.73、90.67、92.62。L 配置比表中最强的对照 MinerU2.5 高 1.95 分。</p><p>PaddleOCR-VL-L 的文字、公式与表格分项更好；阅读顺序 Edit 为 0.043，MinerU2.5 为 0.044，差距较小。实验支持论文所列条件下的整体竞争力，但系统之间还有训练数据、实现和配置差异，主表不能单独确定每个模块贡献了多少。</p><details class=\"optional-detail\"><summary>查看 Table 2 原表与 S／M／L 配置</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-2.png\" data-caption=\"正文 Table 2 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Table 2\"><img src=\"assets/paper/table-2.png\" alt=\"正文 Table 2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 2</b>　原表同时列出参数量、视觉 Token 和各项成绩。</figcaption></figure><p>S／M／L 是同一权重的不同输入分辨率预算，最大像素数分别为 235200、392000、627200，最低为 3136。对应视觉 Token 数 1898、2259、2561 是表中报告量，不是每个区域的固定上限。官方榜单另有 92.86 记录；与正文 92.62 的具体差异原因尚未确认，本课程以正文为主。</p></details>"
      },
      {
        "title": "VRFM 对照：固定识别模型后，布局方案还重要吗？",
        "body": "<p>主实验比较的是完整系统，分不清布局方案的单独作用。下面固定同一个识别模型，只换布局方案；先看分数和 Token 各变了多少，再判断这组对照能支持什么。</p><div data-widget=\"ablation\"></div><p>Table S2 固定 PaddleOCR-VL-0.9B，比较 PP-DocLayout 与 VRFM。原表的 Acc.(%) 从 89.96 变为 92.62，同时视觉 Token 从 2347 增为 2561。这支持 VRFM 整体方案在该对照中更有效；得分提升没有伴随更少 Token，因此不能只用“压得更短”解释。</p><p>同表还给出 Qwen3-VL-8B 为 89.60、DocKylin 裁剪后为 87.75、VRFM 配合为 90.37。它说明一种 Token 缩减方式可能损失性能，结构处理方式需要验证。不同识别模型的对照还有训练和适配差异，不能归纳为小模型普遍优于大模型。</p><div class=\"evidence-note\"><span>论文事实与证据边界</span>Table S2 只写了 Acc.(%)，没有详述计算口径。它与 Table 2 的 Overall 都出现 92.62，课堂上仍应按各自的表头引用。这个对照换的是整套布局方案，无法分出 Pointer Network 的单独贡献。两张表也没有独立检验 3D-RoPE 或 Projector。</div><details class=\"optional-detail\"><summary>查看真实消融表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-s2.png\" data-caption=\"补充材料 Table S2 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Table S2\"><img src=\"assets/paper/table-s2.png\" alt=\"补充材料 Table S2\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table S2</b>　比较时先固定识别模型，再读布局方案、视觉 Token 和得分。</figcaption></figure></details>"
      },
      {
        "title": "效率实验：吞吐提高，是否也更省显存？",
        "body": "<p>比较同样的两个系统。先看它们一秒能处理几页，再切到平均显存，看速度差有没有伴随显存变化。</p><div data-widget=\"efficiency\"></div><p>Table 7 中，PaddleOCR-VL-L 每秒处理 1.6192 页，MinerU2.5 为 1.0574 页，相对提高约 53.1%。平均显存分别为 42.1 GB 和 41.9 GB，二者接近。论文约 46% 的显存降低是相对 dots.ocr；速度和显存结论各有自己的比较对象。</p><p>正文描述单张 A100、vLLM 0.10.2，按 512 的批量处理 PDF。文中没有充分展开这与服务并发、区域批量的对应关系，因此不应把它直接抄成自己的所有 batch 参数。605.2 秒乘 1.6192 pages/s 约为 980 页，是根据表格推算，论文未说明它与 1,355 页精度评测集的关系。</p><details class=\"optional-detail\"><summary>查看 Table 7 原表</summary><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-7.png\" data-caption=\"正文 Table 7 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Table 7\"><img src=\"assets/paper/table-7.png\" alt=\"正文 Table 7\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 7</b>　阅读单位：总时间、页／秒、Token／秒与平均显存。</figcaption></figure><p>参数量只描述权重规模。运行显存还包含激活、缓存、并发及服务预留，0.9B 不等于系统只需存下 0.9B 个权重。RTX 3090 上的吞吐与显存必须实测。</p></details>"
      },
      {
        "title": "元素级实验补充什么，留下什么问题？",
        "body": "<p>整页得分低时，可能是框没找准，也可能是区域里的内容读错。作者让模型直接接收裁好的表格、文字或公式图像，分开看每类内容认得怎样。</p><p>例如 Table 3 中，PaddleOCR-VL-L 的 Overall TEDS 为 0.9046，在表中最高。只看表格结构，MinerU2.5 的 Structural TEDS 是 0.9539，高于 PaddleOCR-VL-L 的 0.9420。同一组表格里，换一个指标，领先的模型就变了。</p><details class=\"optional-detail\"><summary>Table 3：表格块怎样评分？</summary><p>输入来自 OmniDocBench-Table-block。Overall TEDS 同时考虑表格结构和单元格内容，Structural TEDS 只评价结构。如果要单独查合并单元格识别，从 Structural TEDS 入手。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-3.png\" data-caption=\"正文 Table 3 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Table 3\"><img src=\"assets/paper/table-3.png\" alt=\"正文 Table 3\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 3</b>　先看 Overall TEDS 和 Structural TEDS 两列。原表同时给出 Overall Edit Distance。</figcaption></figure></details><details class=\"optional-detail\"><summary>Table 4：哪些文档的文字块仍难读？</summary><p>作者按布局标注从 OmniDocBench v1.5 裁出 17,148 张有文字标注的图像，再按文档类型报告平均归一化编辑距离。Table 4 中，PaddleOCR-VL-L 在学术文献上是 0.021，与 MonkeyOCR-pro-3B 并列；考试卷一列是 0.115。比较模型时要看同一列。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-4.png\" data-caption=\"正文 Table 4 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Table 4\"><img src=\"assets/paper/table-4.png\" alt=\"正文 Table 4\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 4</b>　同一列对应同一种文档类型。编辑距离越低越好。</figcaption></figure></details><details class=\"optional-detail\"><summary>Table 5：裁出公式后还能保住符号与位置吗？</summary><p>作者用 OmniDocBench v1.5 的公式标注框裁出 1,050 张图像。PaddleOCR-VL-L 的公式块 Overall CDM 为 0.9404，按百分制写成 94.04。页面级的 90.90 来自整页输入和相应的匹配流程，两数之差无法单独衡量布局定位的影响。</p><figure class=\"paper-figure\"><button class=\"zoom-image\" data-zoom=\"assets/paper/table-5.png\" data-caption=\"正文 Table 5 · 仅裁剪，未修改图内内容\" aria-label=\"放大 Table 5\"><img src=\"assets/paper/table-5.png\" alt=\"正文 Table 5\" loading=\"lazy\"><span>点击查看高清原图 ↗</span></button><figcaption><b>论文原图 · Table 5</b>　看 Overall CDM。原表也分开报告英文和中文列。</figcaption></figure></details><div class=\"evidence-note\"><span>论文事实</span>图表识别使用作者的内部基准。对照这些结果时，需要知道实际评测用的是哪些样本。</div>"
      }
    ],
    "example": "",
    "takeaway": "先明确每组实验的问题和条件，再读指标；整体领先、模块有效和运行更快需要分别举证。",
    "talk": "P09 先解释四类错误。P10 只讲三种代表方法和分项趋势。P11 固定识别模型读 Table S2。P12 只突出吞吐优势，并明确显存对照与硬件条件。",
    "bridge": "换到自己的机器和数据，先想清楚哪些条件需要对齐，再决定要跑多大范围。",
    "facts": "正文 Tables 2–7、§4：页面级、元素级与效率实验；补充材料 Table S2、§III.1：VRFM 对照；OmniDocBench v1_5：Overall、匹配与统计口径",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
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
    "practice": "选主实验、VRFM 对照、效率实验各一项，分别说出验证目标、比较对象、观测结果和结论边界。",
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
    "refs": [
      "正文 Tables 2–7、§4：页面级、元素级与效率实验",
      "补充材料 Table S2、§III.1：VRFM 对照",
      "OmniDocBench v1_5：Overall、匹配与统计口径"
    ],
    "shortTitle": "怎样读实验",
    "rehearsalRubric": [
      "能说清主实验、布局对照、效率实验各问什么。",
      "能为漏字、错公式、表格错列或错序分别挑指标。",
      "能用表格块结果解释为什么整页评测还需要补充证据。",
      "能指出 Table 3 中整体表格分数与结构分数的排名变化。",
      "能说明速度与显存各比较了谁，以及为何需要在自己的机器上再测。"
    ]
  },
  {
    "id": "m9",
    "num": "09",
    "title": "把论文结论落到一次有证据的复现",
    "ppt": "P13–P14",
    "duration": "约 10 分钟",
    "slides": [
      13,
      14
    ],
    "lead": "换到自己的机器，先固定模型和数据。跑完要留下证据，这样遇到分数差异时，才能找到是哪一步出了问题。",
    "goal": "能准确命名复现范围、列出必要证据，并从具体错误回到方法边界。",
    "sections": [
      {
        "title": "先确认版本，再讨论是否复现成功",
        "body": "<p>按 <a href=\"#m3\">M3 的组件图</a>检查配置。v1 的布局模型是 PP-DocLayoutV2，区域识别模型是 PaddleOCR-VL-0.9B。官方默认版本可能更新，运行时显式选 v1。把两套权重的修订版或哈希、PaddleOCR／PaddleX 版本、后端和预处理配置都记下来。</p><p>Transformers 是加载模型的软件库，与模型内部的 Transformer 网络结构要分开。通过这个库直接调用识别组件，也需要另外接齐前后的页面处理步骤，才能评测完整 Pipeline。</p><p>评测数据和代码都选择 OmniDocBench v1_5，模型版本与评测集版本分别记录。若对齐上一模块介绍的 L 配置，要核查正文、表格、公式实际收到的图像尺寸和对应像素上限，确认配置没有被任务级参数覆盖。只在代码中填写 max_pixels，还不足以证明预处理已对齐。</p><div class=\"evidence-note\"><span>当前材料状态</span>P13 的推理、耗时、显存和评测结果仍待补。已有记录用于确认环境。</div>"
      },
      {
        "title": "怎样判断该跑全量，还是固定子集",
        "body": "<p>先用少量页面测出平均每页用时。把实测值填进下面的输入框，就能估算跑完全部页面和一个子集分别要多久。</p><div data-widget=\"reproduction\"></div><p>先用覆盖不同文档类型的少量页面，打通完整推理、Markdown 输出和官方评测，尤其提前验证公式 CDM。再测每页耗时，据此估算 1,355 页的工作量。时间不足时使用预先冻结的 180 页分层子集，覆盖 9 类文档并检查表格、公式和布局多样性。</p><p>跑 180 页时，汇报里称为局部推理复现，注明抽样方法。比较论文分数时要考虑样本构成。用同一指标评完整测试集，可以称为全量推理和评测复现。训练过程仍按原论文报告。</p><p>上一模块的公式评分指标 CDM 也要提前跑通。评测配置中的 CDM_plain 只导出预测公式与参考公式的匹配对；导出后还需实际计算 CDM 得分。有文字与表格成绩，却没有公式 CDM，就缺少 Overall 综合分的一项。</p>"
      },
      {
        "title": "保留哪些文件，别人才能检查结论",
        "body": "<p class=\"table-hint\">左右滑动，查看表格的全部列。</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"可横向滚动的课程表格\"><table><thead><tr><th>证据</th><th>为什么需要</th></tr></thead><tbody><tr><td>版本、配置、命令与模型哈希</td><td>确认实际跑的是哪个系统。</td></tr><tr><td>数据清单、种子和成功／失败页数</td><td>确认评测范围，避免只报告成功页面。</td></tr><tr><td>逐页 JSON、Markdown 和错误日志</td><td>核对内容、结构及异常，不能只看截图。</td></tr><tr><td>耗时、吞吐、显存记录</td><td>明确是否包含预热、GPU 缓存和完整输出生成。</td></tr><tr><td>官方指标 JSON、匹配对和评测日志</td><td>检查评分来源和统计口径。</td></tr></tbody></table></div><p>等每页的预测真正生成后再停表。运行失败、漏页或输出截断时，把页号和原因留下来，并计入测试记录。</p>"
      },
      {
        "title": "沿架构定位错误，再提出改进",
        "body": "<p>假设表格在最终文件里不见了。用下面的切换演示找一找，哪一步最先缺了信息，以及你会先看哪份输出。</p><div data-widget=\"failures\"></div><p>如果表格完全缺失，先检查是否检测到以及是否进入裁剪；如果框正确但单元格错误，再检查识别结果；如果内容都在却位置交叉，检查排序和组装。这样提出原因有对应证据，避免把所有差异笼统归因于显卡。</p><p>从结构上看，漏检与错裁可能让信息在识别前丢失，区域独立识别也可能缺少跨区域上下文。低置信区域复查和必要的上下文补充是可研究方向，但本论文没有验证这些改进的收益。</p><div class=\"evidence-note\"><span>分析判断</span>交互中的故障开关是机制演示，不是实测错误样本；上述改进属于分析建议。</div>"
      },
      {
        "title": "回到 PPT：怎样结束这场报告",
        "body": "<p>P13 先交代真实完成范围，展示能够追溯的结果，并解释一个具体差异。P14 回到研究问题：先定位有效区域，让紧凑模型集中处理需要识别的内容；与此同时，前级必须尽可能找全、裁准并保留结构。贡献与边界都应沿同一条数据流说明。</p><details class=\"optional-detail\"><summary>准备追问：五个问题及回答要点</summary><p><b>传统 OCR 也先检测再识别，贡献在哪里？</b>面向整页结构解析，将布局检测、学习得到的阅读顺序和统一元素 VLM 配合；不要声称首次提出两阶段 OCR。</p><p><b>排序网络输入什么？</b>按 Figure 4 解释坐标和类别嵌入、关系建模及后处理。</p><p><b>0.9B 为什么可能用到很多显存？</b>区分权重、激活、解码缓存、并发与后端预留。</p><p><b>消融是否证明排序网络独立贡献 2.66 分？</b>Table S2 替换的是布局方案，不能单独归因。</p><p><b>实测低于论文怎么办？</b>依次检查版本、样本范围、分辨率、评测及阶段错误，再用受控对照验证原因。</p></details>"
      }
    ],
    "example": "",
    "takeaway": "复现范围要与实际证据对应；错误分析应追到具体阶段，改进建议应与论文验证分开。",
    "talk": "P13 只报告已经运行并留证的部分，解释一项差异。P14 以具体错误回扣两阶段设计的前提，贡献与局限都沿定位、识别、组装的过程讲。",
    "bridge": "做完下面的最终挑战，再回到 P02，试着用陌生页面讲清研究问题。",
    "facts": "正文 Figure 3、Tables 2、7：方法与对照基准；官方 v1 Pipeline 与模型卡：组件、版本及输出；OmniDocBench v1_5：数据、评测和 CDM 配置",
    "analysis": "教学图和交互均有单独标记。示例输出未经模型运行；对方法边界的推断不作为论文实测结论。",
    "quiz": [
      {
        "q": "只跑了预先抽样的 180 页，最准确的实验名称是什么？",
        "opts": [
          "完整复现论文",
          "局部推理复现／子集评测",
          "重新训练 PaddleOCR-VL"
        ],
        "a": 1,
        "why": "180 页是从 1,355 页里选出的子集。结果能说明这批页面上的推理表现，汇报时要交代怎么抽样。",
        "wrongReasons": [
          "没有覆盖完整测试集与训练过程。",
          "",
          "此过程使用现有权重，没有训练模型。"
        ],
        "displayOrder": [
          1,
          0,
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
          1,
          2
        ]
      }
    ],
    "practice": "用 90 秒汇报一次假设中的实验记录框架，不编造数值：交代版本、范围、证据和一项待查问题。再用 40 秒结束整场。",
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
    "refs": [
      "正文 Figure 3、Tables 2、7：方法与对照基准",
      "官方 v1 Pipeline 与模型卡：组件、版本及输出",
      "OmniDocBench v1_5：数据、评测和 CDM 配置"
    ],
    "shortTitle": "复现与方法边界",
    "challenge": [
      {
        "prompt": "在纸上圈出标题、正文、公式、表格、图表和图注。表格占了多宽？",
        "answer": "表格横跨两栏，把页面分成上、下两部分。标题在页顶。公式在左上正文后。图表和图注在右下，相邻但应分别标注。可打开上方的参考框，检查有没有把两个部分错误地圈成一块。",
        "review": [
          "m4",
          "复习区域检测"
        ]
      },
      {
        "prompt": "以跨栏表格为例，写出检测、排序和区域识别各应交出什么。",
        "answer": "检测交出包含完整表格的边界框和 table 类别。排序确定这块表格在页面中的相对位置。框用于裁图，识别模型收到裁图和任务指令，输出单元格内容与结构。",
        "review": [
          "m3",
          "复习组件分工"
        ]
      },
      {
        "prompt": "给出一条阅读路径。解释为什么不能顺着纵坐标从上到下读，也不能一直读完左栏再读右栏。",
        "answer": "右上正文引出 Table 1，左下正文解读表中的结果，所以表格应排在两段之间。参考路径是标题 → 左上正文和公式 → 右上正文 → 表格 → 左下正文 → 图表和图注。只按高度容易把上半页读成交叉顺序。读完整条左栏再转右栏，又会在看表前读到结果分析。你可以提出另一条有版面和内容依据的路径。",
        "review": [
          "m5",
          "复习阅读顺序"
        ]
      },
      {
        "prompt": "最终结果里整张表格都不见了。你会先看哪个中间产物，接着查哪一步？",
        "answer": "先看布局结果是否有覆盖完整表格的框和 table 类别。如果缺框，查布局检测与过滤。如果框和类别都正确，再看裁图清单里有没有表格、识别结果是否生成，以及组装时是否丢弃了这一块。",
        "review": [
          "m9",
          "复习故障定位"
        ]
      },
      {
        "prompt": "表格里的字都读对了，却丢了跨列的表头。你会拿什么证据分辨裁剪、识别和组装的问题？",
        "answer": "先对照原图与裁图，看跨列表头是否被切掉。裁图完整时，用 VLM 的区域输出检查列的合并关系。若区域输出正确而整页文件错了，再查格式转换和组装。",
        "review": [
          "m6",
          "复习区域识别"
        ]
      },
      {
        "prompt": "为两种错误选指标并解释理由。其一是跨列表头被拆开，其二是左右栏接错。",
        "answer": "用 TEDS-S 看表格结构，能反映跨列表头被拆开。要同时考虑单元格文字可补看 TEDS。用 Reading Order Edit 看匹配区域的排列，页面 Overall 不含这一项。单页可以说明错误，比较模型还需要有标注的样本集。",
        "review": [
          "m8",
          "复习评测指标"
        ]
      },
      {
        "prompt": "合上提示，画出从这页图像到结构化输出的流程。用 90 秒解释为什么分两阶段，并说出一个会失败的地方。",
        "answer": "先说明整页要保存内容与版面关系。画出布局阶段交付的位置、类别与顺序，画出按框裁图、VLM 按指令识别，再画出按序组装。用跨栏表格说明收益和风险：只把表格区域交给精细识别，但漏检或裁掉表头会让下游缺少信息。",
        "review": [
          "m3",
          "回到整套流程"
        ]
      }
    ],
    "rehearsalRubric": [
      "能交代复现想验证哪个结果。",
      "能说明要固定的模型、数据、评测与输出。",
      "能沿检测、裁剪、识别和组装追查一个错误。",
      "能说出一份可以请别人复查的证据。",
      "能准确说明当前完成范围，以及还有什么待测。"
    ]
  }
];

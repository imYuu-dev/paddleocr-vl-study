const EXPERIMENT_DATA = {
  "env": {
    "gpu": "NVIDIA GeForce RTX 3090 (24,576 MiB)",
    "driver": "550.163.01 (CUDA 12.4 驱动)",
    "os": "Linux x86_64（隔离 Conda 环境，未改动已有训练环境）",
    "python": "3.11.16",
    "paddle": "3.2.1 (CUDA 11.8)",
    "paddleocr": "3.3.2",
    "paddlex": "3.3.12",
    "numpy": "1.26.4",
    "backend": "Paddle 原生本地后端（batch_size=1，未启用 vLLM）",
    "flags": {
      "use_layout_detection": true,
      "use_doc_orientation_classify": false,
      "use_doc_unwarping": false,
      "use_chart_recognition": false,
      "merge_layout_blocks": true
    },
    "initSec": 1.725,
    "warmupSec": 13.617,
    "avgSec": 16.129,
    "totalSec": 129.032,
    "globalPeakVramMiB": 5764,
    "date": "2026-12-14",
    "models": [
      {
        "name": "PP-DocLayoutV2",
        "role": "粗阶段布局检测与阅读顺序（对应论文 VRFM）",
        "file": "inference.pdiparams",
        "sizeMB": 202.34,
        "sha256": "45404a84c9fdf91d",
        "source": "百度官方 BOS"
      },
      {
        "name": "PaddleOCR-VL-0.9B",
        "role": "细阶段多模态元素识别（NaViT + MLP + ERNIE-4.5-0.3B）",
        "file": "model.safetensors",
        "sizeMB": 1828.44,
        "sha256": "3085f1042e184f68",
        "source": "百度官方 BOS",
        "minPixels": 147384,
        "maxPixels": 2822400
      },
      {
        "name": "PP-OCRv5_server_det/rec",
        "role": "普通文字行检测+识别基线对照（无版面/表格/顺序模块）",
        "file": "官方缓存",
        "sizeMB": null,
        "sha256": "官方默认",
        "source": "本地已有缓存"
      }
    ]
  },
  "samples": [
    {
      "id": "01_dual_column_intro",
      "num": "01",
      "title": "样本 01 · 双栏学术首页",
      "category": "双栏正文",
      "note": "标题、作者、摘要、双栏正文与脚注；跨栏续段自动合并",
      "width": 1700,
      "height": 2200,
      "elapsedSec": 12.786,
      "peakVramMiB": 5528,
      "peakPaddleMiB": 2049.4,
      "numBlocks": 14,
      "nonemptyBlocks": 12,
      "detBoxes": 14,
      "mdChars": 4491,
      "labelCounts": {
        "header_image": 1,
        "header": 1,
        "doc_title": 1,
        "text": 5,
        "paragraph_title": 2,
        "abstract": 1,
        "footnote": 2,
        "number": 1
      },
      "minDetScore": 0.8099,
      "maxDetScore": 0.9901,
      "origImg": "assets/experiment/samples/01_dual_column_intro.jpg",
      "detImg": "assets/experiment/layout/01_dual_column_intro_det.jpg",
      "orderImg": "assets/experiment/layout/01_dual_column_intro_order.jpg",
      "mdPreview": "# Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing\n\nCheng Cui $ ^{1*} $  Ting Sun $ ^{1*} $  Suyin Liang $ ^{1,2} $  Tingquan Gao $ ^{1} $  Zelun Zhang $ ^{1} $  Jiaxuan Liu $ ^{1} $  Xueqing Wang $ ^{1} $  Changda Zhou $ ^{1} $  Hongen Liu $ ^{1} $  Manhui Lin $ ^{1} $  Yue Zhang $ ^{1} $  Yubo Zhang $ ^{1} $  Jing Zhang $ ^{1} $  Jun Zhang $ ^{1} $  Xing Wei $ ^{2} $  Yi Liu $ ^{1\\dagger} $  Dianhai Yu $ ^{1} $  Yanjun Ma $ ^{1} $ \n\n $ ^{1} $ Baidu Inc., China  $ ^{2} $ Xi'an Jiaotong University\n\n## Abstract\n\nDocument parsing is a fine-grained task where image resolution significantly impacts performance. While advanced research leveraging vision-language models benefits from high-resolution input to boost model performance, this often leads to a quadratic increase in the number of vision tokens and significantly raises computational costs. We attribute this inefficiency to substantial visual regions redundancy in document images, like background. To tackle this, we propose PaddleOCR-VL, a novel coarse-to-fine architecture that focuses on semantically relevant regions while suppressing redundant ones, thereby improving both efficiency and performance. Specifically, we introduce a lightweight Valid Region Focus Module (VRFM) which leverages localization and contextual relationship prediction capabilities to identify valid vision tokens. Subsequently, we design and train a compact yet powerful 0.9B vision-language model (PaddleOCR-VL-0.9B) to perform detailed recognition, guided by VRFM outputs to avoid direct processing of the entire large image. Extensive experiments demonstrate that PaddleOCR-VL achieves state-of-the-art performance in both page-level parsing and element-level recognition. It significantly outperforms existing solutions, exhibits strong competitiveness against top-tier VLMs, and delivers fast inference while utilizing substantially fewer vision tokens and parameters, highlighting the effectiveness of targeted coarse-to-fine parsing for accurate and efficient document understanding. The source code and models are publicly available at https://github.com/PaddlePaddle/PaddleOCR.\n\n### 1. Introduction\n\nDoc",
      "firstTableHtml": "",
      "blocks": [
        {
          "idx": 1,
          "label": "header_image",
          "order": null,
          "bbox": [
            181.0,
            7.0,
            309.0,
            92.0
          ],
          "detScore": 0.8099,
          "content": "",
          "contentLen": 0,
          "crop": null
        },
        {
          "idx": 2,
          "label": "header",
          "order": null,
          "bbox": [
            359.0,
            2.0,
            1335.0,
            104.0
          ],
          "detScore": 0.9451,
          "content": "This CVPR paper is the Open Access version, provided by the Computer Vision Foundation. Except for this watermark, it is identical to the accepted version; the final published version of the proceedings is available on IEEE Xplore.",
          "contentLen": 231,
          "crop": null
        },
        {
          "idx": 3,
          "label": "doc_title",
          "order": 1,
          "bbox": [
            366.0,
            286.0,
            1331.0,
            385.0
          ],
          "detScore": 0.974,
          "content": "Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing",
          "contentLen": 90,
          "crop": "assets/experiment/crops/01_dual_column_intro_b03.jpg"
        },
        {
          "idx": 4,
          "label": "text",
          "order": 2,
          "bbox": [
            187.0,
            447.0,
            1507.0,
            569.0
          ],
          "detScore": 0.9682,
          "content": "Cheng Cui $ ^{1*} $  Ting Sun $ ^{1*} $  Suyin Liang $ ^{1,2} $  Tingquan Gao $ ^{1} $  Zelun Zhang $ ^{1} $  Jiaxuan Liu $ ^{1} $  Xueqing Wang $ ^{1} $  Changda Zhou $ ^{1} $  Hongen Liu $ ^{1} $  Manhui Lin $ ^{1} $  Yue Zhang $ ^{1} $  Yubo Zhang $ ^{1} $  Jing Zhang $ ^{1} $  Jun Zhang $ ^{1} $  Xing Wei $ ^{2} $  Yi Liu $ ^{1\\dagger} $  Dianhai Yu $ ^{1} $  Yanjun Ma $ ^{1} $ ",
          "contentLen": 385,
          "crop": null
        },
        {
          "idx": 5,
          "label": "text",
          "order": 3,
          "bbox": [
            504.0,
            588.0,
            1194.0,
            630.0
          ],
          "detScore": 0.9216,
          "content": " $ ^{1} $ Baidu Inc., China  $ ^{2} $ Xi'an Jiaotong University",
          "contentLen": 63,
          "crop": null
        },
        {
          "idx": 6,
          "label": "paragraph_title",
          "order": 4,
          "bbox": [
            422.0,
            711.0,
            559.0,
            748.0
          ],
          "detScore": 0.9127,
          "content": "Abstract",
          "contentLen": 8,
          "crop": null
        },
        {
          "idx": 7,
          "label": "abstract",
          "order": 5,
          "bbox": [
            152.0,
            756.0,
            826.0,
            1723.0
          ],
          "detScore": 0.9901,
          "content": "Document parsing is a fine-grained task where image resolution significantly impacts performance. While advanced research leveraging vision-language models benefits from high-resolution input to boost model performance, this often leads to a quadratic increase in the number of vision tokens and significantly raises computational costs. We attribute this inefficiency to substantial visual regions redundancy in document images, like background. To tackle this, we propose PaddleOCR-VL, a novel coarse-to-fine architecture that focuses on semantically relevant regions while suppressing redundant ones, thereby improving both efficiency and performance. Specifically, we introduce a lightweight Valid Region Focus Module (VRFM) which leverages localization and contextual relationship prediction capabilities to identify valid vision tokens. Subsequently, we design and train a compact yet powerful 0.9B vision-language model (PaddleOCR-VL-0.9B) to perform detailed recognition, guided by VRFM outputs to avoid direct processing of the entire large image. Extensive experiments demonstrate that PaddleOCR-VL achieves state-of-the-art performance in both page-level parsing and element-level recognition. It significantly outperforms existing solutions, exhibits strong competitiveness against top-tier VLMs, and delivers fast inference while utilizing substantially fewer vision tokens and parameters, highlighting the effectiveness of targeted coarse-to-fine parsing for accurate and efficient document understanding. The source code and models are publicly available at https://github.com/PaddlePaddle/PaddleOCR.",
          "contentLen": 1615,
          "crop": "assets/experiment/crops/01_dual_column_intro_b07.jpg"
        },
        {
          "idx": 8,
          "label": "paragraph_title",
          "order": 6,
          "bbox": [
            157.0,
            1775.0,
            380.0,
            1810.0
          ],
          "detScore": 0.9304,
          "content": "1. Introduction",
          "contentLen": 15,
          "crop": null
        },
        {
          "idx": 9,
          "label": "text",
          "order": 7,
          "bbox": [
            154.0,
            1832.0,
            824.0,
            1903.0
          ],
          "detScore": 0.9651,
          "content": "Documents serve as core information carriers, with their complexity and volume growing at an exponential rate, making document parsing an indispensable key technology. The primary goal of document parsing  $ [11, 20, 24, 32] $  is to enable deep structural and semantic understanding of documents. Specifically, it involves recognizing the document elements (text, formulas, tables, charts, images, etc.) and determining the correct reading order. Document parsing plays a crucial role in constructing training corpora for large language models (LLMs)  $ [1, 3, 49] $  and applications like RAG (Retrieval-Augmented Generation)  $ [19] $ , making its accuracy and efficiency a major research focus.",
          "contentLen": 698,
          "crop": "assets/experiment/crops/01_dual_column_intro_b09.jpg"
        },
        {
          "idx": 10,
          "label": "text",
          "order": 8,
          "bbox": [
            870.0,
            715.0,
            1545.0,
            1048.0
          ],
          "detScore": 0.9879,
          "content": "",
          "contentLen": 0,
          "crop": "assets/experiment/crops/01_dual_column_intro_b10.jpg"
        },
        {
          "idx": 11,
          "label": "text",
          "order": 9,
          "bbox": [
            869.0,
            1052.0,
            1546.0,
            1986.0
          ],
          "detScore": 0.9888,
          "content": "Current document parsing methods can be grouped into three families: pipeline-based approaches, general vision-language models (VLMs), and specialized VLM approaches. Pipeline-based methods [7, 44] connect expert components such as region detection, text recognition, and structure reconstruction to parse layouts; they work well on simple pages but are prone to error propagation and struggle with complex layouts, which limits applicability [20]. General VLMs, enabled by large-scale multimodal pretraining [2, 13, 23], have recently shown strong OCR and document-understanding capabilities without handcrafted modules; nevertheless, on handwritten or highly structured documents they frequently exhibit hallucinations, severe recognition errors, and reading order confusion, and their computational cost and latency increase with the number of visual tokens required by high-resolution pages. Specialized VLM approaches tailor the multimodal architecture to documents: end-to-end models [33, 39] process entire pages to capture page-level semantics, avoiding some generalization limits of pipelines but typically relying on large parameter counts and encountering layout degradation and efficiency bottlenecks on long documents [11]; VLM assembled pipelines [11, 32] perform layout parsing followed by element-level recognition, which can suffer from coordinate drift on densely populated pages and, at the layout stage, higher computational cost than task-specific detectors [40]. To mitigate efficiency constraints, recent work reduces visual tokens for high-resolution inputs [48]; how-",
          "contentLen": 1592,
          "crop": null
        },
        {
          "idx": 12,
          "label": "footnote",
          "order": null,
          "bbox": [
            184.0,
            1925.0,
            493.0,
            1954.0
          ],
          "detScore": 0.8958,
          "content": " $ ^{*} $ The authors contributed equally.",
          "contentLen": 42,
          "crop": null
        },
        {
          "idx": 13,
          "label": "footnote",
          "order": null,
          "bbox": [
            183.0,
            1953.0,
            603.0,
            1983.0
          ],
          "detScore": 0.908,
          "content": " $ ^{\\dagger} $ Corresponding author (liuyi22@baidu.com).",
          "contentLen": 57,
          "crop": null
        },
        {
          "idx": 14,
          "label": "number",
          "order": null,
          "bbox": [
            815.0,
            2080.0,
            884.0,
            2108.0
          ],
          "detScore": 0.8944,
          "content": "16655",
          "contentLen": 5,
          "crop": null
        }
      ]
    },
    {
      "id": "02_mixed_fig_chart",
      "num": "02",
      "title": "样本 02 · 图文与统计图混排",
      "category": "图文混排",
      "note": "双栏正文 + Figure 2 多子图柱状图（默认关闭图表识别）",
      "width": 1700,
      "height": 2200,
      "elapsedSec": 8.604,
      "peakVramMiB": 5528,
      "peakPaddleMiB": 2019.5,
      "numBlocks": 14,
      "nonemptyBlocks": 13,
      "detBoxes": 14,
      "mdChars": 3635,
      "labelCounts": {
        "image": 1,
        "figure_title": 1,
        "text": 5,
        "paragraph_title": 6,
        "number": 1
      },
      "minDetScore": 0.8607,
      "maxDetScore": 0.9887,
      "origImg": "assets/experiment/samples/02_mixed_fig_chart.jpg",
      "detImg": "assets/experiment/layout/02_mixed_fig_chart_det.jpg",
      "orderImg": "assets/experiment/layout/02_mixed_fig_chart_order.jpg",
      "mdPreview": "<div style=\"text-align: center;\"><img src=\"imgs/img_in_image_box_166_205_1530_659.jpg\" alt=\"Image\" width=\"80%\" /></div>\n\n\n<div style=\"text-align: center;\">Figure 2. Architectural comparison of End-to-end VLM and our method. Among various types of document images, the valid area accounts for less than 50% on average. Therefore, our proposed PaddleOCR-VL can achieve improvements in visual information processing by discarding redundant regions.</div>\n\n\nstrates strong robustness on challenging content, including handwritten and historical documents.\n\n### 2. Related Work\n\n#### 2.1. Pipeline-based Methods\n\nEarly works predominantly followed a pipeline paradigm  $ [7, 44] $ , in which document parsing was decomposed into several sequential stages. The process typically began with layout detection, identifying the spatial boundaries of layout elements such as text blocks, figures, and tables. Subsequently, a series of specialized expert models were applied to these detected regions to perform tasks like text recognition, table structure reconstruction, and mathematical formula recognition. Although this modular design enabled task-specific optimization, it required multiple independent models and resulted in a complex and cumbersome overall system.\n\n#### 2.2. General VLM Methods\n\nRecent progress in general-purpose vision-language models has opened up new possibilities for document understanding  $ [2, 13, 23] $ . These models are typically pretrained on large-scale image–text datasets, enabling them to capture cross-modal correspondences between visual and linguistic signals within a unified framework. When applied to document images, they can interpret both layout and textual semantics without relying on explicit OCR or handcrafted layout modules. This allows for end-to-end processing and flexible adaptation across diverse tasks such as captioning, visual question answering, and even form understanding.\n\n#### 2.3. Specialized VLM Methods\n\nSpecialized Vision–Language Models have been proposed to address the limitations of general-purpose VLMs in document parsing  $ [10, 11, 20, 32, 39, 48] $ . Among them, MinerU2.5  $ [32] $  and Dolphin  $ [11] $  employ unified multim",
      "firstTableHtml": "",
      "blocks": []
    },
    {
      "id": "03_arch_diagram_text",
      "num": "03",
      "title": "样本 03 · 架构图与双栏正文",
      "category": "架构图混排",
      "note": "Figure 4 结构图 + 20 个细分文本与小标题块",
      "width": 1700,
      "height": 2200,
      "elapsedSec": 11.302,
      "peakVramMiB": 5528,
      "peakPaddleMiB": 2003.1,
      "numBlocks": 20,
      "nonemptyBlocks": 19,
      "detBoxes": 20,
      "mdChars": 3992,
      "labelCounts": {
        "image": 1,
        "figure_title": 1,
        "text": 11,
        "paragraph_title": 6,
        "number": 1
      },
      "minDetScore": 0.8691,
      "maxDetScore": 0.9881,
      "origImg": "assets/experiment/samples/03_arch_diagram_text.jpg",
      "detImg": "assets/experiment/layout/03_arch_diagram_text_det.jpg",
      "orderImg": "assets/experiment/layout/03_arch_diagram_text_order.jpg",
      "mdPreview": "<div style=\"text-align: center;\"><img src=\"imgs/img_in_image_box_175_214_1521_597.jpg\" alt=\"Image\" width=\"79%\" /></div>\n\n\n<div style=\"text-align: center;\">Figure 4. Architecture of the Valid Region Focus Module (VRFM).</div>\n\n\nfurther enhancing it with 3D-RoPE [2] for positional representation. This combination of NaViT and ERNIE-4.5-0.3B yields significant gains in document parsing, achieving faster inference with a minimal memory footprint.\n\n#### 3.2. Dataset\n\nAs a core factor in achieving SOTA model performance, we propose a systematic methodology for constructing such datasets, which gathers a diverse set of data to ensure comprehensive coverage from multiple sources as follows.\n\n##### 3.2.1. Data Curation\n\nTo ensure breadth and diversity, we construct our dataset from four primary sources: open-source, synthesized, web-crawled, and in-house data.\n\nOpen-Source Datasets. We build upon a foundation of established public datasets. This includes text from CASIA-HWDB  $ [21] $ , mathematical expressions from UniMER1M  $ [43] $  and MathWriting  $ [12] $ , and charts from datasets such as ChartQA  $ [28] $ , PlotQA  $ [30] $ , Unichart  $ [29] $ , and others  $ [4, 8, 16, 17, 25, 41] $ . All data is rigorously filtered to remove low-quality annotations.\n\nSynthesized Datasets. To address the inherent imbalance in public data, we employ a cost-effective synthesis strategy to generate large volumes of underrepresented data types, promoting unbiased model performance.\n\nNetwork-Accessible Datasets. To enhance generalization and robustness, we collect a diverse corpus of real-world documents from the internet. This collection, including academic papers, newspapers, and handwritten scans, exposes the model to varied layouts and styles, mitigating overfitting to canonical data.\n\nIn-house Datasets. Finally, we incorporate our extensive in-house datasets, accumulated over years of OCR research. These datasets, covering a wide range of document parsing tasks, are added in controlled proportions and are crucial for the model’s state-of-the-art performance.\n\n##### 3.2.2. Automatic Data Annotation\n\nWe employ an automatic pipeline for large-scale data annotation. First, the expe",
      "firstTableHtml": "",
      "blocks": []
    },
    {
      "id": "04_math_and_table1",
      "num": "04",
      "title": "样本 04 · 公式与训练参数表",
      "category": "公式与表格",
      "note": "Table 1 + 行内数学符号；含真实花体 LaTeX 识别缺陷",
      "width": 1700,
      "height": 2200,
      "elapsedSec": 16.386,
      "peakVramMiB": 5528,
      "peakPaddleMiB": 2013.5,
      "numBlocks": 21,
      "nonemptyBlocks": 20,
      "detBoxes": 30,
      "mdChars": 6550,
      "labelCounts": {
        "text": 14,
        "paragraph_title": 4,
        "table": 1,
        "figure_title": 1,
        "number": 1
      },
      "minDetScore": 0.4126,
      "maxDetScore": 0.989,
      "origImg": "assets/experiment/samples/04_math_and_table1.jpg",
      "detImg": "assets/experiment/layout/04_math_and_table1_det.jpg",
      "orderImg": "assets/experiment/layout/04_math_and_table1_order.jpg",
      "mdPreview": "for 100 epochs on our 20k+ sample dataset. Next, we freeze the core and train only the pointer network for 200 epochs. This stage learns a pairwise ordering matrix using the noise-robust Generalized Cross Entropy Loss [51], the AdamW optimizer, and a constant learning rate of 2e-4.\n\n##### 3.3.2. Element-level Recognition\n\nPaddleOCR-VL-0.9B is a vision-language Model composed of a vision encoder, a projector, and a language model. We adopt a post-adaptation strategy, initializing the vision encoder with Keye-VL and the language model with ERNIE-4.5-0.3B weights. The training, built upon ERNIEKit  $ [35] $ , is divided into two stages. Stage 1: Pre-\n\n\n<table border=1 style='margin: auto; width: max-content;'><tr><td style='text-align: center;'>Stages</td><td style='text-align: center;'>Stage 1</td><td style='text-align: center;'>Stage 2</td></tr><tr><td style='text-align: center;'>Training Samples</td><td style='text-align: center;'>29M</td><td style='text-align: center;'>2.7M</td></tr><tr><td style='text-align: center;'>Max Resolution</td><td style='text-align: center;'>1280  $ \\times $  28  $ \\times $  28</td><td style='text-align: center;'>2048  $ \\times $  28  $ \\times $  28</td></tr><tr><td style='text-align: center;'>Sequence length</td><td style='text-align: center;'>16384</td><td style='text-align: center;'>16384</td></tr><tr><td style='text-align: center;'>Trainable components</td><td style='text-align: center;'>All</td><td style='text-align: center;'>All</td></tr><tr><td style='text-align: center;'>Batch sizes</td><td style='text-align: center;'>128</td><td style='text-align: center;'>128</td></tr><tr><td style='text-align: center;'>Data Augmentation</td><td style='text-align: center;'>Yes</td><td style='text-align: center;'>Yes</td></tr><tr><td style='text-align: center;'>Maximum LR</td><td style='text-align: center;'>$ 5 \\times 10^{-5} $</td><td style='text-align: center;'>$ 5 \\times 10^{-6} $</td></tr><tr><td style='text-align: center;'>Minimum LR</td><td style='text-align: center;'>$ 5 \\times 10^{-6} $</td><td style='text-align: center;'>$ 5 \\times 10^{-7} $</td></tr><tr><td style='text-align: center;'>Epoch</td><td style='text-align: center;'>1</td>",
      "firstTableHtml": "<table border=1 style='margin: auto; width: max-content;'><tr><td style='text-align: center;'>Stages</td><td style='text-align: center;'>Stage 1</td><td style='text-align: center;'>Stage 2</td></tr><tr><td style='text-align: center;'>Training Samples</td><td style='text-align: center;'>29M</td><td style='text-align: center;'>2.7M</td></tr><tr><td style='text-align: center;'>Max Resolution</td><td style='text-align: center;'>1280  $ \\times $  28  $ \\times $  28</td><td style='text-align: center;'>2048  $ \\times $  28  $ \\times $  28</td></tr><tr><td style='text-align: center;'>Sequence length</td><td style='text-align: center;'>16384</td><td style='text-align: center;'>16384</td></tr><tr><td style='text-align: center;'>Trainable components</td><td style='text-align: center;'>All</td><td style='text-align: center;'>All</td></tr><tr><td style='text-align: center;'>Batch sizes</td><td style='text-align: center;'>128</td><td style='text-align: center;'>128</td></tr><tr><td style='text-align: center;'>Data Augmentation</td><td style='text-align: center;'>Yes</td><td style='text-align: center;'>Yes</td></tr><tr><td style='text-align: center;'>Maximum LR</td><td style='text-align: center;'>$ 5 \\times 10^{-5} $</td><td style='text-align: center;'>$ 5 \\times 10^{-6} $</td></tr><tr><td style='text-align: center;'>Minimum LR</td><td style='text-align: center;'>$ 5 \\times 10^{-6} $</td><td style='text-align: center;'>$ 5 \\times 10^{-7} $</td></tr><tr><td style='text-align: center;'>Epoch</td><td style='text-align: center;'>1</td><td style='text-align: center;'>2</td></tr></table>",
      "blocks": []
    },
    {
      "id": "05_complex_table_main",
      "num": "05",
      "title": "样本 05 · 复杂跨栏大表（Table 2）",
      "category": "复杂跨栏大表",
      "note": "25×10 合并单元格大表；含 PP-OCRv5 同页对照",
      "width": 1700,
      "height": 2200,
      "elapsedSec": 26.498,
      "peakVramMiB": 5764,
      "peakPaddleMiB": 2138.8,
      "numBlocks": 14,
      "nonemptyBlocks": 13,
      "detBoxes": 16,
      "mdChars": 14019,
      "labelCounts": {
        "table": 2,
        "figure_title": 2,
        "text": 7,
        "paragraph_title": 2,
        "number": 1
      },
      "minDetScore": 0.4071,
      "maxDetScore": 0.9903,
      "origImg": "assets/experiment/samples/05_complex_table_main.jpg",
      "detImg": "assets/experiment/layout/05_complex_table_main_det.jpg",
      "orderImg": "assets/experiment/layout/05_complex_table_main_order.jpg",
      "mdPreview": "\n<table border=1 style='margin: auto; width: max-content;'><tr><td style='text-align: center;'>Model Type</td><td style='text-align: center;'>Methods</td><td style='text-align: center;'>Parameters</td><td style='text-align: center;'>Vision Tokens</td><td style='text-align: center;'>Overall↑</td><td style='text-align: center;'>TextEdit↓</td><td style='text-align: center;'>FormulaCDM↑</td><td style='text-align: center;'>TableTEDS↑</td><td style='text-align: center;'>TableTEDS-S↑</td><td style='text-align: center;'>Reading OrderEdit↓</td></tr><tr><td rowspan=\"3\">Pipeline Tools</td><td style='text-align: center;'>Marker-1.8.2 [37]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>71.30</td><td style='text-align: center;'>0.206</td><td style='text-align: center;'>76.66</td><td style='text-align: center;'>57.88</td><td style='text-align: center;'>71.17</td><td style='text-align: center;'>0.250</td></tr><tr><td style='text-align: center;'>Mineru2-pipeline [44]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>75.51</td><td style='text-align: center;'>0.209</td><td style='text-align: center;'>76.55</td><td style='text-align: center;'>70.90</td><td style='text-align: center;'>79.11</td><td style='text-align: center;'>0.225</td></tr><tr><td style='text-align: center;'>PP-StructureV3 [7]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>86.73</td><td style='text-align: center;'>0.073</td><td style='text-align: center;'>85.79</td><td style='text-align: center;'>81.68</td><td style='text-align: center;'>89.48</td><td style='text-align: center;'>0.073</td></tr><tr><td rowspan=\"5\">General VLMs</td><td style='text-align: center;'>GPT-4o [1]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>75.02</td><td style='text-align: center;'>0.217</td><td style='text-align: center;'>79.70</td><td style='text-align: center;'>67.07</td><td style='text-align: center;'>76.09</td><td style='text-align: center;'>0.148</td></tr><tr><td style='text-alig",
      "firstTableHtml": "<table border=1 style='margin: auto; width: max-content;'><tr><td style='text-align: center;'>Model Type</td><td style='text-align: center;'>Methods</td><td style='text-align: center;'>Parameters</td><td style='text-align: center;'>Vision Tokens</td><td style='text-align: center;'>Overall↑</td><td style='text-align: center;'>TextEdit↓</td><td style='text-align: center;'>FormulaCDM↑</td><td style='text-align: center;'>TableTEDS↑</td><td style='text-align: center;'>TableTEDS-S↑</td><td style='text-align: center;'>Reading OrderEdit↓</td></tr><tr><td rowspan=\"3\">Pipeline Tools</td><td style='text-align: center;'>Marker-1.8.2 [37]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>71.30</td><td style='text-align: center;'>0.206</td><td style='text-align: center;'>76.66</td><td style='text-align: center;'>57.88</td><td style='text-align: center;'>71.17</td><td style='text-align: center;'>0.250</td></tr><tr><td style='text-align: center;'>Mineru2-pipeline [44]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>75.51</td><td style='text-align: center;'>0.209</td><td style='text-align: center;'>76.55</td><td style='text-align: center;'>70.90</td><td style='text-align: center;'>79.11</td><td style='text-align: center;'>0.225</td></tr><tr><td style='text-align: center;'>PP-StructureV3 [7]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>86.73</td><td style='text-align: center;'>0.073</td><td style='text-align: center;'>85.79</td><td style='text-align: center;'>81.68</td><td style='text-align: center;'>89.48</td><td style='text-align: center;'>0.073</td></tr><tr><td rowspan=\"5\">General VLMs</td><td style='text-align: center;'>GPT-4o [1]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>75.02</td><td style='text-align: center;'>0.217</td><td style='text-align: center;'>79.70</td><td style='text-align: center;'>67.07</td><td style='text-align: center;'>76.09</td><td style='text-align: center;'>0.148</td></tr><tr><td style='text-align: center;'>InternVL3-76B [54]</td><td style='text-align: center;'>76B</td><td style='text-align: center;'>7277</td><td style='text-align: center;'>80.33</td><td style='text-align: center;'>0.131</td><td style='text-align: center;'>83.42</td><td style='text-align: center;'>70.64</td><td style='text-align: center;'>77.74</td><td style='text-align: center;'>0.113</td></tr><tr><td style='text-align: center;'>InternVL3.5-241B [46]</td><td style='text-align: center;'>241B</td><td style='text-align: center;'>7277</td><td style='text-align: center;'>82.67</td><td style='text-align: center;'>0.142</td><td style='text-align: center;'>87.23</td><td style='text-align: center;'>75.00</td><td style='text-align: center;'>81.28</td><td style='text-align: center;'>0.125</td></tr><tr><td style='text-align: center;'>Qwen2.5-VL-72B [2]</td><td style='text-align: center;'>72B</td><td style='text-align: center;'>5626</td><td style='text-align: center;'>87.02</td><td style='text-align: center;'>0.094</td><td style='text-align: center;'>88.27</td><td style='text-align: center;'>82.15</td><td style='text-align: center;'>86.22</td><td style='text-align: center;'>0.102</td></tr><tr><td style='text-align: center;'>Gemini-2.5 Pro [13]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>88.03</td><td style='text-align: center;'>0.075</td><td style='text-align: center;'>85.82</td><td style='text-align: center;'>85.71</td><td style='text-align: center;'>90.29</td><td style='text-align: center;'>0.097</td></tr><tr><td rowspan=\"16\">Specialized VLMs</td><td style='text-align: center;'>Dolphin [11]</td><td style='text-align: center;'>322M</td><td style='text-align: center;'>-</td><td style='text-align: center;'>74.67</td><td style='text-align: center;'>0.125</td><td style='text-align: center;'>67.85</td><td style='text-align: center;'>68.70</td><td style='text-align: center;'>77.77</td><td style='text-align: center;'>0.124</td></tr><tr><td style='text-align: center;'>OCRFlux-3B [5]</td><td style='text-align: center;'>3B</td><td style='text-align: center;'>5626</td><td style='text-align: center;'>74.82</td><td style='text-align: center;'>0.193</td><td style='text-align: center;'>68.03</td><td style='text-align: center;'>75.75</td><td style='text-align: center;'>80.23</td><td style='text-align: center;'>0.202</td></tr><tr><td style='text-align: center;'>Mistral OCR [31]</td><td style='text-align: center;'>-</td><td style='text-align: center;'>-</td><td style='text-align: center;'>78.83</td><td style='text-align: center;'>0.164</td><td style='text-align: center;'>82.84</td><td style='text-align: center;'>70.03</td><td style='text-align: center;'>78.04</td><td style='text-align: center;'>0.144</td></tr><tr><td style='text-align: center;'>POINTS-Reader [24]</td><td style='text-align: center;'>3B</td><td style='text-align: center;'>5626</td><td style='text-align: center;'>80.98</td><td style='text-align: center;'>0.134</td><td style='text-align: center;'>79.20</td><td style='text-align: center;'>77.13</td><td style='text-align: center;'>81.66</td><td style='text-align: center;'>0.145</td></tr><tr><td style='text-align: center;'>olmOCR-7B [38]</td><td style='text-align: center;'>7B</td><td style='text-align: center;'>5626</td><td style='text-align: center;'>81.79</td><td style='text-align: center;'>0.096</td><td style='text-align: center;'>86.04</td><td style='text-align: center;'>68.92</td><td style='text-align: center;'>74.77</td><td style='text-align: center;'>0.121</td></tr><tr><td style='text-align: center;'>MinerU2-VLM [33]</td><td style='text-align: center;'>0.9B</td><td style='text-align: center;'>7277</td><td style='text-align: center;'>85.56</td><td style='text-align: center;'>0.078</td><td style='text-align: center;'>80.95</td><td style='text-align: center;'>83.54</td><td style='text-align: center;'>87.66</td><td style='text-align: center;'>0.086</td></tr><tr><td style='text-align: center;'>Nanonets-OCR-s [27]</td><td style='text-align: center;'>3B</td><td style='text-align: center;'>5626</td><td style='text-align: center;'>85.59</td><td style='text-align: center;'>0.093</td><td style='text-align: center;'>85.90</td><td style='text-align: center;'>80.14</td><td style='text-align: center;'>85.57</td><td style='text-align: center;'>0.108</td></tr><tr><td style='text-align: center;'>DeepSeek-OCR-Gundam-M [48]</td><td style='text-align: center;'>3B</td><td style='text-align: center;'>1854</td><td style='text-align: center;'>86.46</td><td style='text-align: center;'>0.081</td><td style='text-align: center;'>89.45</td><td style='text-align: center;'>78.02</td><td style='text-align: center;'>81.55</td><td style='text-align: center;'>0.093</td></tr><tr><td style='text-align: center;'>MonkeyOCR-pro-1.2B [20]</td><td style='text-align: center;'>1.9B</td><td style='text-align: center;'>3962</td><td style='text-align: center;'>86.96</td><td style='text-align: center;'>0.084</td><td style='text-align: center;'>85.02</td><td style='text-align: center;'>84.24</td><td style='text-align: center;'>89.02</td><td style='text-align: center;'>0.130</td></tr><tr><td style='text-align: center;'>MonkeyOCR-3B [20]</td><td style='text-align: center;'>3.7B</td><td style='text-align: center;'>3962</td><td style='text-align: center;'>87.13</td><td style='text-align: center;'>0.075</td><td style='text-align: center;'>87.45</td><td style='text-align: center;'>81.39</td><td style='text-align: center;'>85.92</td><td style='text-align: center;'>0.129</td></tr><tr><td style='text-align: center;'>dots.ocr [39]</td><td style='text-align: center;'>3B</td><td style='text-align: center;'>5513</td><td style='text-align: center;'>88.41</td><td style='text-align: center;'>0.048</td><td style='text-align: center;'>83.22</td><td style='text-align: center;'>86.78</td><td style='text-align: center;'>90.62</td><td style='text-align: center;'>0.053</td></tr><tr><td style='text-align: center;'>MonkeyOCR-pro-3B [20]</td><td style='text-align: center;'>3.7B</td><td style='text-align: center;'>3962</td><td style='text-align: center;'>88.85</td><td style='text-align: center;'>0.075</td><td style='text-align: center;'>87.25</td><td style='text-align: center;'>86.78</td><td style='text-align: center;'>90.63</td><td style='text-align: center;'>0.128</td></tr><tr><td style='text-align: center;'>MinerU2.5 [32]</td><td style='text-align: center;'>1.2B</td><td style='text-align: center;'>3256</td><td style='text-align: center;'>90.67</td><td style='text-align: center;'>0.047</td><td style='text-align: center;'>88.46</td><td style='text-align: center;'>88.22</td><td style='text-align: center;'>92.38</td><td style='text-align: center;'>0.044</td></tr><tr><td style='text-align: center;'>PaddleOCR-VL-S</td><td style='text-align: center;'>0.9B</td><td style='text-align: center;'>1898</td><td style='text-align: center;'>91.55</td><td style='text-align: center;'>0.035</td><td style='text-align: center;'>90.30</td><td style='text-align: center;'>87.89</td><td style='text-align: center;'>92.31</td><td style='text-align: center;'>0.044</td></tr><tr><td style='text-align: center;'>PaddleOCR-VL-M</td><td style='text-align: center;'>0.9B</td><td style='text-align: center;'>2259</td><td style='text-align: center;'>92.17</td><td style='text-align: center;'>0.035</td><td style='text-align: center;'>90.22</td><td style='text-align: center;'>89.75</td><td style='text-align: center;'>93.72</td><td style='text-align: center;'>0.043</td></tr><tr><td style='text-align: center;'>PaddleOCR-VL-L</td><td style='text-align: center;'>0.9B</td><td style='text-align: center;'>2561</td><td style='text-align: center;'>92.62</td><td style='text-align: center;'>0.035</td><td style='text-align: center;'>90.90</td><td style='text-align: center;'>90.48</td><td style='text-align: center;'>94.19</td><td style='text-align: center;'>0.043</td></tr></table>",
      "blocks": [
        {
          "idx": 1,
          "label": "table",
          "order": null,
          "bbox": [
            162.0,
            200.0,
            1538.0,
            886.0
          ],
          "detScore": 0.9903,
          "content": "<table><tr><td>Model Type</td><td>Methods</td><td>Parameters</td><td>Vision Tokens</td><td>Overall↑</td><td>TextEdit↓</td><td>FormulaCDM↑</td><td>TableTEDS↑</td><td>TableTEDS-S↑</td><td>Reading OrderEdit↓</td></tr><tr><td rowspan=\"3\">Pipeline Tools</td><td>Marker-1.8.2 [37]</td><td>-</td><td>-</td><td>71.30</td><td>0.206</td><td>76.66</td><td>57.88</td><td>71.17</td><td>0.250</td></tr><tr><td>Mineru2-pipeline [44]</td><td>-</td><td>-</td><td>75.51</td><td>0.209</td><td>76.55</td><td>70.90</td><td>79.11</td><td>0.225</td></tr><tr><td>PP-StructureV3 [7]</td><td>-</td><td>-</td><td>86.73</td><td>0.073</td><td>85.79</td><td>81.68</td><td>89.48</td><td>0.073</td></tr><tr><td rowspan=\"5\">General VLMs</td><td>GPT-4o [1]</td><td>-</td><td>-</td><td>75.02</td><td>0.217</td><td>79.70</td><td>67.07</td><td>76.09</td><td>0.148</td></tr><tr><td>InternVL3-76B [54]</td><td>76B</td><td>7277</td><td>80.33</td><td>0.131</td><td>83.42</td><td>70.64</td><td>77.74</td><td>0.113</td></tr><tr><td>InternVL3.5-241B [46]</td><td>241B</td><td>7277</td><td>82.67</td><td>0.142</td><td>87.23</td><td>75.00</td><td>81.28</td><td>0.125</td></tr><tr><td>Qwen2.5-VL-72B [2]</td><td>72B</td><td>5626</td><td>87.02</td><td>0.094</td><td>88.27</td><td>82.15</td><td>86.22</td><td>0.102</td></tr><tr><td>Gemini-2.5 Pro [13]</td><td>-</td><td>-</td><td>88.03</td><td>0.075</td><td>85.82</td><td>85.71</td><td>90.29</td><td>0.097</td></tr><tr><td rowspan=\"16\">Specialized VLMs</td><td>Dolphin [11]</td><td>322M</td><td>-</td><td>74.67</td><td>0.125</td><td>67.85</td><td>68.70</td><td>77.77</td><td>0.124</td></tr><tr><td>OCRFlux-3B [5]</td><td>3B</td><td>5626</td><td>74.82</td><td>0.193</td><td>68.03</td><td>75.75</td><td>80.23</td><td>0.202</td></tr><tr><td>Mistral OCR [31]</td><td>-</td><td>-</td><td>78.83</td><td>0.\n...（长表完整片段请查看下方对照）",
          "contentLen": 3754,
          "crop": "assets/experiment/crops/05_complex_table_main_b01.jpg"
        },
        {
          "idx": 2,
          "label": "figure_title",
          "order": null,
          "bbox": [
            153.0,
            914.0,
            1542.0,
            976.0
          ],
          "detScore": 0.9676,
          "content": "Table 2. Comprehensive evaluation of document parsing on OmniDocBench v1.5. Results are reported by OmniDocBench  $ [34] $  unless Ours. In PaddleOCR-VL, S, M, and L refer to the same PaddleOCR-VL weights using different vsion tokens.",
          "contentLen": 234,
          "crop": null
        },
        {
          "idx": 3,
          "label": "text",
          "order": 1,
          "bbox": [
            154.0,
            1036.0,
            824.0,
            1137.0
          ],
          "detScore": 0.9801,
          "content": "element type independently. To validate this advantage, we conduct element-level evaluations on text, tables, formulas, and charts using both public and in-house benchmarks.",
          "contentLen": 173,
          "crop": null
        },
        {
          "idx": 4,
          "label": "paragraph_title",
          "order": 2,
          "bbox": [
            156.0,
            1157.0,
            451.0,
            1190.0
          ],
          "detScore": 0.9415,
          "content": "4.2.1. Table Recognition",
          "contentLen": 24,
          "crop": null
        },
        {
          "idx": 5,
          "label": "text",
          "order": 3,
          "bbox": [
            154.0,
            1200.0,
            823.0,
            1301.0
          ],
          "detScore": 0.9698,
          "content": "For table recognition, we utilize OmniDocBench-Table-block to validate the effectiveness of PaddleOCR-VL-0.9B based on TEDS  $ [53] $  and Edit Distance.",
          "contentLen": 153,
          "crop": null
        },
        {
          "idx": 6,
          "label": "table",
          "order": null,
          "bbox": [
            167.0,
            1331.0,
            810.0,
            1478.0
          ],
          "detScore": 0.9811,
          "content": "<table><tr><td>Methods</td><td>Overall TEDS $ \\uparrow $</td><td>Structural TEDS $ \\uparrow $</td><td>Overall Edit Dist $ \\downarrow $</td></tr><tr><td>MinerU2-VLM [33]</td><td>0.9002</td><td>0.9369</td><td>0.0734</td></tr><tr><td>dots.ocr [39]</td><td>0.8194</td><td>0.8442</td><td>0.1508</td></tr><tr><td>MinerU2.5 [32]</td><td>0.9005</td><td>0.9539</td><td>0.0693</td></tr><tr><td>PaddleOCR-VL-L</td><td>0.9046</td><td>0.9420</td><td>0.0681</td></tr></table>",
          "contentLen": 461,
          "crop": "assets/experiment/crops/05_complex_table_main_b06.jpg"
        },
        {
          "idx": 7,
          "label": "figure_title",
          "order": null,
          "bbox": [
            155.0,
            1506.0,
            821.0,
            1566.0
          ],
          "detScore": 0.9639,
          "content": "Table 3. Comparison of OmniDocBench-Table-block Performance",
          "contentLen": 59,
          "crop": null
        },
        {
          "idx": 8,
          "label": "text",
          "order": 4,
          "bbox": [
            153.0,
            1585.0,
            825.0,
            1985.0
          ],
          "detScore": 0.9889,
          "content": "OmniDocBench-Table-block: To evaluate table recognition performance, we used the OmniDocBench-Table-block benchmark, with metrics including TEDS and Edit Distance. As shown in Table 3, PaddleOCR-VL-L achieves the best overall performance among all compared methods. Specifically, it obtains the highest Overall TEDS of 0.9046 and the lowest Overall Edit Distance of 0.0681, indicating superior performance in capturing both table structure and content while reducing recognition errors. Although MinerU2.5 achieves the best Structural TEDS of 0.9539, PaddleOCR-VL-L remains more competitive in overall table recognition accuracy. These results demonstrate the effectiveness of PaddleOCR-VL-L for table recognition on OmniDocBench-Table-block.",
          "contentLen": 742,
          "crop": null
        },
        {
          "idx": 9,
          "label": "text",
          "order": 5,
          "bbox": [
            871.0,
            1036.0,
            1542.0,
            1101.0
          ],
          "detScore": 0.9697,
          "content": "",
          "contentLen": 0,
          "crop": null
        },
        {
          "idx": 10,
          "label": "paragraph_title",
          "order": 6,
          "bbox": [
            873.0,
            1132.0,
            1155.0,
            1165.0
          ],
          "detScore": 0.9414,
          "content": "4.2.2. Text Recognition",
          "contentLen": 23,
          "crop": null
        },
        {
          "idx": 11,
          "label": "text",
          "order": 7,
          "bbox": [
            871.0,
            1178.0,
            1542.0,
            1276.0
          ],
          "detScore": 0.9798,
          "content": "For text recognition, we utilize OmniDocBench-OCR-block to validate the effectiveness of models based on the edit distance metric.",
          "contentLen": 130,
          "crop": null
        },
        {
          "idx": 12,
          "label": "text",
          "order": 8,
          "bbox": [
            870.0,
            1281.0,
            1545.0,
            1614.0
          ],
          "detScore": 0.989,
          "content": "OmniDocBench-OCR-block: From the 1355 images of OmniDocBench v1.5, we extracted all text-related sub-images based on layout detection labels, removing any with null annotations. This process resulted in a total of 17,148 block-level images. This evaluation set is named OmniDocBench-OCR-block, with the ground truth still sourced from OmniDocBench. This evaluation set can more accurately assess the model's text recognition performance without being affected by layout detection. We use the average normalized edit distance for evaluation.",
          "contentLen": 540,
          "crop": null
        },
        {
          "idx": 13,
          "label": "text",
          "order": 9,
          "bbox": [
            869.0,
            1618.0,
            1546.0,
            1986.0
          ],
          "detScore": 0.9889,
          "content": "In Table 4, we present a comprehensive comparison of performance across various document types using different models. Our model, PaddleOCR-VL, consistently demonstrates superior performance, achieving the lowest error rates in almost all categories. Specifically, PaddleOCR-VL achieves the best results in the PPT2PDF (0.049), Academic Literature (0.021), Book (0.047), Colorful Textbook (0.082), Exam Paper (0.115), Magazine (0.020), Newspaper (0.035), Note (0.077), and Research Report (0.031) categories. These results highlight PaddleOCR-VL's robust and versatile capability in handling diverse document types, es",
          "contentLen": 618,
          "crop": null
        },
        {
          "idx": 14,
          "label": "number",
          "order": null,
          "bbox": [
            815.0,
            2080.0,
            882.0,
            2107.0
          ],
          "detScore": 0.8954,
          "content": "16661",
          "contentLen": 5,
          "crop": null
        }
      ]
    },
    {
      "id": "06_multi_tables_dense",
      "num": "06",
      "title": "样本 06 · 密集多表格混排",
      "category": "密集多表格",
      "note": "同页 4 张多级合并表格（Tables 4–7）；表题归为 figure_title",
      "width": 1700,
      "height": 2200,
      "elapsedSec": 20.231,
      "peakVramMiB": 5764,
      "peakPaddleMiB": 2003.1,
      "numBlocks": 20,
      "nonemptyBlocks": 20,
      "detBoxes": 20,
      "mdChars": 10275,
      "labelCounts": {
        "table": 4,
        "figure_title": 4,
        "text": 7,
        "paragraph_title": 4,
        "number": 1
      },
      "minDetScore": 0.9132,
      "maxDetScore": 0.9886,
      "origImg": "assets/experiment/samples/06_multi_tables_dense.jpg",
      "detImg": "assets/experiment/layout/06_multi_tables_dense_det.jpg",
      "orderImg": "assets/experiment/layout/06_multi_tables_dense_order.jpg",
      "mdPreview": "\n<table border=1 style='margin: auto; width: max-content;'><tr><td rowspan=\"2\">Methods</td><td colspan=\"9\">Edit Distance  $ \\downarrow $</td></tr><tr><td style='text-align: center;'>PPT</td><td style='text-align: center;'>Academic Literature</td><td style='text-align: center;'>Book</td><td style='text-align: center;'>Colorful Textbook</td><td style='text-align: center;'>Exam Paper</td><td style='text-align: center;'>Magazine</td><td style='text-align: center;'>Newspaper</td><td style='text-align: center;'>Note</td><td style='text-align: center;'>Research Report</td></tr><tr><td style='text-align: center;'>Qwen2.5-VL-72B [2]</td><td style='text-align: center;'>0.054</td><td style='text-align: center;'>0.023</td><td style='text-align: center;'>0.061</td><td style='text-align: center;'>0.084</td><td style='text-align: center;'>0.195</td><td style='text-align: center;'>0.032</td><td style='text-align: center;'>0.056</td><td style='text-align: center;'>0.118</td><td style='text-align: center;'>0.040</td></tr><tr><td style='text-align: center;'>MonkeyOCR-pro-3B [20]</td><td style='text-align: center;'>0.058</td><td style='text-align: center;'>0.021</td><td style='text-align: center;'>0.064</td><td style='text-align: center;'>0.096</td><td style='text-align: center;'>0.116</td><td style='text-align: center;'>0.023</td><td style='text-align: center;'>0.058</td><td style='text-align: center;'>0.124</td><td style='text-align: center;'>0.052</td></tr><tr><td style='text-align: center;'>MinerU2.5 [32]</td><td style='text-align: center;'>0.195</td><td style='text-align: center;'>0.089</td><td style='text-align: center;'>0.111</td><td style='text-align: center;'>0.234</td><td style='text-align: center;'>0.194</td><td style='text-align: center;'>0.147</td><td style='text-align: center;'>0.056</td><td style='text-align: center;'>0.142</td><td style='text-align: center;'>0.094</td></tr><tr><td style='text-align: center;'>Dolphin [11]</td><td style='text-align: center;'>0.237</td><td style='text-align: center;'>0.095</td><td style='text-align: center;'>0.135</td><td style='text-align: center;'>0.347</td><td style='text-align: center;'>0.248</td><td style='text-align: center;'>0.2",
      "firstTableHtml": "<table border=1 style='margin: auto; width: max-content;'><tr><td rowspan=\"2\">Methods</td><td colspan=\"9\">Edit Distance  $ \\downarrow $</td></tr><tr><td style='text-align: center;'>PPT</td><td style='text-align: center;'>Academic Literature</td><td style='text-align: center;'>Book</td><td style='text-align: center;'>Colorful Textbook</td><td style='text-align: center;'>Exam Paper</td><td style='text-align: center;'>Magazine</td><td style='text-align: center;'>Newspaper</td><td style='text-align: center;'>Note</td><td style='text-align: center;'>Research Report</td></tr><tr><td style='text-align: center;'>Qwen2.5-VL-72B [2]</td><td style='text-align: center;'>0.054</td><td style='text-align: center;'>0.023</td><td style='text-align: center;'>0.061</td><td style='text-align: center;'>0.084</td><td style='text-align: center;'>0.195</td><td style='text-align: center;'>0.032</td><td style='text-align: center;'>0.056</td><td style='text-align: center;'>0.118</td><td style='text-align: center;'>0.040</td></tr><tr><td style='text-align: center;'>MonkeyOCR-pro-3B [20]</td><td style='text-align: center;'>0.058</td><td style='text-align: center;'>0.021</td><td style='text-align: center;'>0.064</td><td style='text-align: center;'>0.096</td><td style='text-align: center;'>0.116</td><td style='text-align: center;'>0.023</td><td style='text-align: center;'>0.058</td><td style='text-align: center;'>0.124</td><td style='text-align: center;'>0.052</td></tr><tr><td style='text-align: center;'>MinerU2.5 [32]</td><td style='text-align: center;'>0.195</td><td style='text-align: center;'>0.089</td><td style='text-align: center;'>0.111</td><td style='text-align: center;'>0.234</td><td style='text-align: center;'>0.194</td><td style='text-align: center;'>0.147</td><td style='text-align: center;'>0.056</td><td style='text-align: center;'>0.142</td><td style='text-align: center;'>0.094</td></tr><tr><td style='text-align: center;'>Dolphin [11]</td><td style='text-align: center;'>0.237</td><td style='text-align: center;'>0.095</td><td style='text-align: center;'>0.135</td><td style='text-align: center;'>0.347</td><td style='text-align: center;'>0.248</td><td style='text-align: center;'>0.233</td><td style='text-align: center;'>0.121</td><td style='text-align: center;'>0.309</td><td style='text-align: center;'>0.213</td></tr><tr><td style='text-align: center;'>PaddleOCR-VL-L</td><td style='text-align: center;'>0.049</td><td style='text-align: center;'>0.021</td><td style='text-align: center;'>0.047</td><td style='text-align: center;'>0.082</td><td style='text-align: center;'>0.115</td><td style='text-align: center;'>0.020</td><td style='text-align: center;'>0.035</td><td style='text-align: center;'>0.077</td><td style='text-align: center;'>0.031</td></tr></table>",
      "blocks": []
    },
    {
      "id": "07_plain_text_refs",
      "num": "07",
      "title": "样本 07 · 纯文本双栏参考文献",
      "category": "密集纯文本",
      "note": "25 条参考文献拆成 27 块，凸显多块串行解码耗时",
      "width": 1700,
      "height": 2200,
      "elapsedSec": 23.477,
      "peakVramMiB": 5764,
      "peakPaddleMiB": 2003.1,
      "numBlocks": 27,
      "nonemptyBlocks": 27,
      "detBoxes": 29,
      "mdChars": 5710,
      "labelCounts": {
        "paragraph_title": 1,
        "reference_content": 25,
        "number": 1
      },
      "minDetScore": 0.847,
      "maxDetScore": 0.9931,
      "origImg": "assets/experiment/samples/07_plain_text_refs.jpg",
      "detImg": "assets/experiment/layout/07_plain_text_refs_det.jpg",
      "orderImg": "assets/experiment/layout/07_plain_text_refs_order.jpg",
      "mdPreview": "## References\n\n[1] Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. Gpt-4 technical report. arXiv preprint arXiv:2303.08774, 2023. 1, 7\n\n[2] Shuai Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Sibo Song, Kai Dang, Peng Wang, Shijie Wang, Jun Tang, et al. Qwen2. 5-vl technical report. arXiv preprint arXiv:2502.13923, 2025. 1, 3, 5, 7, 8\n\n[3] Baidu-ERNIE-Team. Ernie 4.5 technical report, 2025. 1, 4, 5\n\n[4] Leilani Battle, Peitong Duan, Zachery Miranda, Dana Mukusheva, Remco Chang, and Michael Stonebraker. Beagle: Automated extraction and interpretation of visualizations from the web. In Proceedings of the 2018 CHI conference on human factors in computing systems, pages 1–8, 2018. 5\n\n[5] chatdoc com. Ocrflux. https://github.com/chatdoc-com/OCRFlux, 2025. Accessed:2025-09-25.7\n\n[6] Jinyue Chen, Lingyu Kong, Haoran Wei, Chenglong Liu, Zheng Ge, Liang Zhao, Jianjian Sun, Chunrui Han, and Xiangyu Zhang. Onechart: Purify the chart structural extraction via one auxiliary token. In Proceedings of the 32nd ACM International Conference on Multimedia, pages 147–155, 2024. 8\n\n[7] Cheng Cui, Ting Sun, Manhui Lin, Tingquan Gao, Yubo Zhang, Jiaxuan Liu, Xueqing Wang, Zelun Zhang, Changda Zhou, Hongen Liu, et al. Paddleocr 3.0 technical report. arXiv preprint arXiv:2507.05595, 2025. 1, 3, 5, 7, 8\n\n[8] Kenny Davila, Bhargava Urala Kota, Srirangaraj Setlur, Venu Govindaraju, Christopher Tensmeyer, Sumit Shekhar, and Ritwick Chaudhry. Icdar 2019 competition on harvesting raw tables from infographics (chart-infographics). In 2019 International Conference on Document Analysis and Recognition (ICDAR), pages 1594–1599. IEEE, 2019. 5\n\n[9] Mostafa Dehghani, Basil Mustafa, Josip Djolonga, Jonathan Heek, Matthias Minderer, Mathilde Caron, Andreas Steiner, Joan Puigcerver, Robert Geirhos, Ibrahim M Alabdulmohsin, et al. Patch n'pack: Navit, a vision transformer for any aspect ratio and resolution. Advances in Neural Information Processing Systems, 36:2252–2274, 2023. 4\n\n[10] Yongkun Du, Zhineng Chen, Yazhen Xie, Weikang Bai, Hao Feng, Wei Shi, Yuchen Su, Can Huang, and ",
      "firstTableHtml": "",
      "blocks": []
    },
    {
      "id": "08_real_mixed_page",
      "num": "08",
      "title": "样本 08 · 真实图文表公式混排页",
      "category": "综合混排主线",
      "note": "同页含 3 张表、2 张曲线图、正文与独立公式；含第 11 块人名漏字错例（Springenberg → Springberg）",
      "width": 1393,
      "height": 1947,
      "elapsedSec": 9.748,
      "peakVramMiB": 5764,
      "peakPaddleMiB": 2003.1,
      "numBlocks": 17,
      "nonemptyBlocks": 15,
      "detBoxes": 20,
      "mdChars": 4372,
      "labelCounts": {
        "header": 1,
        "paragraph_title": 2,
        "table": 3,
        "figure_title": 5,
        "chart": 2,
        "text": 2,
        "display_formula": 1,
        "formula_number": 1
      },
      "minDetScore": 0.9168,
      "maxDetScore": 0.9881,
      "origImg": "assets/experiment/samples/08_real_mixed_page.jpg",
      "detImg": "assets/experiment/layout/08_real_mixed_page_det.jpg",
      "orderImg": "assets/experiment/layout/08_real_mixed_page_order.jpg",
      "mdPreview": "## 6 APPENDIX\n\n\n<table border=1 style='margin: auto; width: max-content;'><tr><td style='text-align: center;'></td><td colspan=\"3\">generalized residual blocks</td></tr><tr><td rowspan=\"3\">with shortcut connections</td><td style='text-align: center;'></td><td style='text-align: center;'>N</td><td style='text-align: center;'>Y</td></tr><tr><td style='text-align: center;'>N</td><td style='text-align: center;'>CNN</td><td style='text-align: center;'>ResNet Init</td></tr><tr><td style='text-align: center;'>Y</td><td style='text-align: center;'>ResNet</td><td style='text-align: center;'>RiR</td></tr></table>\n\n<div style=\"text-align: center;\">Figure 2: Relationship between standard CNN, ResNet, ResNet Init, and RiR architectures.</div>\n\n\n<div style=\"text-align: center;\"><img src=\"imgs/img_in_chart_box_377_605_819_906.jpg\" alt=\"Image\" width=\"31%\" /></div>\n\n\n<div style=\"text-align: center;\">Figure 3: Effect of ablating each stream of the generalized residual network architecture</div>\n\n\n<div style=\"text-align: center;\"><img src=\"imgs/img_in_chart_box_879_609_1311_911.jpg\" alt=\"Image\" width=\"31%\" /></div>\n\n\n<div style=\"text-align: center;\">Figure 4: ResNet and RiR with increased layers/block. All models have 15 blocks.</div>\n\n\n<div style=\"text-align: center;\">Table 3: Test set accuracy of baseline 32-layer CNN (He et al., 2015b) on CIFAR-10.</div>\n\n\n\n<table border=1 style='margin: auto; width: max-content;'><tr><td style='text-align: center;'>Model</td><td style='text-align: center;'>Accuracy (%)</td></tr><tr><td style='text-align: center;'>ResNet (He et al., 2015b)</td><td style='text-align: center;'>92.49</td></tr><tr><td style='text-align: center;'>CNN</td><td style='text-align: center;'>89.03</td></tr><tr><td style='text-align: center;'>ResNet</td><td style='text-align: center;'>92.32</td></tr><tr><td style='text-align: center;'>ResNet Init</td><td style='text-align: center;'>89.62</td></tr><tr><td style='text-align: center;'>RiR</td><td style='text-align: center;'>92.97</td></tr></table>\n\n<div style=\"text-align: center;\">Table 4: Performance of ALL-CNN-C from Springberg et al. (2014) with batch normalization (Ioffe & Szegedy, 2015). The original model without batch n",
      "firstTableHtml": "<table border=1 style='margin: auto; width: max-content;'><tr><td style='text-align: center;'></td><td colspan=\"3\">generalized residual blocks</td></tr><tr><td rowspan=\"3\">with shortcut connections</td><td style='text-align: center;'></td><td style='text-align: center;'>N</td><td style='text-align: center;'>Y</td></tr><tr><td style='text-align: center;'>N</td><td style='text-align: center;'>CNN</td><td style='text-align: center;'>ResNet Init</td></tr><tr><td style='text-align: center;'>Y</td><td style='text-align: center;'>ResNet</td><td style='text-align: center;'>RiR</td></tr></table>",
      "blocks": [
        {
          "idx": 1,
          "label": "header",
          "order": null,
          "bbox": [
            337.0,
            134.0,
            639.0,
            164.0
          ],
          "detScore": 0.9487,
          "content": "Workshop track - ICLR 2016",
          "contentLen": 26,
          "crop": "assets/experiment/crops/08_real_mixed_page_b01.jpg"
        },
        {
          "idx": 2,
          "label": "paragraph_title",
          "order": 1,
          "bbox": [
            336.0,
            274.0,
            527.0,
            306.0
          ],
          "detScore": 0.948,
          "content": "6 APPENDIX",
          "contentLen": 10,
          "crop": "assets/experiment/crops/08_real_mixed_page_b02.jpg"
        },
        {
          "idx": 3,
          "label": "table",
          "order": null,
          "bbox": [
            564.0,
            352.0,
            1115.0,
            479.0
          ],
          "detScore": 0.9829,
          "content": "<table><tr><td></td><td colspan=\"3\">generalized residual blocks</td></tr><tr><td rowspan=\"3\">with shortcut connections</td><td></td><td>N</td><td>Y</td></tr><tr><td>N</td><td>CNN</td><td>ResNet Init</td></tr><tr><td>Y</td><td>ResNet</td><td>RiR</td></tr></table>",
          "contentLen": 262,
          "crop": "assets/experiment/crops/08_real_mixed_page_b03.jpg"
        },
        {
          "idx": 4,
          "label": "figure_title",
          "order": null,
          "bbox": [
            375.0,
            509.0,
            1300.0,
            541.0
          ],
          "detScore": 0.9555,
          "content": "Figure 2: Relationship between standard CNN, ResNet, ResNet Init, and RiR architectures.",
          "contentLen": 88,
          "crop": "assets/experiment/crops/08_real_mixed_page_b04.jpg"
        },
        {
          "idx": 5,
          "label": "chart",
          "order": null,
          "bbox": [
            377.0,
            605.0,
            819.0,
            906.0
          ],
          "detScore": 0.981,
          "content": "",
          "contentLen": 0,
          "crop": "assets/experiment/crops/08_real_mixed_page_b05.jpg"
        },
        {
          "idx": 6,
          "label": "figure_title",
          "order": null,
          "bbox": [
            369.0,
            930.0,
            830.0,
            991.0
          ],
          "detScore": 0.966,
          "content": "Figure 3: Effect of ablating each stream of the generalized residual network architecture",
          "contentLen": 89,
          "crop": "assets/experiment/crops/08_real_mixed_page_b06.jpg"
        },
        {
          "idx": 7,
          "label": "chart",
          "order": null,
          "bbox": [
            879.0,
            609.0,
            1311.0,
            911.0
          ],
          "detScore": 0.9816,
          "content": "",
          "contentLen": 0,
          "crop": "assets/experiment/crops/08_real_mixed_page_b07.jpg"
        },
        {
          "idx": 8,
          "label": "figure_title",
          "order": null,
          "bbox": [
            849.0,
            930.0,
            1307.0,
            990.0
          ],
          "detScore": 0.9658,
          "content": "Figure 4: ResNet and RiR with increased layers/block. All models have 15 blocks.",
          "contentLen": 80,
          "crop": "assets/experiment/crops/08_real_mixed_page_b08.jpg"
        },
        {
          "idx": 9,
          "label": "figure_title",
          "order": null,
          "bbox": [
            335.0,
            1032.0,
            841.0,
            1094.0
          ],
          "detScore": 0.9644,
          "content": "Table 3: Test set accuracy of baseline 32-layer CNN (He et al., 2015b) on CIFAR-10.",
          "contentLen": 83,
          "crop": "assets/experiment/crops/08_real_mixed_page_b09.jpg"
        },
        {
          "idx": 10,
          "label": "table",
          "order": null,
          "bbox": [
            355.0,
            1121.0,
            824.0,
            1294.0
          ],
          "detScore": 0.9742,
          "content": "<table><tr><td>Model</td><td>Accuracy (%)</td></tr><tr><td>ResNet (He et al., 2015b)</td><td>92.49</td></tr><tr><td>CNN</td><td>89.03</td></tr><tr><td>ResNet</td><td>92.32</td></tr><tr><td>ResNet Init</td><td>89.62</td></tr><tr><td>RiR</td><td>92.97</td></tr></table>",
          "contentLen": 267,
          "crop": "assets/experiment/crops/08_real_mixed_page_b10.jpg"
        },
        {
          "idx": 11,
          "label": "figure_title",
          "order": null,
          "bbox": [
            844.0,
            1032.0,
            1353.0,
            1176.0
          ],
          "detScore": 0.9695,
          "content": "Table 4: Performance of ALL-CNN-C from Springberg et al. (2014) with batch normalization (Ioffe & Szegedy, 2015). The original model without batch normalization had 90.92% accuracy.",
          "contentLen": 181,
          "crop": "assets/experiment/crops/08_real_mixed_page_b11.jpg"
        },
        {
          "idx": 12,
          "label": "table",
          "order": null,
          "bbox": [
            882.0,
            1206.0,
            1318.0,
            1294.0
          ],
          "detScore": 0.9693,
          "content": "<table><tr><td>Model</td><td>Accuracy (%)</td></tr><tr><td>Standard initialization</td><td>93.22</td></tr><tr><td>ResNet Init</td><td>93.42</td></tr></table>",
          "contentLen": 157,
          "crop": "assets/experiment/crops/08_real_mixed_page_b12.jpg"
        },
        {
          "idx": 13,
          "label": "paragraph_title",
          "order": 2,
          "bbox": [
            336.0,
            1351.0,
            964.0,
            1381.0
          ],
          "detScore": 0.951,
          "content": "6.1 GENERALIZED RESIDUAL BLOCK IMPLEMENTATION",
          "contentLen": 45,
          "crop": "assets/experiment/crops/08_real_mixed_page_b13.jpg"
        },
        {
          "idx": 14,
          "label": "text",
          "order": 3,
          "bbox": [
            332.0,
            1402.0,
            1344.0,
            1603.0
          ],
          "detScore": 0.9881,
          "content": "We implement the generalized residual block with a modified initialization of a standard convolutional or fully connected (FC) layer that combines the identity shortcut with the desired linear transformation (convolution or matrix multiplication), which we call ResNet Init, and concatenating tensors for the residual r and transient t streams to form a single tensor x. Because the identity shortcut and the results of the same-stream and cross-stream transformations are summed to give the output for each stream, linear operations on r and t can be composed into a single linear operation on x (see Equation 2 for an example of ResNet Init applied to an FC layer).",
          "contentLen": 667,
          "crop": "assets/experiment/crops/08_real_mixed_page_b14.jpg"
        },
        {
          "idx": 15,
          "label": "display_formula",
          "order": 4,
          "bbox": [
            427.0,
            1648.0,
            1246.0,
            1719.0
          ],
          "detScore": 0.97,
          "content": " $$ \\mathbf{x}_{l+l}=\\sigma(W^{\\prime}_{l}\\mathbf{x}_{l})\\Leftrightarrow\\left[\\begin{array}{l}\\mathbf{r}_{l+1}\\\\ \\mathbf{t}_{l+1}\\end{array}\\right]=\\sigma((\\begin{bmatrix}W_{l,r\\rightarrow r}&W_{l,t\\rightarrow r}\\\\ W_{l,r\\rightarrow t}&W_{l,t\\rightarrow t}\\end{bmatrix}+\\begin{bmatrix}I&0\\\\ 0&0\\end{bmatrix})\\times\\left[\\begin{array}{l}\\mathbf{r}_{l}\\\\ \\mathbf{t}_{l}\\end{array}\\right]) $$ ",
          "contentLen": 390,
          "crop": "assets/experiment/crops/08_real_mixed_page_b15.jpg"
        },
        {
          "idx": 16,
          "label": "formula_number",
          "order": null,
          "bbox": [
            1307.0,
            1668.0,
            1339.0,
            1697.0
          ],
          "detScore": 0.9168,
          "content": "(2)",
          "contentLen": 3,
          "crop": "assets/experiment/crops/08_real_mixed_page_b16.jpg"
        },
        {
          "idx": 17,
          "label": "text",
          "order": 5,
          "bbox": [
            333.0,
            1743.0,
            1343.0,
            1913.0
          ],
          "detScore": 0.9872,
          "content": "To implement ResNet Init in a single FC layer, we concatenate weight matrices initialized by any existing scheme and then add a partial identity matrix (with 1s only on the first half of the diagonal) to the concatenated weight matrix. To implement ResNet Init in a single convolutional layer, we first concatenate convolutional kernels along the input dimension  $ (W_{l,x\\to r}=W_{l,r\\to r}+W_{l,t\\to r} $  and  $ W_{l,x\\to t}=W_{l,r\\to t}+W_{l,t\\to t}) $  and the filter dimension  $ (W_{l,x\\to x}=W_{l,x\\to r}+W_{l,x\\to t}) $ , and then similarly add half of an identity kernel. The output of the generalized residual block implemented",
          "contentLen": 639,
          "crop": "assets/experiment/crops/08_real_mixed_page_b17.jpg"
        }
      ]
    }
  ],
  "baseline": {
    "01_dual_column_intro": {
      "elapsedSec": 1.302,
      "numLines": 99,
      "meanRecScore": 0.9712,
      "minRecScore": 0.8313,
      "img": "assets/experiment/baseline/01_dual_column_intro_ppocrv5.jpg",
      "sampleLines": [
        "CyF",
        "This CVPR paper is the Open Access version, provided by the Computer Vision Foundation.",
        "Except for this watermark, it is identical to the accepted version;",
        "the final published version of the proceedings is available on IEEE Xplore.",
        "Boosting Document Parsing Effi ciency and Performance",
        "with Coarse-to-Fine Visual Processing",
        "Cheng Cui1TingSun1SuyinLiang1,2",
        "Tingquan Gao1",
        " Zelun Zhang1",
        "Jiaxuan Liu1",
        "Xueqing Wang1",
        "Changda Zhou1",
        "Hongen Liu1",
        "Manhui Lin1",
        "Yue Zhang",
        "1",
        "Yubo Zhang1",
        "Jing Zhang1",
        "Jun Zhang1",
        "Xing Wei2",
        "Yi Liu1",
        "Dianhai Yu1",
        "Yanjun Ma1",
        "1Baidu Inc., China",
        "2Xi' an Jiaotong University",
        "Abstract",
        "making document parsing an indispensable key technology.",
        "Document parsing is a fine-grained task where image",
        "The primary goal of document parsing [11, 20, 24, 32] is to",
        "resolution significantly impacts performance. While ad-",
        "enable deep structural and semantic understanding of doc-",
        "vanced research leveraging vision-language models bene-",
        "uments. Specifically, it involves recognizing the document",
        "fits from high-resolution input to boost model performance,",
        "elements (text, formulas, tables, charts, images, etc.) and",
        "determining the correct reading order. Document parsing",
        "this often leads to a quadratic increase in the number of",
        "plays a crucial role in constructing training corpora for large",
        "vision tokens and significantly raises computational costs.",
        "We attribute this inefficiency to substantial visual regions"
      ]
    },
    "05_complex_table_main": {
      "elapsedSec": 1.272,
      "numLines": 298,
      "meanRecScore": 0.9845,
      "minRecScore": 0.6179,
      "img": "assets/experiment/baseline/05_complex_table_main_ppocrv5.jpg",
      "sampleLines": [
        "Model Type",
        "Methods",
        "Parameters",
        "Vision Tokens",
        "Overall↑",
        "TextEdit↓",
        "FormulacDM↑",
        "TableTEDS↑",
        "TableTEDs-S↑",
        "Reading OrderEdit↓",
        "Marker-1.8.2 [37]",
        "-",
        "=",
        "71.30",
        "0.206",
        "76.66",
        "57.88",
        "71.17",
        "0.250",
        "Pipeline Tools",
        "Mineru2-pipeline [44]",
        "-",
        "-",
        "75.51",
        "0.209",
        "76.55",
        "70.90",
        "79.11",
        "0.225",
        "PP-StructureV3 [7]",
        "=",
        "-",
        "86.73",
        "0.073",
        "85.79",
        "81.68",
        "89.48",
        "0.073",
        "GPT-4o [1]",
        "-"
      ]
    }
  }
};

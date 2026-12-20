---
title: "EndoVLM: An Endoscopy Vision-Language Pre-training Model via Anatomy-Guided Sparsity and Progressive Alignment"
short_name: EndoVLM
rank: 5
venue: "MICCAI 2026"
authors:
  - name: "Zhenyu Yi"
    note: "co-first"
  - name: "Jianwei Xu"
    note: "co-first"
  - name: "Yue Hu"
  - name: "Zhongwei Qiu"
  - name: "Sijing Li"
  - name: "Liang Huang"
  - name: "Bin Lv"
  - name: "Ling Zhang"
  - name: "Yingda Xia"
author_note: "* denotes co-first author (equal contribution)"
image: "images/endovlm.png"
tldr: "EndoVLM learns from over 348,000 endoscopy exams by matching anatomical descriptions in reports to the frames they describe."
abstract: >-
  The development of foundation models (FMs) is crucial for advancing endoscopic image analysis. However, existing endoscopy FMs mainly rely on self-supervised learning from uni-modal images or videos, overlooking the rich semantic knowledge contained in clinical reports. Furthermore, effectively leveraging these records is hindered by a fundamental modality gap: structured anatomical descriptions are not naturally mapped to specific frames within the high-redundancy, uncurated visual streams. In this paper, we present EndoVLM, a novel vision-language FM pre-trained on over 348K endoscopic examinations, each pairing a clinical report with its corresponding image collection. An Anatomy-Guided Sparse Pooling mechanism utilizes textual descriptions as queries to drive sparse attention, efficiently aggregating semantically salient frames into anatomy-specific visual representations across redundant image-sets. Next, a Progressive Semantic-Aware Alignment strategy models clinical taxonomy (anatomy and pathological status) via structured soft targets, bridging the gap from global patient-level matching to fine-grained localized alignment. Finally, a Semantic-Concentrated Masked Autoencoder is applied exclusively to these semantic-rich frames, integrating low-level visual precision with robust high-level semantic representation. Extensive experiments across various downstream tasks demonstrate that EndoVLM outperforms existing foundation models and remains competitive with task-specific methods. Remarkably, EndoVLM also exhibits robust zero-shot generalization capabilities, highlighting its potential for broader clinical application.
links:
  paper: "https://link.springer.com/chapter/10.1007/978-3-032-38233-7_15"
  arxiv: "https://arxiv.org/abs/2608.04472"
  code: "https://github.com/Scatteredrain/EndoVLM"
  huggingface: "https://huggingface.co/Scatteredrain/EndoVLM"
followup:
  name: GI-VLP
  url: "https://github.com/Scatteredrain/GI-VLP"
bibtex: |
  @inproceedings{yi2026endovlm,
    title     = {EndoVLM: An Endoscopy Vision-Language Pre-training Model via Anatomy-Guided Sparsity and Progressive Alignment},
    author    = {Yi, Zhenyu and Xu, Jianwei and Hu, Yue and Qiu, Zhongwei and Li, Sijing and Huang, Liang and Lv, Bin and Zhang, Ling and Xia, Yingda},
    booktitle = {Medical Image Computing and Computer Assisted Intervention -- MICCAI 2026},
    series    = {Lecture Notes in Computer Science},
    volume    = {16892},
    pages     = {156--166},
    publisher = {Springer Nature Switzerland},
    year      = {2026},
    doi       = {10.1007/978-3-032-38233-7_15}
  }
---

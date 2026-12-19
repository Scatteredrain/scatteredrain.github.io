---
permalink: /
title: ""
redirect_from:
  - /about/
  - /about.html
---

<section id="about-me" class="intro" aria-labelledby="name">
  <div class="intro-heading">
    <h1 id="name">{{ site.author.name }} <span lang="zh-Hans">伊振宇</span></h1>
    <div class="profile-meta">
      <span class="location">
        <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" aria-hidden="true">
          <path d="M20 10c0 5.1-8 12-8 12S4 15.1 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>
        </svg>
        {{ site.author.location }}
      </span>
      <span class="status">Open to collaboration</span>
    </div>
  </div>
  <img class="portrait" src="{{ 'images/seaside.webp' | relative_url }}" alt="Illustration of Zhenyu Yi by the sea at sunset" width="1536" height="1024" fetchpriority="high">
  <div class="intro-copy">
    <p>I’m a second-year M.S. student at <strong>Shanghai Jiao Tong University</strong>, advised by <a href="https://scholar.google.com/citations?user=YEYK0MoAAAAJ&amp;hl=zh-CN&amp;oi=ao">Lichi&nbsp;Zhang</a> and <a href="https://scholar.google.com/citations?hl=zh-CN&amp;user=m6ZNDewAAAAJ">Qian&nbsp;Wang</a>. My research focuses on <strong>medical AI</strong>, computer vision, and multimodal learning.</p>
    <p>I was a research intern at <a href="https://damo.alibaba.com/research-areas?language=en">Alibaba DAMO Academy</a>. I worked with <a href="https://huster-hq.github.io/">Qiang&nbsp;Hu</a> during my B.S. at <strong>Huazhong University of Science and Technology</strong>.</p>
    <div class="contacts">
      <a class="contact-btn primary" href="mailto:{{ site.author.email }}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/></svg>
        Email
      </a>
      <a class="contact-btn" href="{{ site.author.googlescholar | escape }}">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 8.4 12 3l12 5.4-12 5.5L0 8.4Zm4 3.4v5.3c4.6 4.4 11.6 4.4 16 0v-5.3L12 16Z"/><path d="M22 10v6" stroke="currentColor" stroke-width="1.6"/></svg>
        Scholar
      </a>
      <a class="contact-btn" href="https://github.com/{{ site.author.github }}"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
      <a class="contact-btn" href="https://www.linkedin.com/in/{{ site.author.linkedin }}"><i class="fab fa-linkedin" aria-hidden="true"></i>LinkedIn</a>
    </div>
  </div>
</section>

<aside id="phd" class="phd-notice" aria-label="PhD opportunities">
  <svg viewBox="0 0 92 56" fill="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 40c23 13 36-13 21-14s-4 32 24 10" stroke="#6d9acb" stroke-width="1.7" stroke-dasharray="4 5"/>
    <g stroke="#2b65ae" stroke-width="2">
      <path d="m39 20 48-16-17 42-12-13-9 6 2-12Z" fill="#fff"/>
      <path d="m51 27 36-23-29 29-9 6Z" fill="#94c4f6"/>
      <path d="m58 33 12 13L87 4Z" fill="#c5dffb"/>
    </g>
  </svg>
  <div>
    <h2>I’m looking for <strong>PhD opportunities</strong> starting in <strong>Fall 2028</strong>.</h2>
    <p>I’m interested in multimodal learning, LLM evaluation, medical diagnosis, and representation learning.</p>
  </div>
  <a href="mailto:{{ site.author.email }}">Get in touch <span aria-hidden="true">↗</span></a>
</aside>

<div class="overview">
  <section aria-labelledby="interests">
    <h2 class="section-title" id="interests">Research Interests</h2>
    <ul class="interests">
      <li>
        <svg class="vision" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M4 11V6a2 2 0 0 1 2-2h5m10 0h5a2 2 0 0 1 2 2v5m0 10v5a2 2 0 0 1-2 2h-5m-10 0H6a2 2 0 0 1-2-2v-5"/>
          <path d="M5 16q11-15 22 0-11 15-22 0Z"/><circle cx="16" cy="16" r="3.6"/>
        </svg>
        <div>
          <h3>Medical Computer Vision</h3>
          <p>Analyzing endoscopic images and videos, and using brain imaging to support diagnosis.</p>
        </div>
      </li>
      <li>
        <svg class="layers" viewBox="0 0 32 32" aria-hidden="true">
          <path d="m3 10 13-7 13 7-13 7-13-7Zm0 6 13 7 13-7M3 22l13 7 13-7"/>
        </svg>
        <div>
          <h3>Learning with Limited Annotations</h3>
          <p>Learning from noisy labels and developing semi-supervised and weakly supervised methods for clinical data.</p>
        </div>
      </li>
      <li>
        <svg class="network" viewBox="0 0 32 32" aria-hidden="true">
          <path d="m16 8-8 13m16 0L16 8m-5 16h10M7 21l7-5m4 0 7 5m-9-8V9"/>
          <circle cx="16" cy="6" r="3.5"/><circle cx="16" cy="16" r="3"/><circle cx="7" cy="24" r="3.5"/><circle cx="25" cy="24" r="3.5"/>
        </svg>
        <div>
          <h3>Multimodal Learning &amp; Efficient MLLMs</h3>
          <p>Aligning vision and language during pretraining and making multimodal models more efficient for clinical reasoning.</p>
        </div>
      </li>
    </ul>
  </section>

  <section aria-labelledby="news-heading" id="news">
    <div class="section-heading">
      <h2 class="section-title" id="news-heading">News</h2>
      <button class="news-toggle" type="button" aria-controls="news-list" aria-expanded="false">
        <span>View all</span>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
      </button>
    </div>
    <ul class="news-list" id="news-list">
      <li><time datetime="2026-12">Dec 2026</time><div>Our paper <a href="https://openreview.net/forum?id=n3DF5lNthB" title="Distilling Reasoning Chain and Chain-Local Experiences for Few-Shot Multimodal In-Context Learning">Distill-ICL</a> was accepted at <strong>ICLR&nbsp;2027</strong>.</div></li>
      <li><time datetime="2026-12">Dec 2026</time><div>Our preprint <a href="https://arxiv.org/html/2612.18150v2" title="Cross-modal Heterogeneous Privileged Policy Optimization for Medical Image Understanding">HiPPO</a> is now on arXiv.</div></li>
      <li><time datetime="2026-12">Dec 2026</time><div>Our paper <a href="/papers/carve/">CARVE</a> was accepted at <strong>AAAI&nbsp;2027</strong>.</div></li>
      <li><time datetime="2026-08">Aug 2026</time><div><a href="/papers/phenomil/">PhenoMIL</a> was accepted by <strong>Medical Image Analysis&nbsp;(MedIA)</strong>.</div></li>
      <li><time datetime="2026-06">Jun 2026</time><div><a href="/papers/endovlm/">EndoVLM</a> and <a href="/papers/brain-adapter/">Brain-Adapter</a> were accepted at <strong class="venue">MICCAI 2026</strong>.</div></li>
      <li><time datetime="2026-06">Jun 2026</time><div><a href="https://link.springer.com/chapter/10.1007/978-3-032-38079-1_23">E-MRL</a> and <a href="https://link.springer.com/chapter/10.1007/978-3-032-38062-3_9">CerviThink</a> were accepted at <strong class="venue">MICCAI 2026</strong>.</div></li>
      <li><time datetime="2026-02">Feb 2026</time><div><a href="https://github.com/Huster-Hq/SAMIX">SAMIX</a> was accepted at <strong>CVPR 2026</strong>. Congratulations to Qiang Hu!</div></li>
      <li><time datetime="2024-12">Dec 2024</time><div><a href="https://ojs.aaai.org/index.php/AAAI/article/view/32371">MonoBox</a> was accepted at <strong>AAAI 2025</strong>.</div></li>
      <li><time datetime="2024-09">Sep 2024</time><div><a href="/papers/sali/">SALI</a> was selected for an <strong>oral presentation</strong> (&lt;3%) at <strong>MICCAI 2024</strong>.</div></li>
    </ul>
  </section>
</div>

<section class="publications" id="publications" aria-labelledby="selected">
  <div class="section-heading">
    <h2 class="section-title" id="selected">Selected Publications</h2>
    <a class="more-link" href="{{ '/papers/' | relative_url }}">First &amp; co-first author papers <span aria-hidden="true">→</span></a>
  </div>
  <p class="author-note">* denotes equal contribution.</p>

<article class="paper-box">
  <a class="paper-box-image" href="images/phenomil.png" aria-label="View full-size PhenoMIL teaser">
    <img src="images/thumbs/phenomil.webp" alt="PhenoMIL teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">MedIA 2026</div>
    <a class="paper-title" href="/papers/phenomil/">Learning from Limited Phenotype-Level Annotations for Promoting Multiple Instance Learning in Endoscopic Helicobacter pylori Infection Diagnosis</a>
    <div class="paper-authors"><strong>Zhenyu Yi*</strong>, Jianwei Xu*, Yue Hu*, Liang Huang, Zhilin Zheng, Haifeng Jin, Panpan Ma, Tanzhou Chen, Jie Pan, Xiaoyun Ding, Fangfang Zhang, Jiang Liu, Xiaoteng Wang, Yingda Xia, Bin Lv, Ling Zhang.</div>
    <p class="paper-summary">A phenotype-aware MIL framework for endoscopic <em>H. pylori</em> infection diagnosis with limited fine-grained annotations.</p>
    <div class="paper-links">
      <a href="https://www.sciencedirect.com/science/article/pii/S1361841526003361" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/Scatteredrain/PhenoMIL" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/endovlm.png" aria-label="View full-size EndoVLM teaser">
    <img src="images/thumbs/endovlm.webp" alt="EndoVLM teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">MICCAI 2026</div>
    <a class="paper-title" href="/papers/endovlm/">EndoVLM: An Endoscopy Vision-Language Pre-training Model via Anatomy-Guided Sparsity and Progressive Alignment</a>
    <div class="paper-authors"><strong>Zhenyu Yi*</strong>, Jianwei Xu*, Yue Hu, Zhongwei Qiu, Sijing Li, Liang Huang, Bin Lv, Ling Zhang, Yingda Xia.</div>
    <p class="paper-summary">An endoscopy VLM pretraining framework with anatomy-guided sparsity and progressive alignment.</p>
    <div class="paper-links">
      <a href="https://link.springer.com/chapter/10.1007/978-3-032-38233-7_15" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/Scatteredrain/EndoVLM" target="_blank" rel="noopener">Code</a>
      <a href="https://huggingface.co/Scatteredrain/EndoVLM" target="_blank" rel="noopener">Hugging Face</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/brain-adapter.png" aria-label="View full-size Brain-Adapter teaser">
    <img src="images/thumbs/brain-adapter.webp" alt="Brain-Adapter teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">MICCAI 2026</div>
    <a class="paper-title" href="/papers/brain-adapter/">Brain-Adapter: A Dual-Stream Vision-Language MIL Framework for Comprehensive 3D CT Diagnosis of Acute Intracranial Pathologies</a>
    <div class="paper-authors"><strong>Zhenyu Yi</strong>, Zhiyun Song, Yusong Sun, Zelin Liu, Manman Fei, Zhenhao Li, Jiaxuan Zhao, Xu Han, Lichi Zhang.</div>
    <p class="paper-summary">A dual-stream vision-language MIL framework for 3D CT intracranial pathology diagnosis.</p>
    <div class="paper-links">
      <a href="https://link.springer.com/chapter/10.1007/978-3-032-38098-2_14" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/Scatteredrain/Brain-Adapter" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/carve.png" aria-label="View full-size CARVE teaser">
    <img src="images/thumbs/carve.webp" alt="CARVE teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">AAAI 2027</div>
    <a class="paper-title" href="/papers/carve/">CARVE: Cross-Slice Anisotropic Reallocation of Visual Evidence for Efficient 3D Medical Volume Understanding</a>
    <div class="paper-authors"><strong>Zhenyu Yi</strong>, Qiang Hu, Zhenhao Li, Jiaxuan Zhao, Yusong Sun, Lichi Zhang.</div>
    <p class="paper-summary">A training-free token allocation framework for efficient 3D medical volume understanding with cross-slice evidence reallocation.</p>
    <div class="paper-links">
      <a href="https://arxiv.org/abs/2608.04515" target="_blank" rel="noopener">arXiv</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/cervithink.jpg" aria-label="View full-size CerviThink teaser">
    <img src="images/thumbs/cervithink.webp" alt="CerviThink teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">MICCAI 2026</div>
    <a class="paper-title" href="https://link.springer.com/chapter/10.1007/978-3-032-38062-3_9">CerviThink: A Reinforced Visual Reasoning Framework for Cervical Cancer Cell Classification</a>
    <div class="paper-authors">Manman Fei, Haotian Jiang, <strong>Zhenyu Yi</strong>, Qian Wang, Lichi Zhang.</div>
    <p class="paper-summary">An RL-based visual reasoning framework for cervical cancer cell classification.</p>
    <div class="paper-links">
      <a href="https://link.springer.com/chapter/10.1007/978-3-032-38062-3_9" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/samix.gif" aria-label="View full-size SAMIX teaser">
    <img src="images/thumbs/samix.webp" alt="SAMIX teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">CVPR 2026</div>
    <a class="paper-title" href="https://openaccess.thecvf.com/content/CVPR2026/html/Hu_SAMIX_Reinforcing_SAM2_with_Semantic_Adapter_and_Reference_Selecting_Policy_CVPR_2026_paper.html" target="_blank" rel="noopener">SAMIX: Reinforcing SAM2 with Semantic Adapter and Reference Selecting Policy for Mix-Supervised Segmentation</a>
    <div class="paper-authors">Qiang Hu, Jiajie Wei, <strong>Zhenyu Yi</strong>, Zhifen Yan, Yingjie Guo, Hongkuan Shi, Ge-Peng Ji, Qiang Li, and Zhiwei Wang.</div>
    <p class="paper-summary">A mix-supervised segmentation framework with semantic adaptation and RL-based reference selection.</p>
    <div class="paper-links">
      <a href="https://github.com/Huster-Hq/SAMIX" target="_blank" rel="noopener">Code</a>
      <a href="https://openaccess.thecvf.com/content/CVPR2026/html/Hu_SAMIX_Reinforcing_SAM2_with_Semantic_Adapter_and_Reference_Selecting_Policy_CVPR_2026_paper.html" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/emrl.png" aria-label="View full-size E-MRL teaser">
    <img src="images/thumbs/emrl.webp" alt="E-MRL teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">MICCAI 2026</div>
    <a class="paper-title" href="https://link.springer.com/chapter/10.1007/978-3-032-38079-1_23">E-MRL: Cross-View Aligned Evidence-Driven Multimodal Reinforcement Learning for Reliable 3D Tumor Analysis</a>
    <div class="paper-authors">Sijing Li, Zhongwei Qiu, Zhuoya Wang, Boxiang Yun, <strong>Zhenyu Yi</strong>, Jianwei Xu, Wenqiao Zhang, Yingda Xia, Ling Zhang.</div>
    <p class="paper-summary">A cross-view evidence-driven multimodal RL framework for reliable 3D tumor analysis.</p>
    <div class="paper-links">
      <a href="https://link.springer.com/chapter/10.1007/978-3-032-38079-1_23" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/monobox.png" aria-label="View full-size MonoBox teaser">
    <img src="images/thumbs/monobox.webp" alt="MonoBox teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">AAAI 2025</div>
    <a class="paper-title" href="https://arxiv.org/pdf/2404.01188v4" target="_blank" rel="noopener">MonoBox: Tightness-free Box-supervised Polyp Segmentation using Monotonicity Constraint</a>
    <div class="paper-authors">Qiang Hu, <strong>Zhenyu Yi</strong>, Ying Zhou, Fan Huang, Mei Liu, Qiang Li, Zhiwei Wang.</div>
    <p class="paper-summary">A box-supervised polyp segmentation method with a tightness-free monotonicity constraint.</p>
    <div class="paper-links">
      <a href="https://github.com/Huster-Hq/MonoBox" target="_blank" rel="noopener">Code</a>
      <a href="https://ojs.aaai.org/index.php/AAAI/article/view/32371" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

<article class="paper-box">
  <a class="paper-box-image" href="images/sali.png" aria-label="View full-size SALI teaser">
    <img src="images/thumbs/sali.webp" alt="SALI teaser" loading="lazy" decoding="async">
  </a>
  <div class="paper-box-text">
    <div class="paper-badge">MICCAI 2024 <span class="paper-badge-accent">Oral (&lt;3%)</span></div>
    <a class="paper-title" href="/papers/sali/">SALI: Short-Term Alignment and Long-Term Interaction Network for Colonoscopy Video Polyp Segmentation</a>
    <div class="paper-authors">Qiang Hu*, <strong>Zhenyu Yi*</strong>, Ying Zhou, Fang Peng, Mei Liu, Qiang Li, Zhiwei Wang.</div>
    <p class="paper-summary">A hybrid temporal interaction network for colonoscopy video polyp segmentation.</p>
    <div class="paper-links">
      <a href="https://github.com/Scatteredrain/SALI" target="_blank" rel="noopener">Code</a>
      <a href="https://link.springer.com/chapter/10.1007/978-3-031-72089-5_50" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

</section>

<!-- Preprints are temporarily hidden.
<span class='anchor' id='preprints'></span>
<h2 class="section-title">📄 Preprints</h2>

<div class="paper-box">
  <div class="paper-box-image">
    <div class="paper-badge">Preprint</div>
    <img src="images/distill-icl.jpg" alt="Distill-ICL teaser" />
  </div>
  <div class="paper-box-text">
    <div class="paper-title">Distill-ICL: Distilling Few-shot Demonstrations into Robust Reasoning Guidance for Multimodal In-Context Learning</div>
    <div class="paper-authors">Qiang Hu, Yuxuan Luo, <strong>Zhenyu Yi</strong>, Ying Chen, Yingjie Guo, Yuanhong Xie, Huimin Chen, Qiang Li, Zhiwei Wang.</div>
    <ul class="paper-note-list">
      <li>A training-free multimodal in-context learning framework that distills demonstrations into shared reasoning chains and local execution guidance.</li>
    </ul>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div class="paper-badge">Preprint</div>
    <img src="images/muad.jpg" alt="MUAD teaser" />
  </div>
  <div class="paper-box-text">
    <div class="paper-title">MUAD: Multimodal Unsupervised Anomaly Detection for Brain Disorder Screening with Structural and Functional MRI</div>
    <div class="paper-authors">Yusong Sun, Dongdong Chen, <strong>Zhenyu Yi</strong>, Zhenhao Li, Rongteng Zhang, Zeling Liu, Jiaxuan Zhao, Yuqi Hu, Xu Han, Xinyu Wang, Qian Wang, Lichi Zhang.</div>
    <ul class="paper-note-list">
      <li>A multimodal normative modeling framework that integrates 3D T1 MRI and fMRI for zero-shot brain disorder anomaly detection.</li>
    </ul>
  </div>
</div>

<div class="paper-box paper-box-ppgl">
  <div class="paper-box-image">
    <div class="paper-badge">arXiv 2026</div>
    <img src="images/ppgl-swarm.png" alt="PPGL-Swarm teaser" />
  </div>
  <div class="paper-box-text">
    <a class="paper-title" href="https://arxiv.org/abs/2603.21700" target="_blank" rel="noopener">PPGL-Swarm: Integrated Multimodal Risk Stratification and Hereditary Syndrome Detection in Pheochromocytoma and Paraganglioma</a>
    <div class="paper-authors">Zelin Liu, Xiangfu Yu, Jie Huang, Ge Wang, Yizhe Yuan, <strong>Zhenyu Yi</strong>, Jing Xie, Haotian Jiang, Lichi Zhang.</div>
    <div class="paper-links">
      <a href="https://arxiv.org/pdf/2603.21700" target="_blank" rel="noopener">Paper</a>
    </div>
    <ul class="paper-note-list">
      <li>An agentic PPGL diagnostic system for multimodal risk stratification, GAPP scoring, and hereditary syndrome detection.</li>
    </ul>
  </div>
</div>
-->

<section id="honors" class="record">
  <h2 class="section-title">Honors &amp; Awards</h2>
  <ul>
    <li><time datetime="2025-06">Jun 2025</time><div>Outstanding Graduate, <em>Huazhong University of Science and Technology</em></div></li>
    <li><time datetime="2025-05">May 2025</time><div>Future Technology Taihu Scholarship</div></li>
    <li><time datetime="2024-10">Oct 2024</time><div>First Class Scholarship, <em>Huazhong University of Science and Technology</em></div></li>
    <li><time datetime="2024-05">May 2024</time><div>Future Technology Taihu Scholarship</div></li>
    <li><time datetime="2023-10">Oct 2023</time><div>First Class Scholarship, <em>Huazhong University of Science and Technology</em></div></li>
    <li><time datetime="2022-10">Oct 2022</time><div>First Class Scholarship, <em>Huazhong University of Science and Technology</em></div></li>
  </ul>
</section>

<section id="education" class="record">
  <h2 class="section-title">Education</h2>
  <ul>
    <li><span>2025 – Present</span><div>M.S. Student, <em>Shanghai Jiao Tong University</em></div></li>
    <li><span>2021 – 2025</span><div>B.S. Student, <em>Huazhong University of Science and Technology</em></div></li>
  </ul>
</section>

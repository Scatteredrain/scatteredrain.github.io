---
title: "Distilling Reasoning Chain and Chain-Local Experiences for Few-Shot Multimodal In-Context Learning"
short_name: Distill-ICL
rank: 1
venue: "ICLR 2027"
venue_note: "Accepted"
authors:
  - name: Qiang Hu
    note: co-first
  - name: Yuxuan Luo
    note: co-first
  - name: Zhenyu Yi
    note: co-first
  - name: Ying Chen
  - name: Yingjie Guo
  - name: Yuanhong Xie
  - name: Huimin Chen
    note: corresponding
  - name: Qiang Li
  - name: Zhiwei Wang
    note: corresponding
author_note: "* Equal contribution · † Corresponding author"
image: "images/distill-icl.jpg"
tldr: "Distill-ICL turns a few examples into a sequence of reasoning steps and shows a vision–language model which visual details to check at each step, without further training."
overview: >-
  A model can follow the right steps and still misread a detail that changes the answer. Distill-ICL uses Monte Carlo tree search to find a sequence of steps that works across the examples. It then compares different attempts at each step. Comparing examples with different answers reveals which features distinguish them. Comparing successful and failed attempts on the same example reveals which features the model tends to misread. At inference time, the model receives both the sequence and these visual cues.
links:
  paper: "https://openreview.net/forum?id=n3DF5lNthB"
bibtex: |
  @inproceedings{hu2027distilling,
    title     = {Distilling Reasoning Chain and Chain-Local Experiences for Few-Shot Multimodal In-Context Learning},
    author    = {Hu, Qiang and Luo, Yuxuan and Yi, Zhenyu and Chen, Ying and Guo, Yingjie and Xie, Yuanhong and Chen, Huimin and Li, Qiang and Wang, Zhiwei},
    booktitle = {International Conference on Learning Representations},
    year      = {2027},
    url       = {https://openreview.net/forum?id=n3DF5lNthB}
  }
---

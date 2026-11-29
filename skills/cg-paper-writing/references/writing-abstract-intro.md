---
# Title, Abstract & Introduction Templates

## Title

The title is the paper's first impression and largely determines whether editors/reviewers read further. Do NOT just state "what you did" (object + operation). Lead with research value.

Core logic: **research question + supported contribution + bounded significance**. Tell the reader what change your work brings.

Bad examples (too flat, no value):
- "Preparation and Performance Study of [Material]"
- "3D Gaussian Splatting with [Component]"

Good pattern:
```
[Strategy]: report [verified result or explicitly pending evaluation], explaining its scope for [application scenario]
```
Example: "[Modification strategy]: achieves substantial improvement in [metric], offering a new avenue for [application]"

Title checklist:
1. Lead with the highlight (core improvement / effect), not generic subjects
2. Avoid vague, generic phrasings; front-load your selling point
3. One sentence should convey: research object + method + result + application value
4. Do NOT pile up nouns — the title is a card, not a keyword list

## Abstract

需要分析或仿学真实论文的论证时，参见[两篇 3DGS 方法论文的摘要与引言对读](3dgs-abstract-intro-close-reading.md)。该例对照观测歧义与计算成本两种方法动机，逐段说明证据如何约束结尾。

### 方法论文如何引出设计

当贡献针对一个明确的技术瓶颈时，中英文摘要都可以沿这条线展开。篇幅、栏目和结构以目标刊会对相应稿件类型的要求为准。

1. **把困难写成可观察的问题。** 指明任务、输入条件，以及在这些条件下哪一步难做、会出现什么后果。一个困难通常就够了。只有当两个困难共同导出同一设计，且后文都有证据回应时，才并列写两个。
2. **交代最接近的做法及其取舍。** 简述它如何缓解上述问题、在哪些条件下有效，再指出为此付出的代价或仍然存在的误差。代价可以是额外视角、人工标注、显存、帧时或几何细节损失。比较对象和代价应有原文或可复核的测量支撑。
3. **从取舍引出新方法。** 找出本文改变的那个决策，说明它作用于哪个量、为何可能缓解前述困难。方法名放在解释这一设计的句子里。尚待验证的机制按设计动机表述。
4. **让结果回答开头的问题。** 报告测试条件、相对谁、哪项指标改变了多少。若核心贡献是质量与成本的权衡，应写出固定了哪项预算、另一项如何变化。有明显代价或只在部分场景获益时，将范围写进结论。实验尚未完成时，保留研究问题与验证计划。

起草英文稿时，可用四个问题检查信息是否衔接：*Under what conditions does the difficulty arise? What does the closest approach achieve, and at what cost? Which design choice changes that trade-off? What did the matched comparison show?* 用本稿的事实独立成句，具体的因果关系和比较条件决定怎样过渡。

**写作练习（虚构场景）**　固定点数采样走廊表面时，面积较小的转角分到的点很少。全局提高密度可以为转角补点，也会增加直墙上的采样开销。我们依据局部曲率重新分配采样点，使点数预算向转角倾斜。在同等点数下，转角处的距离误差中位数从均匀采样的 4 cm 降至 3 cm，两种策略在直墙处均为 2 cm。

这个例子用局部误差验证局部设计。若论文贡献换成测量方法，就从原有指标遗漏的现象引出新测量，并报告它能区分哪些情况。综述则可以从分类或比较中的分歧引出组织维度。

## Introduction

Standard structure (applies to all target venues):

1. **Field background + established paradigm** (1 paragraph)
2. **Prior work classification + shared limitations** (1-2 paragraphs)
3. **This paper's motivation: derive research question from limitations** (1 paragraph)
4. **Method overview: core idea + 2-3 key designs** (1 paragraph)
5. **Experiment summary: key metrics + advantages** (1 paragraph)

English template:
```
Paragraph 1: Problem context and importance
Paragraph 2: Existing approaches and their limitations
Paragraph 3: Our insight and high-level approach
Paragraph 4: Technical summary (what we actually do)
Paragraph 5: Contributions (bulleted, 3-4 items)
```

### Introduction Prohibitions

- No math formulas in introduction (at most one core formula for intuitive illustration)
- No experimental details in introduction (specific numbers go to experiments section)
- Avoid generic optimistic endings ("We believe this work will advance the field")
- Do NOT only list prior literature without carving out a clear research gap; if a reviewer doubts "existing work is already good, what is your significance?", the paper is set for major revision

### Four-Step Funneling Logic ("Why this work must be done")

The introduction must ultimately answer: what specific unresolved question motivates this work? Use this progressive funnel:

1. **Step 1 — Real field problem**: Raise a real domain difficulty to prove the direction itself is research-worthy and set the big background
2. **Step 2 — Prior achievements**: Sort existing works and objectively acknowledge their progress — do NOT dismiss or belabor prior work
3. **Step 3 — Precise gap**: Pinpoint the specific limitation or blank that prior work has not addressed
4. **Step 4 — This paper**: Lead naturally into your work as the necessary response to that gap

Critical: Step 2 must be objective and respectful. Dismissing prior work triggers reviewer defensiveness. The gap in Step 3 must be specific enough that your work in Step 4 is the obvious next step.

### Contribution Statement Template

Good contribution statements are:
1. **Specific**: Point to technical mechanism, not "proposed a new method"
2. **Measurable**: Include expected metric improvement
3. **Differentiated**: Clearly distinguish from prior work
4. **Honest**: No exaggeration

Template:
```
- We propose [specific technique] that [specific mechanism]. Unlike [prior work] which [limitation], our approach [advantage], achieving [specific results].
- We introduce [component] that enables [capability]. This [specific benefit], as demonstrated by [experiment/analysis].
- We conduct extensive experiments on [N] benchmarks, demonstrating [specific results] over [M] state-of-the-art methods.
```

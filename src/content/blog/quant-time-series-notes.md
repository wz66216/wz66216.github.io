---
title: "时间序列建模的几条研究备忘"
title_en: "Research Notes on Time-Series Modeling Discipline"
date: 2026-03-18
category: "量化"
stage: "budding"
description: "从物理实验误差分析的视角，整理时间序列切分、前视偏差排查与非平稳性检验的基本习惯。"
description_en: "Applying experimental physics discipline to time-series splits, look-ahead leakage checks, and non-stationarity."
---

从物理实验转到金融与宏观时间序列建模时，最大的体感差异在于：实验室里可以反复重置初值做对照，而真实市场序列只有一条不可倒带的历史样本。<span class="sidenote-ref">1</span><span class="sidenote"><strong>边注 1 · 声明</strong>：本专栏所有笔记均仅围绕公开统计学习方法、时间序列数据处理与研究规范展开，不涉及任何具体标的或投资建议。</span>

## 切分方式决定可信度上限

在独立同分布（i.i.d.）数据集上随手做随机 K-Fold 交叉验证很自然，但放到带自相关的时间序列上，随机打乱几乎等价于把未来的波动状态泄露给训练集。

在日常做特征消融与基线对照时，我给自己立了三条硬检查：

1. **严格时间前向滚动（Walk-Forward）**：每次标准化均值、方差与分位数都只在当前窗口内的历史样本上拟合；
2. **Embargo 缓冲带**：在训练期与验证期交界处留出与标签预测跨度匹配的时间隔离带，避免重叠标签把边界信息「借」过去；
3. **样本外稳定性优先于峰值指标**：比起单段样本里极高的夏普或 $R^2$，更看重不同波动率机制（Regime）下残差分布是否崩坏。

## 信噪比与正则化的物理类比

高频与中低频噪声序列里的信号往往非常微弱，模型自由度稍高就会开始背诵历史噪声。对损失函数加上 $L_2$ 岭惩罚或提前早停，本质上就像在反问题求解里加入蒂霍诺夫（Tikhonov）正则化，主动抑制高频病态模态的放大。

接下来准备把滚动窗口协方差矩阵收缩（Shrinkage）和随机矩阵理论（Marchenko-Pastur 分布）的联系整理成下一篇笔记。

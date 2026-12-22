---
title: "表面码的几何直觉：稳定子与任意子激发"
title_en: "Geometric Intuition for Surface Codes: Stabilizers and Anyons"
date: 2026-03-04
category: "物理"
stage: "budding"
description: "在二维方格点阵上画清 X/Z 稳定子算符、逻辑算符与错误链之间的拓扑关系。"
description_en: "Drawing X/Z stabilizers, logical operators, and error chains on a 2D square lattice."
---

接触量子纠错（QEC）时，最让人着迷的一刻往往是把抽象的泡利群代数画到二维方格纸上。表面码（Surface Code）几乎天生就属于方格纸：数据量子比特落在每条边上，而校验信息藏在顶点与面心之中。<span class="sidenote-ref">1</span><span class="sidenote"><strong>边注 1 · 对偶网格</strong>：把原始方格与对偶方格叠在一起看，顶点算符 $A_v$ 和面元算符 $B_p$ 恰好互为对偶，这也是表面码对称性的根源。</span>

## 顶点与面元稳定子

对于方格点阵上的每一个顶点 $v$ 与面元 $p$，定义两组彼此对易的局域稳定子算符：

$$A_v = \prod_{e \ni v} X_e, \qquad B_p = \prod_{e \in \partial p} Z_e$$

任意一个顶点 $v$ 与相邻面元 $p$ 总是共享偶数条边（0 条或 2 条），因此 $[A_v, B_p] = 0$ 严格成立。编码子空间正是所有稳定子共同的 $+1$ 本征态空间。

## 错误链与解码直觉

当某条边上发生单个比特翻转 $X_e$ 时，与它相邻的两个面元稳定子 $B_p$ 的测量结果会从 $+1$ 翻转为 $-1$。如果一串相邻边连续出错，中间的校验结果会两两抵消，只在**错误链的两个端点**留下 $-1$ 伴随子（Syndrome）。

- **局域可检**：短错误链只会产生靠近的一对端点，可以用最小权完美匹配（MWPM）把它们重新配对消去；
- **非平庸逻辑操作**：只有当错误链横跨整个边界，形成不可收缩的拓扑路径时，才会改变逻辑比特状态而不触发任何稳定子报警。

把这套图像和统计物理中的二维伊辛模型联系起来后，表面码的纠错阈值就对应着随机键伊辛模型的相变临界点——后续再补一节专门记录这个映射。

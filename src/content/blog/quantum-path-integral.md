---
title: "量子力学中的路径积分"
title_en: "Path Integrals in Quantum Mechanics"
date: 2026-02-10
category: "物理"
stage: "evergreen"
description: "从费曼路径积分的基本思想出发，梳理作用量相位、经典极限与稳相近似的几何直觉。"
description_en: "Tracing Feynman's path integral formulation from action phases to the classical stationary-phase limit."
---

量子力学的路径积分表述（Path Integral Formulation）是理查德·费曼在 1948 年提出的一种极具几何直觉的量子力学表述方式。<span class="sidenote-ref">1</span><span class="sidenote"><strong>边注 1 · 历史脉络</strong>：费曼最初的灵感来自狄拉克 1933 年关于拉格朗日量在量子力学中角色的短文，其中提出了 $e^{iS/\hbar}$ 与传播子之间的联系。</span>与薛定谔方程的波动微分形式和海森堡的矩阵力学形式不同，路径积分关注的不是某一瞬间的算符演化，而是粒子从一个时空点运动到另一个时空点的**所有可能历史**。

## 从所有路径求和到传播子

基本思想非常朴素：粒子并不只沿着经典力学规定的「最小作用量」轨迹行进，而是同时遍历连接起点与终点的所有路径。每一条路径都以等幅但不同相位的复振幅对总概率幅作出贡献。

在路径积分表述中，粒子从时空点 $(x_a, t_a)$ 传播到 $(x_b, t_b)$ 的传播子（Propagator）可以写作对路径空间的泛函积分：

$$K(x_b, t_b; x_a, t_a) = \int \mathcal{D}[x(t)] \, e^{iS[x]/\hbar}$$

这里 $\mathcal{D}[x(t)]$ 表示对所有满足边界条件 $x(t_a)=x_a,\ x(t_b)=x_b$ 的路径做时间切片后的极限积分。每条路径的相位由经典作用量 $S[x]$ 决定：

$$S[x] = \int_{t_a}^{t_b} L(\dot{x}, x, t) \, dt$$

## 稳相近似与经典极限

为什么我们在宏观尺度下只能看到一条确定的经典轨道？关键在于普朗克常数 $\hbar$ 的尺度。<span class="sidenote-ref">2</span><span class="sidenote"><strong>边注 2 · 相消干涉</strong>：当路径发生微小扰动 $\delta x$ 时，若 $\delta S \neq 0$，相邻路径之间的相位差 $\delta S/\hbar$ 会迅速跨越多个 $2\pi$ 周期，彼此叠加后互相抵消。</span>

当系统的特征作用量远大于 $\hbar$ 时，相位因子 $e^{iS/\hbar}$ 随路径变化剧烈振荡。唯有在经典路径附近——即满足一阶变分条件

$$\delta S[x_{\mathrm{cl}}] = 0$$

的极值轨迹周围——相邻路径的相位近乎一致，发生相长干涉并主导积分结果。于是欧拉-拉格朗日方程自然地作为量子干涉的宏观极限浮现出来。

## 通往量子场论的桥梁

路径积分的真正威力在多体物理与量子场论（Quantum Field Theory）中才彻底释放：

- **显式协变性**：以拉格朗日密度 $\mathcal{L}$ 而非哈密顿量出发，天然保留洛伦兹对称性；
- **微扰与费曼图**：把相互作用项展开后，维克定理与传播子直接对应到图形化的费曼图规则；
- **统计力学类比**：通过威克转动 $t \to -i\tau$，量子传播子直接映射为欧几里得空间里的配分函数 $Z = \int \mathcal{D}\phi\, e^{-S_E[\phi]/\hbar}$。

每次在草稿纸上重新推一遍从时间切片到高斯积分的过程，都会再次感受到这套形式把分析力学、复分析与统计物理拧成一股绳的美感。

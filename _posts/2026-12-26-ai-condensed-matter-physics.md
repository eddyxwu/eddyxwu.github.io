---
layout: distill
title: AI Agent Structures for Theoretical and Experimental Condensed Matter Physics, Introduction
description: Overview of the current landscape of AI for condensed matter physics (also a test that everything in my blog works properly). This is taken from an introduction section from a paper on research I did at Princeton.
date: 2026-12-26
related_posts: false
citation: true # adds a citation section above the references
citation_key: aicmp # BibTeX key becomes wu2026aicmp

authors:
  - name: Edward Wu
    url: "https://eddyxwu.github.io/"
    affiliations:
      name: Princeton University

bibliography: 2026-12-26-ai-condensed-matter-physics.bib

# Names must match the section headings below for the links to work.
toc:
  - name: A History of Condensed Matter Physics
  - name: A History of Artificial Intelligence
  - name: Why AI can unlock a new era of progress within condensed matter physics
  - name: Overview of Large Language Models and Agents
  - name: Systems today
---

## A History of Condensed Matter Physics

In 1908, Heike Kamerlingh Onnes became the first scientist to liquefy helium, cooling it to 1.5 kelvin <d-cite key="onnes1909liquefaction"></d-cite>. Three years later, he used liquid helium to cool mercury to 4.2 K, where its electrical resistance dropped to zero <d-cite key="onnes1911disappearance"></d-cite>.

<div style="max-width: 380px; margin: 0 auto;">
  {% include figure.liquid loading="eager" path="assets/img/ai-condensed-matter/onnes-mercury-1911.png" class="img-fluid rounded z-depth-1" sizes="380px" alt="Plot of the electrical resistance of mercury against temperature, dropping sharply to zero near 4.2 kelvin" zoomable=true %}
</div>
<div class="caption">
  Figure 1: Electrical resistance of mercury (Hg) as a function of temperature, measured by Kamerlingh Onnes in 1911. At about 4.2 K, the resistance falls sharply and becomes too small to measure as the mercury enters the superconducting state. Resistance is plotted in ohms and temperature in kelvin <d-cite key="onnes1912sudden"></d-cite>.
</div>

This was the discovery of superconductivity. For his work in "the investigations of matter at low temperatures," he was awarded the 1913 Nobel Prize in Physics <d-cite key="nobel1913onnes"></d-cite>. However, explaining the phenomenon proved to be a much harder task, as in the two decades that followed, several leading physicists including Bloch, Bohr, Heisenberg, and Einstein, attempted a theory of superconductivity to no avail. Progress came slowly through experimentation and continued study.

In 1933, Meissner and Ochsenfeld showed that a superconductor expels magnetic fields (Meissner effect), which established superconductivity as its own thermodynamic phase <d-cite key="meissner1933effekt"></d-cite>. A microscopic theory, however, remained out of reach until after World War II. In 1947, the invention of the Collins cryostat made liquid helium readily available to many more laboratories <d-cite key="collins1947cryostat"></d-cite> to run their own superconductor experiments. Finally in 1957, Bardeen, Cooper, and Schrieffer (BCS), using many-body methods recently discovered for quantum field theory, explained superconductivity as the pairing of electrons into Cooper pairs through lattice vibrations <d-cite key="bardeen1957theory"></d-cite>.

$$
|\Psi_{\mathrm{BCS}}\rangle = \prod_{\mathbf{k}} \left( u_{\mathbf{k}} + v_{\mathbf{k}}\, c^{\dagger}_{\mathbf{k}\uparrow} c^{\dagger}_{-\mathbf{k}\downarrow} \right) |0\rangle \tag{1}
$$

$$
k_B T_c \approx 1.13\, \hbar\omega_D\, e^{-1/N(0)V} \tag{2}
$$

On the materials synthesis side, the critical temperature $$T_c$$ rose very slowly, reaching only 23 K by 1973 <d-cite key="gavaler1973nbge"></d-cite>. The discovery by Bednorz and Müller in 1986 changed this situation, with superconductivity observed at 35 K in La–Ba–Cu–O, a copper oxide ceramic <d-cite key="bednorz1986possible"></d-cite>. This was followed within a year by YBa<sub>2</sub>Cu<sub>3</sub>O<sub>7</sub> (YBCO), with a transition temperature of 93 K <d-cite key="wu1987superconductivity"></d-cite>. At this temperature liquid nitrogen could be used for cooling, since its boiling point is lower than the transition temperature. HgBa<sub>2</sub>Ca<sub>2</sub>Cu<sub>3</sub>O<sub>8+δ</sub> (Hg-1223), a mercury cuprate, was found to superconduct at 133 K in 1993 <d-cite key="schilling1993superconductivity"></d-cite>. But after this burst, progress in pushing the transition temperatures stalled again. New technologies such as angle-resolved photoemission spectroscopy (ARPES) and scanning tunneling microscopy (STM) <d-cite key="damascelli2003arpes"></d-cite> allowed scientists to measure the electronic structure of the cuprates in considerable detail. However, because the electrons in these materials are strongly correlated, the conventional BCS explanation of pairing is inadequate, and how the cuprates superconduct is still a matter of debate. The ambient-pressure record of 133 K stood from 1993. Further increases in transition temperature were achieved using new techniques, notably diamond anvil cells, with which hydrides predicted by computer simulation could be brought to very high pressures and H<sub>3</sub>S was found to superconduct above 200 K at pressures above 150 GPa <d-cite key="drozdov2015conventional"></d-cite>. The ambient-pressure record itself was raised in a report in March 2026, when the use of pressure quenching on Hg-1223 allowed a transition temperature of 151 K to be retained after removal of the pressure <d-cite key="deng2026ambient"></d-cite>.

Superconductors are already used in several important technologies today, even with the restriction of extreme cooling. To produce a strong magnetic field with a wire, a large current must pass through the wire, which in copper would lose energy to resistance. A superconductor has no electrical resistance, so a steady current can be maintained without this loss. This property is used in superconducting magnets, both in magnetic resonance imaging (MRI) machines in hospitals and in accelerators such as the Large Hadron Collider (LHC). The large, stable magnetic fields also have applications in fusion energy, with high-temperature superconducting magnets allowing tokamaks such as SPARC to be designed at a compact size. Another application is the superconducting circuit, from which the qubits in IBM's and Google's quantum computers are made. For many of these uses, liquid helium is still required for cooling, which is a limitation since the helium supply is limited. For this reason, finding a room-temperature superconductor that works at ambient pressure is the holy grail goal for many condensed-matter physicists. The superconducting material itself would no longer need cryogenic cooling, which could slash up to 5% of energy loss due to resistance in electricity transmission and distribution in the US <d-cite key="eia2023losses"></d-cite> and help progress MRI, fusion magnets, and quantum computers to maturity.

Looking back at this history, each major advance followed a new capability. Liquid helium was needed for the first observation of superconductivity, and with the introduction of the Collins cryostat, experiments using liquid helium became possible in many more laboratories. The data collected in low-temperature experiments during the 1950s were in turn needed for the theorists' work. With ARPES and STM it became possible to examine the electronic structure of the cuprates experimentally, and the measurements revealed features of the _d_-wave superconducting gap. For hydrides, the temperatures above 200 K became attainable through the pressures above 150 GPa provided by a diamond anvil cell. Pressure quenching subsequently provided a way of keeping the increased transition temperature of 151 K after the pressure was gone. There is a similar sequence on the theoretical side, since the electron pairing described by BCS theory could only be understood with quantum mechanics and the many-body methods of quantum field theory, rather than the physics available to earlier researchers. The prediction of high-temperature superconductivity in H<sub>3</sub>S was likewise possible with density functional theory (DFT) calculations, and these computer simulations helped guide the experiments in 2015 <d-cite key="drozdov2015conventional"></d-cite>. In each case, a new tool or theory gave scientists access to physics that had previously been out of reach to make progress.

## A History of Artificial Intelligence

We believe that artificial intelligence (AI) is the next capability to unlock a new era of progress within physics. The term artificial intelligence dates to the proposal for the Dartmouth workshop, written in 1955 for a meeting held the following summer. Much of the early work concerned either symbolic AI or connectionist AI. The symbolic approach was to write down human knowledge as rules that a computer could follow. For the connectionist approach, a model would instead be trained with data, as in the perceptron, which used a simple model of a neuron. There were limits to what could be done by both approaches, and after the early promises were not fulfilled, funding and interest fell during the 1970s and late 1980s. These periods are referred to as the AI winters.

However, there was still progress that moved AI forward with a few major ideas coming from physics. In 1982, John Hopfield introduced a neural network with an energy function taken from the description of a magnetic spin system. Geoffrey Hinton and his collaborators later developed the Boltzmann machine from statistical mechanics. Hopfield and Hinton received the 2024 Nobel Prize in Physics for their foundational work on neural networks <d-cite key="nobel2024physics"></d-cite>. A further development was the use of backpropagation to train networks made up of multiple layers, following the influential work published in 1986 <d-cite key="rumelhart1986learning"></d-cite>. During training, the error in a network's output is measured by a loss function, and the weights have to be adjusted to decrease this loss. Backpropagation finds the derivatives of the loss with respect to the weights by working through the layers in reverse order. For one neuron, the weight derivative is given by

$$
\frac{\partial \mathcal{L}}{\partial w_{ij}} = \delta_i\, a_j, \qquad z_i = \sum_j w_{ij}\, a_j + b_i, \tag{3}
$$

where $$a_j$$ is an input to the neuron, $$w_{ij}$$ is the weight on that input, and $$b_i$$ is the bias; $$\delta_i$$ denotes the derivative of the loss $$\mathcal{L}$$ with respect to $$z_i$$. These networks and training methods provided much of the foundation for deep learning. However, neural networks remained limited until 2012, when AlexNet used graphics processing units (GPUs) for training on ImageNet, a large collection of labeled images, and outperformed the other methods in the image-recognition competition by a large margin <d-cite key="krizhevsky2017imagenet"></d-cite>.

Since then, progress has accelerated rapidly. The transformer architecture was introduced by researchers at Google in 2017 <d-cite key="vaswani2017attention"></d-cite>, and in 2020, scaling studies by Kaplan et al. showed that the prediction error of language models followed regular trends as model size, data, and computing power were increased <d-cite key="kaplan2020scaling"></d-cite>. It was therefore possible to estimate the improvement to be expected from increasing the scale of training. GPT-3 was one of the large language models (LLMs) developed at this time <d-cite key="brown2020fewshot"></d-cite>. Then ChatGPT, released in 2022, subsequently brought these models to hundreds of millions of users. Today, models can write and debug code, win a gold medal at the International Mathematical Olympiad, and act as agents to complete multi-step tasks with software tools. World models are another approach, in which a network learns how an environment changes over space and time, including the changes caused by a user's or an agent's actions. Learning this response gives an agent a means of predicting what will happen in the environment.

Several of these developments in AI have already been applied to scientific research. The 50-year problem of predicting a protein's structure from its amino acid sequence saw a major advance with AlphaFold <d-cite key="jumper2021alphafold"></d-cite>, whose developers Demis Hassabis and John Jumper shared half of the 2024 Nobel Prize in Chemistry <d-cite key="nobel2024chemistry"></d-cite>. Google DeepMind's GNoME was used to predict crystal structures in materials science, with roughly 380,000 structures calculated to be stable <d-cite key="merchant2023scaling"></d-cite>. Neural networks are also used as representations of quantum many-body wavefunctions <d-cite key="carleo2017solving"></d-cite>, including wavefunctions for interacting electrons.

## Why AI can unlock a new era of progress within condensed matter physics

We believe AI is well suited to the problems that have limited progress in condensed matter physics. In searching for new materials, the search space is incredibly large and experiments take a long time and are expensive. Scientists turn to computational techniques. However, take the McMillan formula, for example

$$
T_c = \frac{\Theta_D}{1.45} \exp\left[ -\frac{1.04(1+\lambda)}{\lambda - \mu^{*}(1+0.62\lambda)} \right], \tag{4}
$$

which estimates $$T_c$$. To perform this calculation, we need the electron-phonon coupling $$\lambda$$ as well as other terms such as the Debye temperature $$\Theta_D$$ and Coulomb pseudopotential $$\mu^{*}$$ <d-cite key="mcmillan1968transition"></d-cite>. A $$\lambda$$ calculation itself can take hours or days with density functional theory (DFT). Here machine learning can be trained on data to make predictions much quicker with still acceptable accuracy. This allows significantly more compounds to be searched and screened than can be made or simulated.

Generative models take this a step further by proposing new materials. For example, MatterGen is a generative model used to propose materials and structures from specified properties. Before, scientists had to synthesize a material first then characterize it, generative models can start from desired properties and propose structures that lead to them <d-cite key="zeni2025generative"></d-cite>.

In addition, instruments such as ARPES and STM produce large datasets that are hard to parse through efficiently. Machine learning can extract patterns difficult to identify manually in these large datasets <d-cite key="zhang2019machine"></d-cite>. Finally, agents can now run code, analyze results and select the next calculation or experiment <d-cite key="boiko2023autonomous"></d-cite>. Through all these entry points, AI offers both a new tool and approach to theory, which were historically what led to major advances in the history of superconductivity.

## Overview of Large Language Models and Agents

Large language models (LLMs) are neural networks trained to predict the next token, which may be words or parts of words, in a sequence of text. The quantity $$p_\theta(x_t \mid x_{\lt t})$$ represents the probability a token $$x_t$$ will show up given the preceding sequence $$x_{\lt t}$$. $$\theta$$ are the model's parameters. These parameters are found by minimizing cross entropy loss <d-cite key="brown2020fewshot"></d-cite>.

$$
\mathcal{L}(\theta) = -\sum_t \log p_\theta(x_t \mid x_{\lt t}) \tag{5}
$$

To be generative, a token is taken from this probability distribution and added to the preceding sequence. Then the model predicts the next token.

Modern LLMs are built on the transformer architecture. The main component of the transformer is self-attention,

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left( \frac{QK^{\top}}{\sqrt{d_k}} \right) V. \tag{6}
$$

Here $$Q$$, $$K$$, and $$V$$ represent the query, key, and value matrices respectively. These are projections of the token representations. $$d_k$$ is the dimension of the key vector <d-cite key="vaswani2017attention"></d-cite>. Self-attention allows the neural network to find relationships between tokens to build a context-aware understanding of the text. To improve instruction following and reasoning, pretraining can be followed by supervised fine-tuning and reinforcement learning, with rewards obtained from human feedback <d-cite key="ouyang2022training"></d-cite> or checks of code and mathematical answers.

An agent places an LLM inside a loop, with the result of one action used to choose the next. Let $$h_t = (o_1, a_1, \ldots, o_t)$$ denote the observations and actions available at time $$t$$. The next action $$a_t$$ is selected by the LLM, acting as the policy $$\pi_\theta$$.

$$
a_t \sim \pi_\theta(a_t \mid h_t), \tag{7}
$$

Training an LLM to specify a tool and its arguments was demonstrated in Toolformer <d-cite key="schick2023toolformer"></d-cite>. In order to run a Python script, for example, the model produces a structured function call with the function name and its arguments. A harness is needed to parse and execute this call in the environment, as it would for a database query or simulation. Once the tool has returned, its output is converted back to text and included as observation $$o_{t+1}$$ in the context supplied to the LLM. This observation and action loop, as in ReAct <d-cite key="yao2023react"></d-cite>, continues until the task is complete.

However, language models still face real limits in the search for new superconductors. The ceramic cuprates, considered unpromising before their discovery in 1986, led to a large increase in $$T_c$$ <d-cite key="bednorz1986possible"></d-cite>. Such unexpected families account for some of the largest increases in $$T_c$$, whereas a model fitted to known materials tends to interpolate within the families already represented in the data. Separate regressions were used to predict $$T_c$$ for cuprate, iron-based and low-$$T_c$$ compounds in a study of more than 12,000 SuperCon superconductors, because their relevant predictors differed <d-cite key="stanev2018machine"></d-cite>. These data contain no examples of the next unexpected family. Whether AI can guide us to real materials outside its training distribution, and superconductors with higher $$T_c$$, is still an open question.

## Systems today

In practice today, two kinds of AI systems are now being developed for physics. There are software systems, whose agents do their work in silico, and hardware systems, in which the agents have instruments to do experiments. The former include systems for proving theorems, numerical simulation, and hypothesis generation and can put thousands of agents to work in parallel. But the results still require checking by a formal verifier or an experiment. The latter, described as self-driving laboratories, have an AI model's proposals lead to materials synthesis and characterization by robotic instruments, with the measured results returned to the model for the next proposal <d-cite key="szymanski2023autonomous"></d-cite>. An example is shown in Figure 2. Autonomous labs are critical in closing the gap between determining what a proposed material actually does and what properties we think it has.

{% include figure.liquid loading="eager" path="assets/img/ai-condensed-matter/a-lab.jpg" class="img-fluid rounded z-depth-1" sizes="(min-width: 800px) 700px, 95vw" alt="A robotic arm surrounded by trays of sample containers and racks of reagent bottles at A-Lab" zoomable=true %}

<div class="caption">
  Figure 2: A-Lab at Lawrence Berkeley National Laboratory, where AI guides robots in synthesizing new materials. The robotic arm is surrounded by trays of sample containers, with reagent bottles stored on the racks to the right. Photograph: Marilyn Sargent/Berkeley Lab <d-cite key="merchant2023millions"></d-cite>.
</div>

Recent results show what each approach can do. On the software side, OpenAI announced in September 2026 that a multi-agent system of around 10,000 concurrent agents had produced a proof that the three-dimensional incompressible Navier-Stokes equations <d-cite key="openai2026navier"></d-cite>,

$$
\frac{\partial \mathbf{u}}{\partial t} + (\mathbf{u} \cdot \nabla)\mathbf{u} = \nu\, \nabla^2 \mathbf{u} - \nabla p + \mathbf{f}, \qquad \nabla \cdot \mathbf{u} = 0, \tag{8}
$$

can develop a singularity in finite time under a smooth external force $$\mathbf{f}$$. The technical report states that the agents reached the result after around 88 hours, followed by around 17 hours to translate the proof into Lean to check it <d-cite key="openai2026navier"></d-cite>. On the hardware side, Periodic Labs, a well-funded startup, operates high-throughput materials laboratories that run continuously in search for new superconductors and magnets <d-cite key="periodic2026nature"></d-cite>. In September 2026, they published blogs on Neon, a Kimi K2.6 mid- and post-trained model to analyze experimental results. Neon is post-trained to specifically do well at X-ray diffraction (XRD) analysis and identifying crystal phases in a synthesized sample from its XRD pattern, a task that can take expert scientists hours. On an internal benchmark of 134 real experimental samples, Neon succeeded 55.3% of the time, compared to 2.7% for the Kimi K2.6 base model they post-trained <d-cite key="periodic2026nature"></d-cite>.

These systems show how agents can perform meaningful work in both theory and in the lab.

# Universal Human Cognition (UHC) – Theoretical and Mathematical Specification

**Autonomous Neural Network · Version 0.1 · 13 December 2026 · Research draft**

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

> This specification, including its Mermaid diagrams, is licensed under [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/).
>
> Attribution · **Universal Human Cognition Project (UHCP)** · [Full license text](LICENSES/CC-BY-SA-4.0.txt)

**Recommended citation**

> Universal Human Cognition Project (UHCP). (2026). *Universal Human Cognition (UHC) – Theoretical and Mathematical Specification* (Version 0.1). CC BY-SA 4.0.

A child may forget the painful experience of touching a hot stove. Even the direct association between the stove and pain may disappear. How can the child still recognize the danger?

Later, the child learns that the stove provides the heat needed for cooking and feels how much it hurts when the bathwater is too hot. By linking these experiences, the child can recognize the danger again and hold back their hand. Even a child who has never touched a hot stove can draw the same conclusion. This illustrates the hypothesis that **the neural structure itself is the network's memory**.

The model asks how these different outcomes could arise from the same process of **recombination → response → integration → feedback**.

The network consists of a single type of neuron. Signals travel along directed connections. As the network continuously processes information, it also learns from its own responses. Each internal response is fully integrated. Only after integration can the adapter – the network's interface with its environment – read out the response and then pass new signals to selected neurons. The expectation of pain alone could thus change the neural structure even if the child never moves their hand.

The same network can operate in five [modes](#operating-modes). In all five it generates its own responses and can convey them through the adapter. In the four **plastic modes** it learns as it processes information. Neuron formation and neuronal death can each be enabled independently. In **non-plastic mode** it uses the structure it has already acquired to process new impressions and its own responses without changing that structure further. Unless otherwise stated, the rules and diagrams describe fully plastic mode.

**Contents**

- [1 · Intuition and the consciousness thesis](#intuition) · [2 · The mathematical processing step](#transition) · [3 · Neurons and connectivity](#connectivity)
- [4 · Integration and plasticity](#plasticity) · [5 · Growth, loss and regulation](#regulation) · [6 · Selective feedback](#feedback)
- [7 · The adapter, action and developmental environment](#environment)

**Successive activations** · [Experimental contact formation](#temporal-succession) · [Comparison with the reference](Experimental-Framework-v0.1.md#succession-test)

**Status of the claims.** *Specified* denotes a rule of the digital model. A *proposal* is a concrete implementation that may be replaced. *Open* marks an outstanding decision. *Hypotheses* concern potential properties or their philosophical interpretation. No empirical results for this network are reported here.

<a name="intuition"></a>

## 1. The intuitive model

```mermaid
flowchart TD
    E[External information] --> X[Current neural activity]
    I[Internal information] --> X
    X --> K[Recombination]
    N[Neural structure / memory] --> K
    K --> R[Response]
    R --> G[Integration]
    X -.->|Starting activity| G
    G -->|Update| N
    G -->|Feedback of retained response activity| I
    G -->|Possible action| H[Action]
    H --> U[Environment]
    U --> E
```

The network's **current neural activity** $`X`$ can combine impressions from the environment and its own responses in a single state vector. “External” and “internal” refer only to the origin of the information. Neither separate variables nor distinct neuron types are needed.

**The neural structure itself is the network's memory.** During **recombination**, active neurons transmit signals through weighted connections. Each neuron's incoming signals and its own excitability determine its probability of becoming active. The activity pattern sampled from these probabilities is the **response**.

During **integration**, the network learns from this transition and can change its neural structure in the process. Once integration is complete, including all scheduled changes to connectivity and the neuron population, the adapter reads any outputs due and then writes valid input bits. Surviving neurons that the adapter leaves untouched retain their response bits for the next tick.

**Feedback** occurs when the same network uses its updated structure to reprocess this retained activity. It requires no separate processing step, selection mechanism or additional algorithm. Retained activity alone cannot guarantee that its content will recur. That depends on the network's individual structure and stochastic activation dynamics.

The integrated response can trigger an **action** that changes the environment and generates new external information. Internal feedback is possible even without action or new input.

The arrows summarize these relationships. Section 5.3 specifies their exact order in the reference tick.

The stove example shows how this cycle can give rise to an expectation. [Chapter 2](#transition) then describes in mathematical terms what persists from one tick to the next.

The sight of a stove, the idea of heat and a response the network has just produced can all use the same neural pathways. The meaning of information depends on the associations formed over the course of individual development.

**Recombination and response.** When the child sees a pot of boiling water on the stove, the idea of heat may link the child's experiences of cooking and bathing. Current activity interacts with learned connections to produce a new pattern of activity. This neural response may already include the expectation that touching the stove would hurt.

**Integration.** The network learns as it moves from its current pattern of activity to its own response. If the image of the stove and the expectation of pain become active together for the first time in that response, connections may form between the neurons involved. A direct association can thus form without the child touching the stove. The working hypothesis identifies an experience with the trace such a transition leaves in the network. The same sight can leave different traces in two networks with different histories. The network fully integrates its response before it processes that response again or new inputs take effect. If someone takes the pot off the stove in the meantime, the adapter can buffer the new image data until integration is complete. The new impression can displace the current image without undoing what the network has just learned.

**Feedback.** The pot is gone, but the stove may still be hot. If the network returns to the expectation of pain, it processes its own response again using the structure already updated by integration. The child may now think of waiting for the stove to cool. Even a response that received little attention at first may later regain influence through surviving connections.

```mermaid
flowchart TD
    X["Current activity at the sight of the stove"] --> C["The stove heats water for cooking"]
    X --> B["Bathwater hurts when it is too hot"]
    C --> K["Recombine using weights and biases"]
    B --> K
    K --> R["Sample a new internal response"]
    R --> H["Touching the stove might hurt"]
    H --> I["Integrate coactivity at the start and in the response, and the directed transition"]
    I --> U["Check contact formation and complete any scheduled pruning and population changes"]
    U --> A["Read the integrated response if output is due"]
    A --> E["Then write any external bits due"]
    E --> F["Selective feedback"]
    F -->|Reprocess the integrated response| X
    F -.->|Expectation of pain| D["The child may think of letting the stove cool"]
```

### When would one's own response constitute subjective experience?

A person sees a spider and responds with fear. On noticing their fear, they can relate it to another observation, such as the protective pane of glass between them and the spider. This reappraisal may change the next response. The object of processing has shifted from the spider to the person's own reaction to it.

The **philosophical identity thesis** holds that the subjective experience of fear *consists in reprocessing one's own already integrated response*. The theory thus has no need for an inner observer to whom the result must be presented. The feeling of having consciously brought about a decision would itself be such a process, with consequences for later decisions. On this account a single actual feedback event could constitute minimal experience. Scope, duration and nesting might explain different forms of experience. No threshold for consciousness has been specified.

**Subjective experience and learning.** Could the network reassess its fear in light of the protective pane of glass even if its weights, connectivity and excitability remained unchanged? Under the identity thesis, what matters is that the network actually revisits the content of its own response and that this response causally shapes what follows. This could also occur in non-plastic mode. In learning, processing leaves a trace in connectivity, weights or neuronal excitability. A new learning trace would be neither necessary nor sufficient for the subjective experience of this fear.

Experiments can observe activity, causal paths, learning and behavior. Whether there is something it feels like for the system remains an open question from the outside. The thesis connects a question from recurrent approaches, how a signal takes effect again, with questions from higher-order and self-model approaches about how a system represents its own response and its role in it. Perceiving, remembering, thinking, deciding and acting would be different courses of the same process.

<a name="transition"></a>

## 2. The mathematical processing step

What remains in the network when a child anticipates pain or a person feels afraid of a spider? How can a response the network has already integrated influence the next one? To explore these questions mathematically, we begin with a single processing step and the quantities that persist from one step to the next.

### What persists from one step to the next

| Neural state variable | Meaning |
|---|---|
| $`X_t\in\{0,1\}^{N_t}`$ | Current binary neural activity. $`x_i(t)=1`$ means that neuron $`i`$ is active. At $`x_i(t)=0`$ it is inactive. |
| $`W_t`$ | Matrix of weights $`w_{ij}(t)\in[-1,1]`$. Magnitude and sign determine the influence of sender $`j`$ on receiver $`i`$. |
| $`M_t`$ | Binary connectivity matrix. $`m_{ij}(t)=1`$ means that edge $`j\to i`$ exists. Missing edges have $`w_{ij}(t)=0`$. An existing edge may temporarily have zero weight. The diagonal remains zero. |
| $`B_t`$ | An individual bias $`b_i(t)`$ for each neuron, shifting its excitability. |
| $`\bar X_t`$ | A running mean of activity $`\bar x_i(t)`$ per neuron. It enters the next bias adjustment. |
| $`N_t`$ | Number of living neurons. Each matrix has $`N_t`$ rows and columns. Each of the three state vectors has $`N_t`$ entries. |

$`X_t`$ denotes only current activity, whether a bit arose internally or was just written by the adapter. Learned relationships reside in weights and connectivity. They can persist after activity subsides. Index $`t`$ denotes the start of recombination, when the inputs due for this tick are already present in $`X_t`$.

**Response and full state.** The immediate response consists of the newly sampled activity bits. The result of the complete tick comprises $`X_{t+1}, W_{t+1}, M_{t+1}, B_{t+1}, \bar X_{t+1}`$ and $`N_{t+1}`$ together. Thus the same experience can change current activity, weights, excitability and available signal paths. These are the conditions under which the next processing step begins.

### One pass

The superscript $`\mathrm{int}`$ marks the snapshot *before* the next external write. $`X_{t+1}^{\mathrm{int}}`$ contains the response sampled across the $`N_t`$ neurons alive at the time. $`X_{t+1}`$ is the effective activity at the start of the next tick across the $`N_{t+1}`$ neurons then alive. The two symbols refer to different times in the evolution of the same neural activity.

1. **Recombination.** $`Z_t=W_tX_t+B_t`$. Active senders contribute through their weighted connections to the excitation of receivers.
2. **Response.** $`P_{t+1}=\sigma(\beta Z_t)`$ with the sigmoid $`\sigma(v)=1/(1+e^{-v})`$ applied componentwise and slope parameter $`\beta>0`$. Each receiver alive at the time of calculation has $`p_i(t+1)=\sigma(\beta z_i(t))`$ and $`x_i^{\mathrm{int}}(t+1)\sim\mathrm{Bernoulli}(p_i(t+1))`$. This includes neurons assigned a technical channel address.
3. **Integration.** The Hebbian rule registers all coactive pairs in the starting pattern, directed transitions from start to response and all coactive pairs in the newly sampled response. This allows learning between two neurons that have only just become active. Weights, activity averages and biases are updated. The reference implementation checks for possible new contacts on every tick. Pruning and population changes may occur less frequently.
4. **Readout and new input.** After integration, the reference adapter reads the channels due for output. It then writes valid external bits to their assigned positions. Surviving neurons that receive no write retain their response bit for the next calculation.
5. **Reprocessing.** $`Z_{t+1}=W_{t+1}X_{t+1}+B_{t+1}`$. The updated structure processes the remaining internal activity together with new external impulses. Whether the previous content influences processing again depends on learned return paths, competing signals, biases and random draws.

**Quantities used only for computation.** $`Z_t`$ is total excitation and $`P_{t+1}`$ gives the resulting activation probability for each neuron. Learning increments, provisional weights, the active fraction and structural change probabilities are also derived from the current state. Learning rates and curve parameters determine the rules. The adapter manages channel addresses, validity flags, buffers and frames. The next neural step requires neither a copy of the external output nor a separate stored feedback vector. In reference variant B, the effective starting activity and the freshly sampled response for that tick suffice for the Hebbian calculation. As described in Section 4.4, optional variant C also takes into account which pairs of neurons active at the start of the tick were already coactive in the preceding internal response.

<a name="connectivity"></a>

## 3. Individual neurons and connectivity

**One neuron type.** The channel specification determines which neurons receive camera pixels, microphone samples or touch data, for example, and which are read for sound production, motion, digital actions or messages to other networks. Read and write addresses may overlap. An addressed neuron can be activated internally, reactivate a memory, participate in feedback and form excitatory or inhibitory contacts. The same rules of activation, learning and removal apply to all neurons. The technical role is known from the first tick. Functional specialization would have to develop through experience.

Row $`i`$ of $`M`$ contains the inputs to neuron $`i`$. Column $`j`$ contains the outputs of $`j`$. Both counts can change. One neuron can act through several edges of different weights. The reverse direction requires a separate contact. Paths of multiple edges already permit feedback without self-loops.

### A worked example with four neurons

```mermaid
flowchart LR
    A["A"] -->|0.6| B["B"]
    B -->|0.4| A
    B -->|0.5| C["C"]
    C -->|0.3| B
    C -->|0.7| D["D"]
    D -->|0.2| A
```

With A, B, C and D in that order, two matrices represent this graph. The second row shows the two inputs to B. The first column identifies the direct targets of A. The letters denote four neurons of the same type. The adapter could read the response bits of B and C, then write new input bits to A and C. Both assignments coincide at C. Its edge weights still determine how its activity can affect B and D directly and A through intermediate neurons.

```math
M=\begin{pmatrix}
0&1&0&1\\1&0&1&0\\0&1&0&0\\0&0&1&0
\end{pmatrix},\qquad
W=\begin{pmatrix}
0&0.4&0&0.2\\
0.6&0&0.3&0\\
0&0.5&0&0\\
0&0&0.7&0
\end{pmatrix}.
```

If A and C are active, $`X_t=(1,0,1,0)^\top`$. Their outgoing edges together give $`W X_t=(0,0.9,0,0.7)^\top`$. B receives $`0.6+0.3`$ and D receives $`0.7`$. With $`b_B=-0.5`$ and slope parameter $`\beta=5`$, B has $`p_B=1/(1+e^{-2})\approx0.881`$. B can remain inactive on a particular draw. If its response bit is active and retained after integration, B can influence A and C on the *next* step through the updated weights. This is how the static diagram translates into propagation over time. If C → B later becomes inhibitory with $`w_{BC}=-0.3`$, the same active senders and bias give $`z_B=0.6-0.3-0.5=-0.2`$. The activation probability before any external write drops to $`\sigma(-1)\approx0.269`$. While C is inactive, this edge contributes zero regardless of sign.

### From a single input to a response

The contribution of a directed edge from sender $`j`$ to receiver $`i`$ can be written as $`s_{ij}(t)=m_{ij}(t)w_{ij}(t)x_j(t)`$. When a sender is active, all its existing outgoing edges act on the same tick. A weak edge makes a smaller contribution and a negative one an inhibitory contribution. There is no separate random draw to decide whether an edge transmits a signal. $`s_{ij}(t)`$ is simply the calculated term in the sum.

| Zero value | Meaning |
|---|---|
| $`x_i(t)=0`$ | Neuron $`i`$ is currently inactive. As a sender it contributes no excitation through any of its edges. |
| $`w_{ij}(t)=0`$ | The edge currently has no weighted influence. If $`m_{ij}(t)=1`$, learning can still change its weight. |
| $`m_{ij}(t)=0`$ | The edge is absent. Its weight is zero by definition. A new contact must first form. |

Because missing edges already have zero weight, total excitation is given by the sum

```math
z_i(t)=\sum_{j=1}^{N_t}w_{ij}(t)x_j(t)+b_i(t).
```

The intuition of “information AND memory” can be illustrated by a single term. An edge transmits a signal only when its sender is active. The contribution may be positive or negative. Multiple contributions add up or cancel. A binary AND occurs when testing whether two neurons are active together. A fixed activation threshold $`\theta_i`$ can enter the bias as its initial value $`b_i=-\theta_i`$.

**Conditionally independent draws.** In the synchronous reference implementation, all neurons sample their internal response bits independently given the state at the start of the tick. Two receivers with identical input can respond differently on one trial. Over many ticks their activities may still be correlated. Shared inputs, individual biases and directed return paths shape their probabilities. Shared learning experiences, global inhibition events and structural plasticity alter these conditions. The common random draw for global inhibition is a separate plasticity check.

```mermaid
flowchart LR
    S["Active senders"] -->|all existing outgoing weights contribute| Z["Sum contributions at the receiver"]
    B["Individual bias"] --> Z
    Z --> P["Sigmoid gives the activation probability"]
    P -->|Bernoulli draw for this receiver| R["Internal response bit for integration"]
```

The weighted sum follows the classical artificial neuron. Recurrent pathways allow associative pattern completion as in Hopfield networks. Stochastic activation and learning temporal sequences offer further points of comparison with stochastic and spiking networks. The transitions defined here take place in discrete steps.

<a name="plasticity"></a>

## 4. Integration and plasticity

Integration can act at three levels. **Synaptic plasticity** changes the influence of a sender on its target. **Intrinsic plasticity** changes a neuron's excitability. **Structural plasticity** changes the set of possible signal paths. The number of neurons may also change over longer time scales.

The relationships described in Chapters 4 and 5 for global inhibition, edge deletion, neuron formation and neuronal death assume that the corresponding maxima are positive. Where zero is permitted, setting a parameter to zero can selectively disable a mechanism, for example in a control experiment.

<a name="hebbian-rule"></a>

### 4.1 How coactive bits become learnable relationships

The same Hebbian rule can link two simultaneously active neurons whether their coactivity was triggered externally or arose within an internal response. The synchronous reference implementation distinguishes three relationships. Row $`i`$ always denotes the receiver and column $`j`$ the sender. All edge operations require $`i\ne j`$.

| Relationship | Activity observed for each pair | What can be learned |
|---|---|---|
| Simultaneous at the start | $`x_i(t)x_j(t)`$ | Jointly presented stimuli, mixtures of internal and external activity and pairs carried over intact from the last response. |
| Directed in time | $`x_i^{\mathrm{int}}(t+1)x_j(t)`$ | The active sender $`j`$ in the starting pattern and the internally sampled response of receiver $`i`$. |
| Simultaneous in the response | $`x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)`$ | New associations within the network's own response. Each new draw provides a learning opportunity even when the same neurons were already active. |

**Overlapping patterns.** Consider the following initial starting pattern and the internal response sampled next

```math
X_A=(1,0,1,1,0)^\top,\qquad X_B=(1,0,1,0,1)^\top
```

Neurons 1 and 3 are active in both patterns, joined by neuron 4 in A and neuron 5 in B. The outer product on the left shows coactivity in the initial starting pattern A. The one on the right shows coactivity in the freshly sampled response B. The diagonal is masked out.

```math
\begin{pmatrix}
0&0&1&1&0\\0&0&0&0&0\\1&0&0&1&0\\1&0&1&0&0\\0&0&0&0&0
\end{pmatrix},\qquad
\begin{pmatrix}
0&0&1&0&1\\0&0&0&0&0\\1&0&0&0&1\\0&0&0&0&0\\1&0&1&0&0
\end{pmatrix}.
```

Positions $`(1,3)`$ and $`(3,1)`$ register hits in two distinct activity events. An existing edge can therefore receive two simultaneous-activity increments. A missing, eligible contact has a chance to form with a weak weight on this tick. Each direction has exactly one matrix entry. Coactivity is symmetric, whereas permissible contacts and weights may be asymmetric.

In the same example, the directed outer product $`X_{t+1}^{\mathrm{int}}X_t^\top`$ has a one for $`4\to5`$ and a zero for $`5\to4`$. Reversing the sequence exchanges the two values. All three products describe observed activity. Even a chance coincidence may contribute to learning.

#### What repeated counting means

**Carrying over the same snapshot.** Suppose two neurons were active together in the response and both bits persist until the next recombination. Their product counts once when the response is integrated and once at the start of the next tick. For an edge that exists throughout, the two increments total $`2\eta_{\mathrm{sim}}`$ before inhibition and clipping. Counting the same snapshot more than once is mathematically consistent. It gives greater effective learning weight to pairs that survive the write boundary. How much reaches the actual weight also depends on common inhibition and clipping.

**Fresh probabilistic activation.** The next draw may activate the same pair again even if input bits changed in the meantime. This is a new activation event. A further learning increment for the association is intentional.

**Selective feedback of content.** The remembered sound of a word may evoke a different scene in which only part of the original sound pattern recurs. Whether the integrated content has a subsequent effect depends on individually developed connections, weights, biases, current activity and draws. Two counts at the same tick boundary alone do not demonstrate such reprocessing.

**Conditions for recognition.** Comparable observations of the same source must evoke sufficiently overlapping patterns or patterns that can be linked reliably. Stable field assignments and image features at fixed locations may help. Arbitrarily assigned hash codes could destroy all neighborhood relationships despite perfect bit transmission. The network integrates transitions into the same structure. Pattern completion and generalization can be tested without building in a separate recognition function.

#### Strengthening existing contacts and global inhibition

[Section 9.2](Experimental-Framework-v0.1.md#experiments) compares three variants of the Hebbian rule. Variant A counts coactive pairs only at the start of each tick. The reference variant B also counts them in the internal response. Like B, the optional variant C counts all coactive pairs in the response, but at the start of the next tick it counts only newly coactive pairs.

**Comparison variant A.** In variant A, the Hebbian increment for an edge present at the start of the tick is

```math
\Delta^+_{ij}(t)=\eta_{\mathrm{sim}}x_i(t)x_j(t)+\eta_{\mathrm{seq}}x_i^{\mathrm{int}}(t+1)x_j(t),\qquad i\ne j.
```

Without the experimental extension in Section 4.5, a missing contact in variant A is eligible for formation only if both neurons are active at the start of the tick. Directed reinforcement of existing contacts remains unchanged. The candidate set can be extended independently of the choice of Hebbian variant.

**Specified rule for reference variant B.** The simultaneous Hebbian rule includes the unaltered internal response before new input bits are written. This applies both to strengthening existing edges and to selecting eligible new contacts. The **synchronous reference implementation (variant B)** evaluates both snapshots in full. For an edge present at the start of the tick, it sums the following learning increments.

```math
\Delta^+_{ij}(t)=
\eta_{\mathrm{sim}}\Bigl(
x_i(t)x_j(t)+x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)
\Bigr)
+\eta_{\mathrm{seq}}\,x_i^{\mathrm{int}}(t+1)x_j(t),
\qquad i\ne j,\quad m_{ij}(t)=1 .
```

$`\eta_{\mathrm{sim}},\eta_{\mathrm{seq}}\ge 0`$ weight simultaneous and directed relationships, respectively. The same rate $`\eta_{\mathrm{sim}}`$ applies to both snapshots. The start, response and directed sequence can each register a hit for the same existing contact on a single tick. All contributions are determined on the set of $`N_t`$ neurons before any scheduled population change. The specific learning rates remain open.

A **matrix-wide stochastic inhibition term** counteracts local learning. The smaller the active fraction in the effective starting pattern $`X_t`$, the greater both the magnitude of the decrement and its probability of application. **Proposal.** Two power functions allow magnitude and probability to be adjusted independently.

```math
a_t=\frac{1}{N_t}\sum_i x_i(t),\qquad
H_t=h_{\max}(1-a_t)^{k_H},\qquad
p_H(t)=p_{\max}^{H}(1-a_t)^{\ell_H},\qquad
J_t\sim\mathrm{Bernoulli}(p_H(t)).
```

$`J_t`$ is **one shared draw for the entire matrix** per inhibition check. $`k_H,\ell_H>0`$ control the curve shapes. The maximum decrement is $`h_{\max}\ge0`$ and the maximum probability is $`p_{\max}^{H}\in[0,1]`$. Both terms vanish at full activity and reach their maxima at complete silence. No amount is subtracted when no inhibition check is due. All Hebbian increments and the one global decrement enter **the same** update of edges present at the start of the tick. Only the resulting sum is clipped, once.

```math
\widetilde w_{ij}=\mathrm{clip}_{[-1,1]}
\bigl(w_{ij}(t)+\Delta^+_{ij}(t)-J_tH_t\bigr).
```

Without Hebbian strengthening, a decrement of $`0.2`$ can change $`+0.1`$ into a weight of $`-0.1`$. The edge directly inhibits its receiver only when the sender is subsequently active. A later Hebbian increment can raise the weight again.

On a tick when an inhibition check is due, the expected global decrement for a given starting state before clipping and deletion is $`p_H(t)H_t=p_{\max}^{H}h_{\max}(1-a_t)^{k_H+\ell_H}`$. The simultaneous contribution from the starting pattern is then fixed at $`\eta_{\mathrm{sim}}x_i(t)x_j(t)`$. For $`i\ne j`$ the newly sampled response bits in the synchronous reference implementation have joint activation probability $`p_i(t+1)p_j(t+1)`$ by conditional independence. The mean simultaneous Hebbian contribution **from the response** is therefore $`\eta_{\mathrm{sim}}p_i(t+1)p_j(t+1)`$ and the mean directed contribution is $`\eta_{\mathrm{seq}}x_j(t)p_i(t+1)`$. Frequently reactivated contacts are more likely to offset the decrement. An input written subsequently first changes learning opportunities on the next tick.

#### A worked example with three neurons

Rows and columns follow the order A, B, C. There is no population change. Only A is active at the start. In this trial, B and C become active together in the response.

```math
X_t=\begin{pmatrix}1\\0\\0\end{pmatrix},
\qquad
X_{t+1}^{\mathrm{int}}=\begin{pmatrix}0\\1\\1\end{pmatrix}.
```

No pair of distinct neurons is coactive at the start. Since A is the only sender at the start, the first column of the **directed** product is the internal response.

```math
X_{t+1}^{\mathrm{int}}X_t^\top
=\begin{pmatrix}
0&0&0\\
1&0&0\\
1&0&0
\end{pmatrix}.
```

Rows B and C each have a one in column A. If A → B and A → C exist, each edge receives the directed increment $`\eta_{\mathrm{seq}}`$. The product for **simultaneous activity in the response** is

```math
X_{t+1}^{\mathrm{int}}\left(X_{t+1}^{\mathrm{int}}\right)^\top
=\begin{pmatrix}
0&0&0\\
0&1&1\\
0&1&1
\end{pmatrix}
\quad\xrightarrow{\text{omit diagonal}}\quad
\begin{pmatrix}
0&0&0\\
0&0&1\\
0&1&0
\end{pmatrix}.
```

B → C and C → B each register a simultaneous hit. An existing direction receives the increment $`\eta_{\mathrm{sim}}`$. An eligible missing direction is a candidate for a weak new contact on this tick. These increments are contributions before global inhibition and clipping.

Only after integration and any scheduled readout does the adapter set C to zero. The next tick thus begins with

```math
X_{t+1}=\begin{pmatrix}0\\1\\0\end{pmatrix}.
```

At the next start the products for B,C and C,B are $`1\cdot0=0`$ and $`0\cdot1=0`$, respectively. Both directions already had their learning opportunity before the write. The absent start contribution does not undo the previous update. **Without the write**, the next start would still be 011. In the reference implementation B and C would register another simultaneous hit in each direction. If both are subsequently drawn active together again, existing edges also receive the response contribution. Plasticity determines whether a previously formed contact survives that long.

```mermaid
flowchart TD
    A["Start 100, only A active"] --> R["Internal response 011, B and C become active"]
    R --> T["Directed hits from A to B and from A to C"]
    R --> P["Simultaneous hits between B and C in both directions"]
    T -->|contact exists| U["Update all existing contacts once"]
    P -->|contact exists| U
    P -->|contact missing and eligible| N["Register B and C as candidates for contact formation"]
    U --> I["Check for eligible missing contacts on every tick"]
    N --> I
    I -->|set C to 0 after readout| X["Start 010 gives no B-C hit"]
    I -->|without a write| Y["Start 011 counts B and C again in the reference implementation"]
```

### 4.2 Bias and intrinsic homeostasis

**Specified rule.** Individual excitability depends on activity. The synchronous reference implementation computes each neuron's running mean activity and adjusts its bias according to the deviation from its target rate $`\rho_i\in(0,1)`$.

```math
\bar x_i(t+1)=(1-\gamma)\bar x_i(t)+\gamma x_i^{\mathrm{int}}(t+1),\qquad
b_i(t+1)=b_i(t)+\alpha\bigl(\rho_i-\bar x_i(t+1)\bigr).
```

$`0<\gamma\le 1`$ determines the weight of the most recent activity in the mean. $`\alpha>0`$ controls bias adjustment. Excitability increases below the target rate and decreases above it. Bias responds to the neuron's *own smoothed* activity, whereas global inhibition responds to the *instantaneous network-wide* active fraction. Each transition contributes exactly the neuron's internal response bit to its mean. A value of one subsequently written by a sensor does not raise it a second time. Through the next recombination it can influence later response bits and hence their running means. The specific target rates within the open interval, bias bounds and time scales are open.

**Experimental boundary cases.** For finite excitation and slope, the sigmoid probability lies strictly between zero and one. For a running mean initialized in $`[0,1]`$, setting $`\rho_i=0`$ always gives $`b_i(t+1)\le b_i(t)`$, while $`\rho_i=1`$ always gives $`b_i(t+1)\ge b_i(t)`$. Bias can then drift without correction in the opposite direction. Such targets are considered only in separate experiments with specified bias bounds. An interior target rate also offers no guarantee of convergence or stability.

### 4.3 Formation and deletion of connections

**Formation.** Two distinct neurons are candidates for a new contact if they are simultaneously active at the start, in the internal response or in both snapshots. On every tick the synchronous reference implementation identifies candidates separately for each direction using the condition

```math
i\ne j,\quad m_{ij}(t)=0,\quad
\left(x_i(t)x_j(t)=1
\;\lor\;
x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)=1\right).
```

The formation check considers only permitted directions. On success it sets $`m_{ij}`$ to one and assigns the weak initial weight once. Even with hits in both snapshots, at most one contact forms per direction on this tick. The synaptic update applied to edges present *at the start* of the tick. The same hit is therefore never added again to the initial weight of a new contact. Both directions can form if both are permitted. Once the edge exists on the next tick, a pair carried over to the start and a freshly sampled pair can both contribute to strengthening it.

**Specified pruning principle.** The more negative an existing weight, the greater its deletion probability. The proposed curve for a pruning check after the weight update is defined for $`0\le\mu\le1`$ and $`r>0`$ as

```math
p_{ij}^{\text{deletion}}=\mu\left(\frac{1-\widetilde w_{ij}}{2}\right)^r .
```

$`\mu`$ is the maximum deletion probability per check. The exponent $`r`$ determines the shape between the endpoints.

The probability is zero at $`+1`$. At $`0`$ it is $`\mu/2^r`$, and at $`-1`$ it reaches $`\mu`$. Even a functionally powerful inhibitory edge can therefore be at structural risk. Successful deletion sets **both** entries to zero, $`m_{ij}=0`$ and $`w_{ij}=0`$. This signal path becomes available again only if a contact forms later.

*Open protection options.* With $`m`$ simultaneously active neurons, each snapshot considered yields up to $`m(m-1)`$ directed candidates. Spatial or topological reachability, contact limits or sampling may restrict the number of new contacts. A maturation period can give a new edge time to strengthen through further activity before its first pruning check. The exact initial weight and how candidates compete for free slots remain open.

**Timing of formation.** The reference implementation checks candidates from the current tick after any scheduled deletion. The mask at the start of the tick determines which edges are missing. An edge just deleted can therefore reappear only on a later tick. Being considered does not guarantee selection. Unselected candidates are not queued. In an experiment with less frequent formation checks, only the start and response of the tick when a check is due are evaluated. A one-off event between checks can be lost.

<a name="coactivity-filter"></a>

### 4.4 Optional variant C to avoid counting the same coactivity twice

**Experimental status.** Variant C tests the benefit of counting coactivity only once when it has already been integrated as part of the response and passes unchanged into the next starting pattern. No functional benefit has been demonstrated. Adoption in the reference implementation would require experimental evidence of an advantage that persists at comparable effective strengthening and justifies the extra cost.

No pairs have yet been integrated at the initial start. Thereafter the **new start contribution** for each directed position is obtained by comparing two snapshots. $`K^{\mathrm{start}}`$ denotes only the temporary result of this comparison. With unchanged neuron membership and order, the following holds off the diagonal

```math
\begin{aligned}
K^{\mathrm{start}}(0) &= X_0X_0^\top,\\
K^{\mathrm{start}}(t+1) &=
\max\!\left(0,\;
X_{t+1}X_{t+1}^{\top}-
X_{t+1}^{\mathrm{int}}\left(X_{t+1}^{\mathrm{int}}\right)^\top
\right).
\end{aligned}
```

The maximum and difference operate elementwise. The calculation uses the effective bits after all scheduled writes. If two ones persist, the new start contribution for that pair is zero. This also applies when the adapter rewrites the same ones. If a bit changes from zero to one, each newly active pair it forms counts. A disappearing pair generates no negative Hebbian increment. A **fresh internal draw** always contributes the entire response product, even if the bits recur exactly. The directed relationship from the start to this response continues to contribute independently.

For edges present at the start of the tick the learning increment in **variant C** is

```math
\Delta^+_{ij}(t)=
\eta_{\mathrm{sim}}\Bigl(K^{\mathrm{start}}_{ij}(t)
+x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)\Bigr)
+\eta_{\mathrm{seq}}\,x_i^{\mathrm{int}}(t+1)x_j(t),
\qquad i\ne j,\quad m_{ij}(t)=1 .
```

For an eligible new contact, C correspondingly tests $`K^{\mathrm{start}}_{ij}(t)=1`$ or $`x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)=1`$. Uniqueness of the directed contact, the initial weight and the combined weight update with global subtraction follow the reference implementation.

**When the population changes**, the right-hand product in the comparison is mapped to the new population using persistent neuron IDs or equivalent identity tracking. For two survivors it uses their bits sampled before the change. Rows and columns of dead neurons are removed. If the pair includes a newly formed neuron, the comparison entry is zero because the pair had no shared activation in the preceding transition. A new pair with a newly formed active neuron thus counts exactly once even without an external write. Renumbered matrix positions must follow neuron identities.

The bookkeeping for this variant can determine the difference at the write boundary and retain newly added pairs only until the next integration. Alternatively it can briefly compare both activity snapshots. The six persistent neural quantities remain unchanged. The count requires only knowledge of active pairs and their origin at this tick boundary. No additional dense matrix needs to be stored.

<a name="temporal-succession"></a>

### 4.5 Experimental contact formation from temporal succession

**What can already emerge in the reference implementation.** Let the two digits represent the activity of initially unconnected neurons A and B, respectively. Consider the sequence $`10\to11\to01`$. Coactivity in the first internal response $`11`$ can initiate both contacts. Suppose both form with the same initial weight, both survive and the pattern is carried over unchanged. On the second tick simultaneous starting activity counts for both directions. Only A → B also receives the directed increment because B is active in the response and A is inactive. With the same global decrement, the weight difference before clipping is $`\eta_{\mathrm{seq}}`$ in favor of A → B. With a directed learning rate of zero the two weights remain equal in this example. A directed association can thus emerge through overlap and subsequent strengthening. Indirect paths through other neurons can also mediate temporal relationships.

**What the experiment changes.** If A and B are initially unconnected and never coactive in any evaluated snapshot, the sequence $`10\to01`$ alone creates no direct contact in variant B. The experimental option also considers a missing edge when the sender is active at the start and the receiver is active in the immediately following internal response. Let $`F_{ij}(t)`$ indicate a coactivity hit under the selected variant. In variant B it is the logical OR of the two products in Section 4.3. The experimental criterion for a candidate $`j\to i`$ is

```math
i\ne j,\quad m_{ij}(t)=0,\quad
\left(F_{ij}(t)=1\;\lor\;x_j(t)x_i^{\mathrm{int}}(t+1)=1\right).
```

Only A → B becomes an additional candidate in this example. The reverse direction needs its own hit. A bit written externally after integration does not count as an internal response. The option changes only the candidate set and can be switched independently of the choice of A, B or C. Eligibility constraints, capacity limits, selection, timing and weak initialization remain the same. Multiple hits in the same direction count as a single candidate. At most one contact forms, with no Hebbian increment on the tick of formation. Existing edges learn as before. No additional activity history is stored.

**Testable hypothesis.** For reliably successive patterns with little overlap, the extra formation rule could help the network learn to predict the next pattern sooner. Chance sequences could also create more false associations and occupy free contact slots. Temporal succession alone does not establish causation. The [controlled comparison](Experimental-Framework-v0.1.md#succession-test) distinguishes correct edge formation from its potential functional benefit.

<a name="regulation"></a>

## 5. Growth, loss and regulation

<a name="population-dynamics"></a>

### 5.1 How a connectivity mask gives rise to a variable neuron count

**Specified rules.** The initial number of neurons is given and initial connectivity is weak and sparse. High network density favors growth. Few remaining connections make an individual neuron more likely to die.

**Growth.** For the population check in transition $`t\to t+1`$, let $`C_t`$ be the number of edges *after* contact formation and any scheduled edge deletion and *before* the population change. At this point $`N_t`$ neurons are still alive. If all directed contacts between distinct neurons are permitted and $`N_t>1`$, density and the proposed probability of a new neuron forming per check are given by

```math
D_t=\frac{C_t}{N_t(N_t-1)},\qquad
p^{\mathrm{new}}=p_{\max}^{G}\frac{e^{k_GD_t}-1}{e^{k_G}-1},\qquad k_G>0.
```

$`p_{\max}^{G}\in[0,1]`$ is the maximum probability that a new neuron forms during a check. $`k_G`$ determines how steeply the curve rises at high density. The normalized exponential curve increases from zero for an empty mask to $`p_{\max}^{G}`$ for a full mask. $`D_t`$ measures the occupied fraction of possible edge slots. Even at $`D_t=1`$, existing weights can still learn. A new neuron with few initial contacts opens additional slots, potentially reducing density. Variants could use subnetwork density or sustained local overload to trigger growth where new connections are needed.

**Variant with constrained connectivity.** If local reachability or contact limits restrict connectivity, the same growth curve can use $`D_t=C_t/C_t^{\max}`$. Here $`C_t^{\max}`$ denotes the maximum number of *simultaneously permissible* directed edges for the current population under all applicable constraints. With 100 neurons and at most two outputs each, but otherwise free choice, 200 edges are possible. With 180 edges present, 90% of this capacity is occupied, compared with about 1.82% of the 9,900 theoretical contacts. The difference lies in the denominator of density. In both cases the growth probability increases as available space fills.

**Boundary cases.** At $`N_t=1`$ capacity is zero without self-loops. Contact restrictions can also make it zero for a larger population. In both cases the quotient is undefined. One possible implementation skips the density-based check for the formation of a new neuron. Bias and activation sampling still apply to a single living neuron. At $`N_t=0`$ recombination, population averaging and all neural checks cease. Without a specified repopulation rule, the population remains empty. A minimum population or separate initialization for a restart are open operational decisions.

**Death.** The following sums use the mask and weights at the same point as the density calculation. The degree-based rule accounts for incoming edges $`C_i^{\mathrm{in}}=\sum_jm_{ij}`$ and outgoing edges $`C_i^{\mathrm{out}}=\sum_jm_{ji}`$. The reference form is

```math
C_i=C_i^{\mathrm{in}}+C_i^{\mathrm{out}},\qquad
p_i^{\mathrm{death}}=p_{\max}^{L}e^{-k_L C_i},\qquad k_L>0.
```

$`p_{\max}^{L}\in[0,1]`$ is the death probability of an isolated neuron per check. $`k_L`$ controls how quickly risk falls as connectivity increases. Losing an edge reduces the receiver's in-degree and the sender's out-degree. Under the total-degree rule this raises the risk of death at both ends. **In-degree variant.** Setting $`C_i=C_i^{\mathrm{in}}`$ makes the same loss immediately increase only the receiver's risk. Its remaining inputs are in the corresponding row of $`M`$.

**Proposed weight-based variant.** Two strong edges may carry more functional influence than eight very weak ones. One possible rule replaces degree with weighted connectivity $`S_i=\sum_j m_{ij}|w_{ij}|+\sum_j m_{ji}|w_{ji}|`$. This gives $`p_i^{\mathrm{death}}=p_{\max}^{L}e^{-k_L S_i}`$. Two edges of magnitude $`0.95`$ yield $`1.9`$, while eight of magnitude $`0.05`$ yield only $`0.4`$. Negative weights contribute their absolute value to the strength of the **neuron**. Deletion of the **edge** still follows the sign-dependent risk in Section 4.3. An existing edge of weight $`-0.95`$ contributes $`0.95`$ to the sum at each endpoint despite its relatively high risk of deletion. Losing that contribution increases the risk of death at both endpoints in this variant. **Open question.** Experiments must determine whether to use in-degree, total degree or weighted connectivity for neuronal death.

A newly formed neuron receives its own activity, bias and mean values and a row and column in each matrix. When a neuron dies, all its entries and contacts are removed. The balance is $`N_{t+1}=N_t+G_t-L_t`$, where $`G_t`$ counts newly formed neurons and $`L_t`$ counts neurons that have died. Minimum size, initialization of newly formed neurons, a maturation period, activity-based protection and maintenance of technical read and write assignments are **open**.

**Neuron formation and loss.** A single network-wide check allows at most one new neuron to form. Given the state before the population update, this yields $`\mathbb E[G_t]=p^{\mathrm{new}}`$. Each neuron under consideration is checked individually for death, so the expected number of losses is $`\mathbb E[L_t]=\sum_i p_i^{\mathrm{death}}`$. The expected number of neurons lost can therefore exceed the expected number of neurons formed. It remains **open** whether each population check offers one or more opportunities for new neurons to form.

### 5.2 How the regulatory loop closes

```mermaid
flowchart TD
    X["Activity at the start of the tick"] --> H["At low activity, subtract more globally and more often"]
    X --> R["Internally sampled response"]
    X --> K["All coactive pairs at the start and in the internal response"]
    R --> K
    X --> D["Directed hits from start to response"]
    R --> D
    H --> W["Update existing edge weights together and clip once"]
    D --> W
    K -->|Hebbian strengthening| W
    K -->|new contacts possible| M["Connectivity M changes"]
    W -->|delete more negative edges more often| M
    W -->|changed signal contributions on the next tick| R
    M -->|deleted inhibitory edge absent on the next tick| R
    M -->|few remaining contacts| T["Higher risk of death"]
    M -->|higher density| G["Neurogenesis more likely"]
    T --> N["Population N and available contacts change"]
    G --> N
    N -->|new sparsely connected neurons may lower density| M
    N -->|population on the next tick| X
    R --> V["Running mean activity per neuron"]
    V --> B["Bias rises below target and falls above it"]
    B -->|excitability on the next tick| R
```

Deleting an inhibitory edge removes its negative contribution. With the sender active and all else equal, this raises the receiver's activation probability. Losing that same edge also reduces connectivity at both endpoints and can increase their risk of death under the total-degree rule.

Low activity makes weight reductions more likely. While affected edges survive, their declining contributions may further dampen activity. Bias regulation and the deletion of inhibitory connections can counteract this trend. At high activity, global inhibition occurs less often and Hebbian strengthening can become frequent. The rates influence whether the network falls silent, saturates, oscillates, disintegrates or settles into a functional range. **Conceptual closure** here means that causes and feedback effects have been identified. Stability remains unproven. Counting carried-over pairs again can increase the Hebbian side of this balance in the reference implementation. The long-term consequences for weight saturation, biases, edge deletion and population size remain experimental questions.

### 5.3 A consistent time step

**Required sequence.** The internal response comes first, followed by full integration including scheduled structural changes. New external information can enter only after that. The synchronous reference tick also places readout before the write. An address used for both reading and writing therefore outputs the response just integrated.

1. **Recombine.** Begin with $`X_t,W_t,M_t,B_t,\bar X_t,N_t`$. $`X_t`$ contains the latest released input bits and the remaining internal activity. Compute $`Z_t=W_tX_t+B_t`$ for the living population.
2. **Sample the response.** For all $`N_t`$ neurons calculate the probabilities from $`Z_t`$. Given the starting state, draw the bits of $`X_{t+1}^{\mathrm{int}}`$ independently. Incoming data stay in the adapter buffer.
3. **Determine Hebbian contributions.** Register all simultaneous active pairs in each starting pattern. Pair the sender at the start with the receiver in the response for the directed contribution. Also register all coactive pairs in the unaltered response. Omit the diagonal. Combine learning increments for existing edges and identify candidates for missing edges under Section 4.3. Only in the experiment in Section 4.5 can a temporal sequence alone suffice for candidacy.
4. **Update weights, activity means and biases.** When an inhibition check is due, determine $`a_t`$ from $`X_t`$ and apply the common draw. For each existing edge combine all Hebbian increments and the global decrement in one sum and clip exactly once. Update each neuron's activity mean and bias using its internal response bit.
5. **Update contacts and population.** When a deletion check is due, test edges that existed at the start of the tick using their new weights. On every tick form each eligible candidate among contacts missing at the start at most once. New contacts receive only their initial weight and are first subject to pruning on a later tick. When a population check is due, then determine density and connectivity on the same population. Update the population for neuron formation and loss in a single step. Removing a neuron also removes any contacts it has just formed. Align matrices, vectors and channel addresses by living identities.
6. **Read when output is due.** For each surviving assigned neuron the adapter reads the response bit just integrated. If an addressed neuron dies in step 5, the technical failure rule applies. A newly formed neuron's initial value is not a response sampled in the preceding transition.
7. **Apply new input.** Write valid payload bits to the addressed living neurons. Other survivors retain their response bits and other newly formed neurons their initial values. This yields $`X_{t+1}`$ for the next transition. The write triggers no weight update.
8. **Process again.** The following transition begins with $`Z_{t+1}=W_{t+1}X_{t+1}+B_{t+1}`$. All effective bits contribute to recombination, network-wide activity and potential senders for directed learning. All pairs active together at the start are available for the next simultaneous learning contribution.

The reference implementation captures the learning opportunities of every freshly sampled response before the next external write. Specific learning rates, intervals for deletion, population and inhibition checks, readout rates and a possible asynchronous implementation remain open. Other schedules must also fully integrate the internally sampled response before the next external write.

<a name="operating-modes"></a>

### 5.4 Five operating modes of the same network

**Specified rule.** All five modes use the same neural core and the same six state variables. The mode is a technical setting for the entire network. It can change at any tick boundary before the next recombination and remains fixed throughout the tick. It determines only which plastic changes are permitted. In fully plastic mode the procedure in Section 5.3 applies unchanged.

**Processing in all five modes.** All scheduled adapter reads and writes remain available in every mode. Even without new input, the network can generate its own responses and reprocess retained response activity. It can use functioning output channels to initiate movements, produce speech or send other signals. A check mark (✓) indicates an enabled function and a dash (–) a suspended one. An enabled function need not produce an event on every tick.

| Function | Fully plastic | Fixed neuron population | Growth only | Loss only | Non-plastic |
|---|---|---|---|---|---|
| Recombination | ✓ | ✓ | ✓ | ✓ | ✓ |
| Stochastic response generation | ✓ | ✓ | ✓ | ✓ | ✓ |
| Internal feedback | ✓ | ✓ | ✓ | ✓ | ✓ |
| Adapter input | ✓ | ✓ | ✓ | ✓ | ✓ |
| Adapter output | ✓ | ✓ | ✓ | ✓ | ✓ |
| Action initiation | ✓ | ✓ | ✓ | ✓ | ✓ |
| Hebbian learning | ✓ | ✓ | ✓ | ✓ | – |
| Global weight decrement | ✓ | ✓ | ✓ | ✓ | – |
| Update activity averages and biases | ✓ | ✓ | ✓ | ✓ | – |
| Form and remove connections | ✓ | ✓ | ✓ | ✓ | – |
| Neurogenesis | ✓ | – | ✓ | – | – |
| Neuronal death | ✓ | – | – | ✓ | – |

**Four plastic modes.** With plasticity enabled, neurogenesis and neuronal death can be switched on or off independently. “Growth only” and “loss only” refer solely to the neuron population. In all four modes connections can form, strengthen, weaken or disappear. Even with a fixed population, an isolated neuron can reconnect with other neurons through renewed coactivation wherever the contact is permitted.

Step 5 skips each disabled check. With neurogenesis disabled, $`G_t=0`$. With neuronal death disabled, $`L_t=0`$. Where the probabilities are defined, this is equivalent to using $`p_{\max}^{G}=0`$ or $`p_{\max}^{L}=0`$, respectively, for that tick. The configured parameters are retained for reactivation. Disabling plasticity suspends both processes regardless of their individual settings.

**Non-plastic mode.** Of the six neural state variables, only activity $`X`$ can change. On each non-plastic tick,

```math
\begin{aligned}
W_{t+1}&=W_t, & M_{t+1}&=M_t,\\
B_{t+1}&=B_t, & \bar X_{t+1}&=\bar X_t,\\
N_{t+1}&=N_t.
\end{aligned}
```

Recombination and stochastic activation continue as in steps 1 and 2. Existing excitatory and inhibitory edges act with their current weights. The plastic changes in steps 3 through 5 are suspended. Neither Hebbian strengthening nor the global weight decrement applies. Activity averages and biases remain fixed. Contact formation, edge deletion, neurogenesis and neuronal death are suspended.

**Integration and feedback.** In all five modes the complete internal response $`X_{t+1}^{\mathrm{int}}`$ is available before the adapter reads from or writes to the neurons. Integration includes all changes due in the selected mode. In non-plastic mode it is therefore complete once all response bits have been sampled. This leaves no new learning trace. In every mode the adapter follows the order in steps 6 through 8. It reads any outputs due from the assigned surviving neurons before writing valid input bits. Surviving neurons that receive no write retain their response bits. In non-plastic mode, if no write occurs, $`X_{t+1}=X_{t+1}^{\mathrm{int}}`$. The network can reprocess the retained activity and continue to act.

A valid neutral output issues no new command (Section 7.3). If an addressed neuron is lost, the adapter's failure rule applies (Section 7.5). If the population is empty, the network cannot generate a neural response (Section 5.1).

**Switching modes.** All six quantities retain their values at the switch. Skipped learning steps and structural checks are never applied retroactively. On switching to any of the four plastic modes, a representation that is still active can contribute to learning on the first plastic tick. Reference variant B counts all pairs active together at the start. Optional variant C still uses the [comparison in Section 4.4](#coactivity-filter) with the immediately preceding internal response. The switch is not an initial start. A pair carried over unchanged therefore makes no separate starting contribution in C. Both variants count fresh coactivation in the newly sampled response.

<a name="feedback"></a>

## 6. Selective feedback and autonomous operation

<a name="reprocessing"></a>

### 6.1 Reprocessing content

Strong positive edges along a return path increase the probability of revisiting a response when the right senders are active. Repeated passes can strengthen that path as long as Hebbian increments dominate. Negative contributions, individual excitability and concurrent patterns can interrupt the loop. In this sense relevance is an effect of the developed structure in the current situation. Frequently revisited relationships may consequently receive more frequent strengthening. For others, global inhibition may dominate, making structural loss more likely as weights decline. Neural dynamics themselves determine which parts influence processing again. No explicit relevance assessment is required.

**During continuous input.** Even with a continuous data stream, each sampled response enters integration first. At the subsequent write boundary incoming bits can replace parts of the starting activity for the next calculation. An internal train of thought can persist through the remaining positions or be reconstructed from surviving relationships after input stops. The new stimulus may also activate more influential paths. Integration preserves the learning opportunity but cannot guarantee the return of specific content.

The probability of a single internal response bit is mathematically defined. For content, an observable criterion must first specify when the system has returned to *the same subject*. The mere influence of neural activity on the next processing step is insufficient.

**Evaluation criterion.** Define the content, time window and an observable marker before the experiment. A later internal response might, for example, reveal which of two familiar word sounds arose internally earlier. The marker must distinguish the contents on independent examples even when the pattern changes. Carrying a bit over unchanged to the start, resampling the same pattern by chance or increasing activity overall is insufficient evidence.

**Causal comparison.** Continue two runs from the same integrated state with identical external data and paired random numbers. Do not feed the content in question back into the network externally. Briefly interrupt the suspected return path in just one run. An equally strong perturbation away from that path controls for general activity loss. Temporally shuffled assignments and an independent external repetition provide additional controls. A selective increase in the loss of the matching marker in a later sampled response under targeted interruption supports causal reprocessing. Test immediate continuation through retained activity separately from later retrieval through a learned trace. A weight change alone does not show retrieval.

This procedure provides statistical evidence across many runs. It cannot settle the experience of an individual case or the philosophical identity thesis. The evaluation adds no threshold or selection mechanism for conscious content to the neural core.

**Measurement example.** Define a time window for a recognizable subpattern and measure recurrence, duration and change across trials. Temporally shuffled patterns, controlled external repetitions and brief interruption of a return path help distinguish chance, renewed input and internally caused recurrence. Under the simplifying assumption of a constant conditional probability of continuation $`0\le q<1`$, the number of further passes $`K`$ satisfies $`P(K\ge k)=q^k`$ and $`\mathbb E[K]=q/(1-q)`$. The expected value provides a theoretical benchmark for observation without a time limit. A fixed observation window may exclude later passes. In the learning network the probability changes over time.

### 6.2 Immediate and delayed feedback

```mermaid
flowchart TD
    R["The network integrates its own response"] --> A["Pattern is still active"]
    A -->|viable return path| J["Reprocess on the next step"]
    A -->|competing stimulus| C["Other content prevails or combines with the first"]
    R --> S["Pattern subsides, learned relationships remain"]
    S --> T["Another thought or an external cue"]
    T --> P["Part of a path reactivates neurons shaped by sensory experience"]
    P --> L["Integrate the reconstruction in the current context"]
    L --> F["Reprocess an image, sound or sequence"]
    P --> V["Overlapping paths can blend episodes"]
```

A quiet voice may receive little attention at first and still change relationships. If the network later recognizes the speaker in another context, it may partially reconstruct the earlier sequence of sounds. Associations acquired in the meantime now apply. An experience that initially elicited little feedback can therefore become highly relevant later. Recall fails if no sufficient path survives.

### 6.3 Processing without external stimuli

If no new input arrives, the response bits of surviving neurons enter the next recombination unchanged. The core continues computing $`Z_t=W_tX_t+B_t`$ and making the usual draws. Even with $`X_t=0`$, $`p_i=\sigma(\beta b_i)>0`$ for finite bias. A pattern can thus begin spontaneously. Through retained connections it may evoke earlier sensory or action-related patterns. Internally generated transitions are integrated as well. Their trajectories and consequences can reveal whether they give rise to structured trains of thought, random activity or rigid loops.

<a name="environment"></a>

## 7. The adapter, action and developmental environment

### 7.1 Initial conditions and experience

**Specified features** include a basic structure capable of development, a bidirectional adapter for technical reads and writes, recurrent processing, and rules for learning and regulation. Individual personality, acquired knowledge, language and complex desires are expected to develop during operation. Developmental conditions encompass initial structure, the sensory and social environment and internal recombination. Even two networks in similar environments may diverge by revisiting different internal responses, illustrating the importance of internal recombination.

**Example initialization.** One possible network starts with $`N_0=1\,000`$ neurons, a connection density of $`1\,\%`$, weak random weights between $`0.01`$ and $`0.1`$ on existing edges and slightly negative biases. An initial simulation with individually traceable activation paths could also use 100 neurons. The required size is task-dependent and empirically open. Binary stochastic neurons use weighted summation, recurrence and intrinsic plasticity. Their discrete steps do not model detailed biological cell physiology.

The design provides for lifelong local learning. External influences that can be shaped include stimuli, interaction partners and the consequences of actions. A conventional training run with a fixed dataset, a prescribed loss function, backpropagation or direct assignment of desired weights is not part of this developmental approach. A developer's ability to edit weights is useful for controlled comparisons. Such interventions must be distinguished from experience acquired by the network.

An external loop arises when readout triggers an action and its consequences return to the network as experience. A movement may change the next camera image. Internal feedback remains possible with a stationary camera, a motionless body and continuous readout.

The early environment may present recurring patterns of light and sound, then enable actions with observable consequences and eventually introduce a partner. Possible behaviors include curiosity, seeking stability, orienting toward stimuli, resolving contradictions and social preferences. The core requires no reward function, target states or motivational units for these behaviors. Whether relationships between perceptions, actions and consequences suffice for such preferences to develop remains open.

### 7.2 Universal bidirectional adapter

**The adapter standardizes communication with the environment. Internal processing can develop its own representations.** A channel specification connects technically assigned neuron addresses to devices, files, simulated environments and other networks. Input examples include camera images, audio blocks, text, touch, position, movement, temperature and digital events. Encoders may rasterize images, quantize values, transmit characters in a fixed encoding and divide time series into blocks. The adapter maps binary payload fields to the configured living neurons. Both directions use the same frame format. The network can apply its rules without knowing the file format or source. Stable channel assignments may still allow differences between modalities to be learned.

On output, after integration the adapter reads the assigned response bits, populates payload fields, adds a header and trailer and converts the codes into signals, sounds, movements or messages. On input it captures, encodes, validates and buffers data until the write phase. Timing, binary encoding and decoding, and mapping in both directions are thus technical responsibilities.

The adapter changes neither weights nor edges. It does not evaluate meaning or relevance, set goals, select useful actions or supply rewards or training signals. For speech it can convert articulation parameters into sound. The bits read determine the sound sequence. Generating or completing linguistic content and preempting other cognitive functions are outside the interface's role. Neural rules govern learning from internal processing and environmental interaction.

**Independence of the core.** Cameras, microphones, text files, robots and simulations differ in how they capture data and implement outputs. The neural rules use the same binary activity for every modality and are independent of operating system, programming language, data format and processor. Whether acquired behavior survives a device change depends on mapping, temporal resolution and new action consequences.

| External interface | Internal neural processing |
|---|---|
| Standardized binary frame format | Distributed activation patterns free to develop |
| Defined payload fields | Individually learned representations |
| Fixed read and write assignments per channel specification | Changing functional relationships, including those of addressed neurons |
| Agreed input and output widths for each configuration | Dynamic number of neurons and connections |
| Technically decodable signals and commands | The content of an internal activity sequence may be indeterminate to an observer |

Only agreed positions carry technical meaning as payload bits. Other neurons may contribute to remembering a person without representing a particular pixel or character. Even a fixed microphone bit may also become part of an internal return path. Such an internal relationship becomes accessible through the interface as a word or action only when it generates appropriate activity at the positions read for that purpose.

<a name="frames"></a>

### 7.3 Data frames and outputs without action

**Specified rule.** The shared binary format must support a valid state with no external action even when read on every tick. The following frame is **proposed**. Within a version the channel specification determines the fields and technical effects of their values.

```text
[Header with version] [Channel descriptions] [Payload A] [Payload B] […] [End of frame]
```

| Component | Adapter responsibility | Relation to neurons |
|---|---|---|
| Header and channel description | Recognize the version, map channels and fields, check lengths and timing if needed | Support parsing and temporal alignment. |
| Binary payload fields | Encode or read bits in the agreed order | Only designated bits are written to $`X`$ or read from $`X`$. |
| Frame termination and boundaries | Recognize a complete packet and handle incomplete fields according to protocol | Empty, missing or invalid data do not justify zeroing an entire pattern. |

Fixed field lengths permit unambiguous parsing. Variable fields need, for example, length prefixes or unambiguously escaped delimiters. If a valid input frame reports the three payload bits `101`, the adapter sets the three agreed neurons to 1, 0 and 1 during the write phase. Missing input fields cause no write. When transmitting, the adapter generates the framing information itself.

**Movement channel example.** Two bits read on each tick form a complete payload field. The table shows one possible assignment.

| Bits read | Agreed effect |
|---|---|
| `00` | Issue no new movement command. |
| `01` | Trigger one step to the left. |
| `10` | Trigger one step to the right. |
| `11` | Explicitly stop an ongoing movement. |

If the channel supplies `00` three times and then `01`, the adapter has transmitted four valid frames. Only the fourth triggers a step. During the first three ticks changing internal patterns can prepare an action and alter connections. A neutral value lets a previous movement wind down or continue according to the device specification. An explicit stop is itself a command. With multiple channels one may remain neutral while another acts. Missing transmission, device failure and a valid neutral value are technically distinguishable.

**Chance frequency of the neutral code.** Let $`p_1,p_2`$ be the probabilities of the two internal response bits for a fixed starting state. For two neurons with unchanged readout assignments and no population change in this example, conditional independence gives

```math
P(00)=(1-p_1)(1-p_2).
```

All probabilities in this example are conditional on the same state. At $`p_1=p_2=0.5`$, each of the four patterns has probability 25%. Even without learning, the probability of a command is therefore 75%. A step accounts for 50% of all draws and a stop for 25%. A stop ends a movement only if the device is moving. Across changing states one must average the conditional product. Multiplying two time-averaged individual rates may give a different result.

**Readout after a population check.** Let $`V`$ denote the event that both original neurons survive and their own response bits are validly read. Given the starting state and $`P(V)>0`$, the probability for these readouts is

```math
P(00\mid V)=\frac{P(00\cap V)}{P(V)}.
```

Contact formation can make survival depend on the response. The neutral fraction among valid readouts can then differ from that among all draws. If both original bits are always read, the two fractions agree in expectation.

**Numerical example.** Two isolated neurons start at $`00`$ with zero bias, giving each $`p_i=1/2`$. No new neurons form and no addresses are reassigned. Only for response $`11`$ do both permitted contacts form with certainty in variant B. The subsequent total-degree check uses $`p_{\max}^{L}=1/2`$ and $`k_L=\ln 2`$. Assume independent death draws given the mask and guaranteed readout of both survivors. For $`11`$ each neuron has degree two and death probability $`1/8`$. The probability that both survive is $`49/64`$. For each other pattern both have degree zero and survive together with probability $`1/4=16/64`$. Consequently,

```math
P(V)=\frac{49+3\cdot16}{256}=\frac{97}{256},\qquad
P(00\cap V)=\frac{16}{256},\qquad
P(00\mid V)=\frac{16}{97}\approx16.49\,\%.
```

Before selection the neutral probability remains 25%. Failures and reassignments are recorded separately. They must never count as a neutral output of the original pair.

The number of active neurons alone does not determine the action rate. A new command may arise when the system shifts from many internally active neurons and a neutral channel to few active neurons and code `01`. A negative edge with an active sender reduces the probability of a one at its receiver. Whether that suppresses a command or favors a zero required for it depends on the full channel mapping.

| Level | How it could be identified in this example |
|---|---|
| Technical ability to refrain | A validly transmitted `00` leaves the actuator without a new command. |
| Chance absence of action | Under identical sampling conditions `00` occurs with the calculated baseline probability. |
| Structurally favored inaction | Weights and biases favor the neutral code in the current state. This could already follow from the initial structure. |
| Learned context-dependent impulse control | With experience, the same network can withhold or execute an action in response to a similar incentive depending on context. |
| Conscious restraint under the identity thesis | The network actually reprocesses its own already integrated impulse to act. Neutral output alone reveals nothing about this. |

The precise mapping, readout frequency and effect of repeated commands remain **open**. Continuous control variables also require an agreed representation of absent stimulation. Learned connections within the network may favor either a pattern without action or one that triggers action. The adapter implements the channel specification in both cases.

<a name="streams"></a>

### 7.4 Input pulses and continuous operation

The adapter holds incoming data with their timing information until the write phase. At that point valid pairs of neuron address and bit suffice. The validity mask is technical bookkeeping maintained by the adapter.

| After integration and any scheduled readout | Effect on the next starting activity |
|---|---|
| Valid bit 1 | The addressed neuron is active at the start of recombination. All existing outgoing edges contribute according to their weights. |
| Valid bit 0 | The neuron is initially inactive. Its outgoing contributions in this calculation are zero. |
| No new data | A surviving neuron retains its internal response bit. A missing field produces neither a zero nor a repeat of the last sensor value. |

**Example with overlapping channel addresses.** Suppose $`X_{t+1}^{\mathrm{int}}=(1,1,0,1)^\top`$ is sampled with no population change. If neuron 1 was active in $`X_t`$, an existing edge from 1 to 2 registers a directed Hebbian hit and one from 1 to 3 does not. The activity means of 2 and 3 receive a one and zero, respectively. Reading positions 2 and 3, the adapter transmits `10`. Only then does a valid input frame set position 2 to 0 and position 3 to 1. This gives $`X_{t+1}=(1,0,1,1)^\top`$. At the next start the reference implementation counts pairs 1 and 3, 3 and 4, and 1 and 4 in both directions. The write added the first two pairs. The third was already active in the internal response. On the next recombination sender 3 contributes and sender 2 remains inactive. Both again sample their *next internal response* probabilistically. A sustained sensor value requires repeated writes after the corresponding integrations.

```mermaid
flowchart TD
    E["Camera, microphone, touch or partner"] --> Q["Validate and buffer frame until write phase"]
    X["Starting activity including most recently written bits"] --> K["Recombine internal paths and sample a new response"]
    K --> L["Integrate transition and response pairs, complete scheduled structural changes"]
    L --> A["Read phase for fixed output fields"]
    A --> S["Subsequent write phase for fixed input fields"]
    Q -->|valid bits due| S
    S --> X
    A -->|when output is due| F["Decode response bits according to channel specification"]
    F -->|neutral value| H["No new command"]
    F -->|matching pattern| B["Speech, movement or digital signal"]
    B -->|observable consequence| E
    L -.->|growth at fixed field width| N["New internal neurons can connect to addressed and other neurons"]
    N -.->|learned paths on next tick| K
```

A camera image can span several neural steps while the microphone supplies several new blocks. Timestamps and buffers can align observations within a common window. Their resolution influences whether image and sound are learned as simultaneous or successive. The autonomous clock keeps running without new data. During a stream, the network can reactivate other memories, form and change edges and produce outputs. Learning continues during use. Pulse duration, sampling rates, hold times, buffer limits, overload policy, handling of late frames and output times remain open. The channel specification must unambiguously resolve simultaneous writes from multiple sources to one address.

**Continuous operation and real-time performance.** A continuously running discrete clock ensures ongoing processing. Meeting the deadline of an image, audio or actuator channel is a measurable property of the entire chain of capture, buffering, calculation, learning and output. Density, activity, the number of coactive pairs, population changes and hardware can cause large variations in step duration.

### 7.5 Channel addresses with a changing population

**Fixed data width, variable population.** A network might grow from 10,000 to 100,000 neurons while the same input and output fields retain their widths. New neurons need no channel address. Through their edges they can contribute to existing memories, internal sequences and actions. Greater capacity and new abilities are possible developmental outcomes. Another sensor or actuator requires suitable mappings and possibly a new protocol version if the frame changes. The same neural rules apply to both configurations.

**Implementation option.** Channels can address persistent neuron IDs. A table maps living IDs to current rows and columns in $`M`$ and $`W`$ and to positions in $`X`$, $`B`$ and $`\bar X`$. If entries are compacted after a death, assignments follow identity. A new cell receives a new ID. Otherwise removing a row could silently redirect a microphone bit to an entirely different pathway. For a lost endpoint the adapter needs a documented rule such as leaving the field empty with a validity flag or explicitly reassigning it at a tick boundary. Tests must examine how the output format signals channel failure and how reassignment affects acquired behavior. Neurons read and written by the adapter remain subject to normal structural and population dynamics.

### 7.6 Memory requirements and running costs

With $`N`$ neurons, a dense matrix has $`N^2`$ storage slots. For $`10^6`$ neurons the Float32 weight matrix alone would occupy about 4 TB in decimal units. With an average of 100 inputs per neuron there would be $`10^8`$ edges. A sparse representation or dynamic adjacency lists can use $`O(N+C)`$ state storage. In addition to weights, memory is needed for target or source indices, neuron identities and management of structural changes.

For signal transmission alone it suffices to sum the outgoing edges of currently active senders. Even a neuron receiving no signal must retain its bias-dependent chance of spontaneous activation. Maintaining biases and sampling outputs cost $`O(N)`$ per step in a simple synchronous implementation. A global inhibition event can affect $`O(C)`$ edges. In each snapshot, searching among $`m`$ simultaneously active neurons may require checking up to $`m(m-1)`$ directed pairs, or 999,000 for 1,000 active neurons. A faster representation must be checked against the unoptimized dynamics. Continuous operation can offset savings per step.

**Possible implementation.** Python and NumPy can support a small reference core. SciPy provides sparse matrix structures, NetworkX can display connectivity and Matplotlib can plot activity over time. PyTorch is an option for larger parallel calculations. Implementation assessment includes runtime, memory use, edge count and acquired performance on the same task.

**Companion documents**

[Potential Emergent Properties](Potential-Emergent-Properties-v0.1.md) · [Experimental Framework](Experimental-Framework-v0.1.md)

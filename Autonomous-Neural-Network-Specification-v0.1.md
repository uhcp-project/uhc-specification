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

**Contents**

- [1 · Intuition and the consciousness thesis](#intuition) · [2 · The mathematical processing step](#transition) · [3 · Neurons and connectivity](#connectivity)
- [4 · Integration and plasticity](#plasticity) · [5 · Growth, loss and regulation](#regulation) · [6 · Selective feedback](#feedback)
- [7 · The adapter, action and developmental environment](#environment) · [8 · Potential emergent properties](#emergence) · [9 · Open decisions and experiments](#evaluation)

**Successive activations** · [Experimental contact formation](#temporal-succession) · [Comparison with the reference](#succession-test)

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

**Quantities used only for computation.** $`Z_t`$ is total excitation and $`P_{t+1}`$ gives the resulting activation probability for each neuron. Learning increments, provisional weights, the active fraction and structural change probabilities are also derived from the current state. Learning rates and curve parameters determine the rules. The adapter manages channel addresses, validity flags, buffers and frames. The next neural step requires neither a copy of the external output nor a separate stored feedback vector. For the Hebbian calculation of one tick, the effective starting activity and the freshly sampled response suffice.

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

Section 9.2 compares three variants of the Hebbian rule. Variant A counts coactive pairs only at the start of each tick. The reference variant B also counts them in the internal response. Like B, the optional variant C counts all coactive pairs in the response, but at the start of the next tick it counts only newly coactive pairs.

**Specified rule.** The simultaneous Hebbian rule includes the unaltered internal response before new input bits are written. This applies both to strengthening existing edges and to selecting eligible new contacts. The **synchronous reference implementation (variant B)** evaluates both snapshots in full. For an edge present at the start of the tick, it sums the following learning increments.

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

Given the starting state, the expected global decrement before clipping and deletion is $`p_H(t)H_t=p_{\max}^{H}h_{\max}(1-a_t)^{k_H+\ell_H}`$. The simultaneous contribution from the starting pattern is then fixed at $`\eta_{\mathrm{sim}}x_i(t)x_j(t)`$. For $`i\ne j`$ the newly sampled response bits in the synchronous reference implementation have joint activation probability $`p_i(t+1)p_j(t+1)`$ by conditional independence. The mean simultaneous Hebbian contribution **from the response** is therefore $`\eta_{\mathrm{sim}}p_i(t+1)p_j(t+1)`$ and the mean directed contribution is $`\eta_{\mathrm{seq}}x_j(t)p_i(t+1)`$. Frequently reactivated contacts are more likely to offset the decrement. An input written subsequently first changes learning opportunities on the next tick.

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

**When the population changes**, the right-hand product in the comparison is mapped to the new population using persistent neuron IDs or equivalent identity tracking. For two survivors it uses their bits sampled before the change. Rows and columns of dead neurons are removed. If a newborn is involved, the comparison entry is zero because the pair had no shared activation in the preceding transition. A new pair with an active newborn thus counts exactly once even without an external write. Renumbered matrix positions must follow neuron identities.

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

**Testable hypothesis.** For reliably successive patterns with little overlap, the extra formation rule could help the network learn to predict the next pattern sooner. Chance sequences could also create more false associations and occupy free contact slots. Temporal succession alone does not establish causation. The [controlled comparison](#succession-test) distinguishes correct edge formation from its potential functional benefit.

<a name="regulation"></a>

## 5. Growth, loss and regulation

### 5.1 How a connectivity mask gives rise to a variable neuron count

**Specified rules.** The initial number of neurons is given and initial connectivity is weak and sparse. High network density favors growth. Few remaining connections make an individual neuron more likely to die.

**Growth.** For the population check in transition $`t\to t+1`$, let $`C_t`$ be the number of edges *after* contact formation and any scheduled edge deletion and *before* the population change. At this point $`N_t`$ neurons are still alive. If all directed contacts between distinct neurons are permitted and $`N_t>1`$, density and the proposed birth probability per check are given by

```math
D_t=\frac{C_t}{N_t(N_t-1)},\qquad
p^{\mathrm{new}}=p_{\max}^{G}\frac{e^{k_GD_t}-1}{e^{k_G}-1},\qquad k_G>0.
```

$`p_{\max}^{G}\in[0,1]`$ is the maximum birth probability per check. $`k_G`$ determines how steeply the curve rises at high density. The normalized exponential curve increases from zero for an empty mask to $`p_{\max}^{G}`$ for a full mask. $`D_t`$ measures the occupied fraction of possible edge slots. Even at $`D_t=1`$, existing weights can still learn. A new neuron with few initial contacts opens additional slots, potentially reducing density. Variants could use subnetwork density or sustained local overload to trigger growth where new connections are needed.

**Variant with constrained connectivity.** If local reachability or contact limits restrict connectivity, the same growth curve can use $`D_t=C_t/C_t^{\max}`$. Here $`C_t^{\max}`$ denotes the maximum number of *simultaneously permissible* directed edges for the current population under all applicable constraints. With 100 neurons and at most two outputs each, but otherwise free choice, 200 edges are possible. With 180 edges present, 90% of this capacity is occupied, compared with about 1.82% of the 9,900 theoretical contacts. The difference lies in the denominator of density. In both cases the growth probability increases as available space fills.

**Boundary cases.** At $`N_t=1`$ capacity is zero without self-loops. Contact restrictions can also make it zero for a larger population. In both cases the quotient is undefined. One possible implementation skips the density-based birth check. Bias and activation sampling still apply to a single living neuron. At $`N_t=0`$ recombination, population averaging and all neural checks cease. Without a specified repopulation rule, the population remains empty. A minimum population or separate initialization for a restart are open operational decisions.

**Death.** The following sums use the mask and weights at the same point as the density calculation. The degree-based rule accounts for incoming edges $`C_i^{\mathrm{in}}=\sum_jm_{ij}`$ and outgoing edges $`C_i^{\mathrm{out}}=\sum_jm_{ji}`$. The reference form is

```math
C_i=C_i^{\mathrm{in}}+C_i^{\mathrm{out}},\qquad
p_i^{\mathrm{death}}=p_{\max}^{L}e^{-k_L C_i},\qquad k_L>0.
```

$`p_{\max}^{L}\in[0,1]`$ is the death probability of an isolated neuron per check. $`k_L`$ controls how quickly risk falls as connectivity increases. Losing an edge reduces the receiver's in-degree and the sender's out-degree. Under the total-degree rule this raises the risk of death at both ends. **In-degree variant.** Setting $`C_i=C_i^{\mathrm{in}}`$ makes the same loss immediately increase only the receiver's risk. Its remaining inputs are in the corresponding row of $`M`$.

**Proposed weight-based variant.** Two strong edges may carry more functional influence than eight very weak ones. One possible rule replaces degree with weighted connectivity $`S_i=\sum_j m_{ij}|w_{ij}|+\sum_j m_{ji}|w_{ji}|`$. This gives $`p_i^{\mathrm{death}}=p_{\max}^{L}e^{-k_L S_i}`$. Two edges of magnitude $`0.95`$ yield $`1.9`$, while eight of magnitude $`0.05`$ yield only $`0.4`$. Negative weights contribute their absolute value to the strength of the **neuron**. Deletion of the **edge** still follows the sign-dependent risk in Section 4.3. An existing edge of weight $`-0.95`$ contributes $`0.95`$ to the sum at each endpoint despite its own high risk of deletion. Losing that contribution increases the risk of death at both endpoints in this variant. **Open question.** Experiments must determine whether to use in-degree, total degree or weighted connectivity for neuronal death.

A newborn receives its own activity, bias and mean values and a row and column in each matrix. When a neuron dies, all its entries and contacts are removed. The balance is $`N_{t+1}=N_t+G_t-L_t`$, with actual births $`G_t`$ and losses $`L_t`$. Minimum size, initialization of newborns, a maturation period, activity-based protection and maintenance of technical read and write assignments are **open**.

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
5. **Update contacts and population.** When a deletion check is due, test edges that existed at the start of the tick using their new weights. On every tick form each eligible candidate among contacts missing at the start at most once. New contacts receive only their initial weight and are first subject to pruning on a later tick. When a population check is due, then determine density and connectivity on the same population. Apply births and losses together. Removing a neuron also removes any contacts it has just formed. Align matrices, vectors and channel addresses by living identities.
6. **Read when output is due.** For each surviving assigned neuron the adapter reads the response bit just integrated. If an addressed neuron dies in step 5, the technical failure rule applies. A newborn's initial value is not a response sampled in the preceding transition.
7. **Apply new input.** Write valid payload bits to the addressed living neurons. Other survivors retain their response bits and other newborns their initial values. This yields $`X_{t+1}`$ for the next transition. The write triggers no weight update.
8. **Process again.** The following transition begins with $`Z_{t+1}=W_{t+1}X_{t+1}+B_{t+1}`$. All effective bits contribute to recombination, network-wide activity and potential senders for directed learning. All pairs active together at the start are available for the next simultaneous learning contribution.

The reference implementation captures the learning opportunities of every freshly sampled response before the next external write. Specific learning rates, intervals for deletion, population and inhibition checks, readout rates and a possible asynchronous implementation remain open. Other schedules must also fully integrate the internally sampled response before the next external write.

<a name="feedback"></a>

## 6. Selective feedback and autonomous operation

### 6.1 Reprocessing content

Strong positive edges along a return path increase the probability of revisiting a response when the right senders are active. Repeated passes can strengthen that path as long as Hebbian increments dominate. Negative contributions, individual excitability and concurrent patterns can interrupt the loop. In this sense relevance is an effect of the developed structure in the current situation. Frequently revisited relationships may consequently receive more frequent strengthening. For others, global inhibition may dominate, making structural loss more likely as weights decline. Neural dynamics themselves determine which parts influence processing again. No explicit relevance assessment is required.

**During continuous input.** Even with a continuous data stream, each sampled response enters integration first. At the subsequent write boundary incoming bits can replace parts of the starting activity for the next calculation. An internal train of thought can persist through the remaining positions or be reconstructed from surviving relationships after input stops. The new stimulus may also activate more influential paths. Integration preserves the learning opportunity but cannot guarantee the return of specific content.

The probability of a single internal response bit is mathematically defined. For content, an observable criterion must first specify when the system has returned to *the same subject*. The mere influence of activity on the next calculation is insufficient.

**Evaluation criterion.** Define the content, time window and an observable marker before the experiment. A later internal response might, for example, reveal which of two familiar word sounds arose internally earlier. The marker must distinguish the contents on independent examples even when the pattern changes. Carrying a bit over unchanged to the start, resampling the same pattern by chance or increasing activity overall is insufficient evidence.

**Causal comparison.** Continue two runs from the same integrated state with identical external data and paired random numbers. Do not feed the content in question back into the network externally. Briefly interrupt the suspected return path in just one run. An equally strong perturbation away from that path controls for general activity loss. Temporally shuffled assignments and an independent external repetition provide additional controls. A selective increase in the loss of the matching marker in a later sampled response under targeted interruption supports causal reprocessing. Test immediate continuation through retained activity separately from later retrieval through a learned trace. A weight change alone does not show retrieval.

This procedure provides statistical evidence across many runs. It cannot settle the experience of an individual case or the philosophical identity thesis. The evaluation adds no threshold or selection mechanism for conscious content to the neural core.

**Measurement example.** Define a time window for a recognizable subpattern and measure recurrence, duration and change across trials. Temporally shuffled patterns, controlled external repetitions and brief interruption of a return path help distinguish chance, renewed input and internally caused recurrence. Under the simplifying assumption of a constant conditional probability of continuation $`0\le q<1`$, the number of further passes $`K`$ satisfies $`P(K\ge k)=q^k`$ and $`\mathbb E[K]=q/(1-q)`$. This is a benchmark for analysis. In the learning network the probability changes over time.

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

The design provides for lifelong local learning. External influences that can be shaped include stimuli, interaction partners and the consequences of actions. Development requires no conventional training run with a fixed dataset, prescribed loss function, backpropagation or direct assignment of desired weights. A developer's ability to edit weights is useful for controlled comparisons. Such interventions must be distinguished from experience acquired by the network.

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

**Numerical example.** Two isolated neurons start at $`00`$ with zero bias, giving each $`p_i=1/2`$. There are no births or reassignments. Only for response $`11`$ do both permitted contacts form with certainty in variant B. The subsequent total-degree check uses $`p_{\max}^{L}=1/2`$ and $`k_L=\ln 2`$. Assume independent death draws given the mask and guaranteed readout of both survivors. For $`11`$ each neuron has degree two and death probability $`1/8`$. The probability that both survive is $`49/64`$. For each other pattern both have degree zero and survive together with probability $`1/4=16/64`$. Consequently,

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

<a name="emergence"></a>

## 8. Potential emergent properties

Past experiences shape the network's connections and influence how it responds to its environment. Its actions can in turn change what it perceives and learns next. What abilities might emerge from this interplay as the network develops?

The following properties are **empirically unconfirmed hypotheses for this network**. Each concerns the link between a specified rule and a possible capability. A change to a connection is measurable. Evidence that it carries a memory might come from a partial cue making an earlier experience useful in a new context. Subjective experience also involves a philosophical interpretation.

[Perception and memory](#perception) · [Personality and attention](#personality) · [Consciousness and self-reference](#consciousness) · [Volition and action](#volition) · [Knowledge and time](#knowledge) · [Language and culture](#culture) · [Properties of the whole system](#whole-system) · [Information compression](#information-compression) · [Sensory substitution and reorganization](#sensory-substitution)

<a name="perception"></a>

### 8.1 Perception, meaning and memory

Looking at a picture can bring back memories. Past experiences might also influence where we look first.

**Perception.** When one observer first notices the façade and another the dog in the same picture, the image bits initially written are identical. Different return paths, weights and biases then alter where activity spreads. Earlier experiences with buildings or animals might thus shape individual perception. Gaze or action sequences could reveal the difference under comparable readout mappings, image data and current contexts.

**Pattern recognition.** Recognizing a familiar voice means responding similarly to different recordings of the same person. Overlapping bit positions may engage the same edges and, through learning, bind other variable subpatterns to a shared path. With experience, an incomplete signal might suffice for retrieval. Recognition must generalize to new recordings and discriminate another voice. Repeating exactly the same bits tests only reproducibility.

**Multimodal understanding.** A sound can create an expectation of *what will be seen*. Stable channel assignments and overlapping time windows permit Hebbian connections between patterns involved in sound and vision. With staggered input, an active internal trace of the first stimulus may allow the combined response to strengthen additional directed relationships. Cross-modal transfer with one channel withheld is a stronger test than simultaneous activation. Shared background or fixed packet order may explain apparent transfer.

**Association.** A new association can arise even without external pairing. When two memory fragments first become active together in an internal response, contacts between them may form before the next stimulus. Recurring temporal sequences strengthen directed pathways. If the link is effective, a partial cue can later raise the probability of an appropriate successor pattern. How reliably such an association describes the world also depends on the counterexamples the network encounters.

**Meaning.** What “apple” means to a network could arise from relationships with shape, color, taste, grasping and social use of the word. A word would have functional meaning if it prompted appropriate expectations and actions in a different context. New experiences or a change in current context can shift which relationships dominate. This example illustrates distributed representations in which a concept may involve many neurons.

**Memory.** Retained connectivity and weights provide a basis for earlier events to have later effects. Groups repeatedly active together or in succession can develop more robust paths given sufficient strengthening. A partial cue may then trigger a learned sequence even after a long pause. Bias also preserves a trace of past activity rates. The reliability of recall for specific content must be assessed after intervening experiences.

**Experience.** An experience is the lasting change produced by a particular transition the network undergoes. If a voice and face first elicit an internal response and the father then replies, each transition may shape different relationships. Two networks integrate the same stimulus into different histories. Applying the learning rule guarantees neither a durably retrievable trace nor a correct interpretation of the event.

**Learning.** After development a comparable occasion has a different functional effect. Coactivity can form a contact, temporal succession can strengthen one direction and integration of the network's own response can change the next processing step. Evidence would be a reproducible change in prediction, retrieval or behavior beyond a single episode. In this functional sense the network could learn from its own thoughts. Subsequent recall would have to show that the internal transition left a useful new relationship. Unsuitable associations can be learned this way too.

**Associative recall.** A partial cue can activate other components of an earlier response, such as someone's appearance on hearing their voice. Sufficiently strong surviving paths make pattern completion more likely as joint experience accumulates. The network reconstructs in the present context. Withheld features can reveal how well the reconstruction matches the earlier episode.

**Spontaneous recall.** An internally generated partial activation can engage the same relationships as an external cue. Without new writes, the network might thus return to an earlier scene and reassess its significance today. Evidence requires the network's developmental history and a comparison with chance pattern similarity.

**Consolidation.** Repeated retrieval can supply new Hebbian increments to the path actually traversed, making it easier to reach later. An internally developed representation may thus consolidate when its subpatterns recur together in fresh responses. Strengthening must hold up over time against inhibition and pruning. Comparing similar experiences with and without retrieval would show whether the memory persists longer.

**Modification of memories.** Recall integrates the current reconstruction. After a later experience an initially insignificant noise could thus become part of the remembered scene. Changes in weights could account for a shift between the original and regenerated patterns. Whether the result enriches or distorts the memory depends on the original event.

**Reappraisal.** An old scene can suggest a different action after further experience. When the original response, new contextual features and later consequences act together, alternative relationships can develop for the same cue. This links recall to self-correction. A behavioral change caused solely by losing the old trace would be insufficient evidence for this interpretation.

**Forgetting.** A once accessible relationship may lose its effect gradually or after a structural intervention. If global decrements outweigh renewed strengthening, weights can become negative and edges may be deleted. Competing paths or a different context can also prevent retrieval. Inspecting $`M`$ and remaining indirect paths can distinguish actual structural loss from temporary inaccessibility.

**Retaining knowledge despite forgetting.** Losing an edge, losing the ability to reconstruct an episode and losing an entire relationship are three distinct events. A particular encounter with a hot stove may have been forgotten or may never have occurred. Knowledge of the danger can still arise from cooking, hot water and other painful experiences. If the direct path stove → pain disappears, stove → heat → pain may remain effective. In a linear thought experiment, $`0.8\cdot0.9=0.72`$ gives the two-step contribution in $`W^2`$. Activation probabilities in the stochastic learning network also depend on bias, the sigmoid, random draws and intervening changes.

**Sensory memories.** A group previously addressed by the microphone can later become active through internal edges. Seeing a person may then produce a sound-like representation without any audio bit being written. Learned return paths must survive, and the sound must not simply be repeated input. Similarity to the original sound is measurable. Subjective hearing follows only within the hypothesis about experience.

**Mental images.** A sound or a thought might complete parts of a pattern shaped by earlier visual input. Repeated views of a scene can reinforce a common structure that incorporates new details from context. In the absence of camera data an experiment can test which withheld visual features are recoverable from freely evolving states. Individual image bits alone cannot establish coherent imagery.

**Reconstruction of past situations.** A cue about the father might reconnect person, room, voice and likely reply over several steps. Simultaneous relationships bring features together and directed relationships support the sequence. This links episodic recall with temporal orientation. Similar encounters may overlap, producing a temporally plausible scene that was never experienced exactly that way.

**Interference and blending of experiences.** When two people often appear in the same room, parts of their contexts may modify the same edges. A voice may later reactivate features of both people. Such neural interference can displace a correct partial response while also enabling generalization. Separate tests of shared and distinctive features reveal which effect dominates.

**False memories.** Repeated integration and feedback may stabilize a blend so thoroughly that a feature never present is reliably recalled. A suitable context might make this retrieval feel familiar. Comparison with the recorded original situation separates systematic false reconstruction from random noise. Later experiences that distinguish the features can alter the trace.

**False associations.** If two previously unrelated memory fragments coincide by chance in an internal response, the learning rule may initiate a consequential link even when the environment contains no such relationship. Repeated internal confirmation might strengthen it despite poor predictions. Other experiences, competing paths, inhibition and deletion can reduce its influence again. The learning rule provides no automatic means of identifying a false pattern.

<a name="personality"></a>

### 8.2 Personality and the selection of thoughts

Both viewers in [Section 8.1](#perception) might later remember the dog and the façade. Why might one keep thinking about the dog while the other dwells on the architecture?

**Personality.** Environment, social interaction and internal recombination shape $`M`$, $`W`$ and $`B`$. A network inclined to explore may in turn seek different situations and gather different experiences. Through such loops, stable individual preferences could arise from initially identical basic structures. Meaningful differences would persist across repetitions and novel situations beyond short-term random fluctuations.

**Individuality.** Even in comparable environments two networks can develop along different trajectories. Early random draws and small differences in social feedback are integrated and influence which stimuli each later seeks out. Lasting differences under identical test conditions would suggest such developmental paths. Comparing multiple networks per environment is necessary to estimate how much exceeds random variation.

**Individual thought structures.** Two networks with the same channel specification might solve a task through different learned intermediate patterns. The father's face could first reactivate his voice in one network and a shared activity in the other. Retained weights, new contacts and repeated integration might sustain those differences after the stimulus ends. What matters is a stable behavioral effect across episodes with controlled histories. Renumbering functionally equivalent neurons would provide no such evidence.

**Relevance.** A result is relevant to the network insofar as its learned relationships affect subsequent processing. In an image of a building, a dog and a landscape, a viewer long interested in architecture might first notice the façade. For another the dog may dominate. The differences lie in the relationships that can be activated. A pixel carries no inherent personal importance.

**Selective attention.** While the network sees the father's face, other voices and a trace of its own sound sequence may be active too. The weighted contributions of these signals and the bias determine how likely each receiver is to activate. A path acquired over many steps may evoke more matching successor patterns and inhibit competitors through negative edges. Selection would be evident if one partial cue affected behavior and later recall more than an equally intense alternative. This requires no separate mechanism assigning importance.

**Concentration.** When several interconnected groups sustain the same subject over time, processing can continue between new stimuli. Repeated integration may strengthen the supporting paths while bias adjustment and global inhibition limit their dominance. A suitable criterion is continued task performance during a controlled disturbance. A frozen persistent state would be insufficient.

**Sustained engagement of attention.** A personally familiar sound may evoke related memory traces that lead back to the initial pattern. These return paths formed through experience could extend the time spent on a subject. Measure duration *after* the external pulse ends. Prolonged forced input could otherwise mimic sustained engagement.

**Distraction.** An unexpected stimulus eliciting stronger or more broadly supported activity at receivers may shift processing to a different subject. The original train of thought loses time or breaks off. The shift should extend beyond the bits written directly, for example to a changed action or answer. With a different history the same stimulus might have no effect.

**Switching between internal and external attention.** While an image arrives, an internal sequence can continue elsewhere in the network. A learned stimulus path that gains influence may take over the function of the internal loop. As its influence declines after the pulse, surviving return paths may restart the internal sequence. Flexible switching depends on weights, biases and how many positions are externally set at the start of recombination.

**Suppression of competing patterns.** An active source with a negative weight lowers the receiver's activation probability during the internal response step. A thought or sensory pathway could thereby hinder continuation of another. Such inhibitory edges may arise through the global rule and disappear again owing to their higher deletion risk. Selectively interrupting the edge can distinguish its effect from lack of excitation.

**Displacement from focus.** A result can remain integrated even while contributing little to the next response. A competing pattern, local inhibition or a shifted bias can temporarily make feedback unlikely. Later reactivation by a partial cue would suggest surviving traces. No edge deletion is required for this loss of focus.

**Absorption in internal thought.** A complete return path can run largely through positions free of external writes while other positions carry new image or audio bits. Earlier Hebbian strengthening may restore coherence across a brief interruption. An external stimulus might then be processed only briefly yet still be learned. A controlled stimulus change should demonstrate semantic continuity in the internal sequence beyond mere repetition.

**Autonomous thought.** A freely evolving activation pattern can evoke another through earlier relationships without a new input pulse. With experience such sequences might recombine learned relationships without prompting. A new, verifiable solution available after a period of internal activity would be informative.

**Thinking without acting.** The father's face might evoke the sound “Papa,” the memory of a reply and a further expectation. Each transition can be learned and reprocessed. Meanwhile the speech and movement channels may carry valid neutral values at every readout. This makes it technically possible to separate a train of thought from its expression. Its influence on a later answer can reveal whether such a sequence develops. Targeted interruption of the suspected return path during inaction should reduce that influence under otherwise identical conditions.

**Nonverbal, modality-independent thought.** A network might find a detour around an obstacle without producing words, an image field or a movement command. Different experiences of blocked paths can repeatedly link internal groups to the same relationship between starting point, obstacle and goal. In a test, signal the obstacle visually on one occasion and by touch on another. Use of the same learned detour in both cases, with disruption of both solutions when the same internal path is interrupted, would support a shared representation separable from input modality. Continuously neutral output values allow the internal phase to be studied separately.

**A train of thought.** Several internally triggered states may form an intelligible transition, for example from a person to their voice to the expectation of a reply. Directed edges support the sequence and simultaneous relationships support each subject. One can test whether interrupting a particular intermediate step affects what follows.

**Deliberation.** Alternative paths can bring the network back to a previously integrated question. Experiences reactivated in between may change the answer or reveal a contradiction. Problem solving and self-correction might thus occur without a new external cue. A suitable comparison interrupts the internal return paths while holding prior experience constant.

**Spontaneous thoughts.** With finite bias even neurons receiving no active input have a positive activation probability. Such a draw might engage surviving edges and make a familiar relationship accessible without an external trigger. Its connection to prior experience distinguishes such a thought functionally from unstructured noise.

**Imagination.** Subpatterns from different experiences may become active together even though that combination was never supplied externally. Immediate integration of their coactivity can initiate later joint retrieval. Learned return paths might sustain the combination as a coherent scene. This links imagery to creativity and planning. Novelty alone does not establish usefulness for a task.

**Daydreaming.** When external stimuli have little influence, a sequence of imagined scenes may persist across several trains of thought. Relationships frequently activated in that individual could guide the course until a stronger stimulus shifts attention. Recurring scene structure and links to previous experience are testable. What a reported experience feels like remains a matter of interpretation.

**Dreaming.** During extended sensory quiet, reactivated memory fragments might recombine into unusual scenes. This suggests an analogy to internal scene construction in dreams. The basic rules specify neither a sleep state nor sleep-dependent learning phases. Similar patterns during quiet periods would support the analogy without establishing biological sleep.

**Rumination.** If a thought is particularly likely to return after a few intermediate steps, renewed coactivation of its subpatterns may reinforce the loop with each response. Sustained processing could then yield little new information. This possible counterpart to productive reflection illustrates why persistence alone cannot measure the quality of a train of thought.

<a name="consciousness"></a>

### 8.3 Conscious and unconscious processing

The memory of the dog might stir up fear, which in turn could shape what the viewer thinks about next. When does the viewer also become aware of the fear itself? This distinction lies at the heart of the identity thesis in Chapter 1.

**Consciousness and subjective experience.** Under the identity thesis, a minimal conscious episode consists in the network actually reprocessing the content of its own already integrated response through a causal path. In this way the nature of its own response becomes functionally accessible to the system. Feedback probability describes a frequency under comparable conditions. High probability alone does not constitute an episode. According to the thesis, an episode begins when the network actually takes up its own response again. A complex response sustained through extended feedback might constitute a more differentiated experience. Loop duration and structure could be measured. Its subjective quality remains open to an outside observer.

**Unconscious processing and the subconscious.** For an individual episode the theory asks whether the integrated response is actually reprocessed. Even if it is not, a Hebbian trace and a bias change may influence a later choice. Low feedback probability increases the fraction of responses that are never revisited within the observation window. A rare feedback event that actually occurs still meets the theoretical definition of a minimally conscious episode. If a later experience connects the trace to stronger pathways, the earlier result may become an object of reprocessing for the first time. Experiments can test this functional change while subjective experience remains open.

**Intuition.** Repeated situations can weight relationships so that a partial cue favors an appropriate choice before intermediate steps enter focus. The influence comes from prior experience and may transfer to related situations. Success on unfamiliar cases would suggest a usable implicit regularity. The same dynamics may also produce persistent error.

**A flash of insight.** Several initially weak partial activations may jointly increase the likelihood of revisiting a rarely accessed solution pattern. Once it acts recurrently, a previously inaccessible answer may suddenly determine behavior. Its abrupt availability links the phenomenon to intuition and attention. Accuracy must be assessed independently of how suddenly the answer appeared.

**Self-perception.** The adapter can read out the network's own action pattern. If the network later perceives the resulting change, it can integrate both transitions. An internal sound production pattern might regularly precede hearing its own sound. Repeated experiences could thus link particular changes to its own activity. One can then test whether the network responds differently to discrepancies between its action and the expected effect than to events caused elsewhere.

**Distinguishing self-generated and external causes.** A self-generated sound and a recording can set identical acoustic bits. The self-generated sound, however, follows a specific action pattern read from the network. The directed Hebbian term can capture this difference in temporal context. Delaying the network's own sound or playing it without an action in comparable situations should affect a learned expectation differently. No neural “from me” tag is predefined.

**Self-reflection.** A previously integrated response can be recombined with its consequences and information acquired later. Fear of a spider may be reassessed once the protective pane of glass becomes salient. With experience such reappraisals might influence future decisions. An experiment would need to separate the effect of the earlier response from that of simply seeing the glass.

**Sense of self.** Recurring links between one's actions, their consequences and one's responses might form a perspective centered on the acting system. The identity thesis locates possible experience of one's own state in reprocessing such episodes. Functional self-discrimination is measurable. Whether it feels like an “I” to the system remains open.

**Identity.** When different episodes refer to the same past actions and social relationships, an individual perspective continuous over time might develop. Reconstructive recall would allow change while preserving continuity. A test could examine whether a network correctly attributes its earlier action sequences across context changes. Recognizing a constant bodily or channel feature alone would be insufficient.

**Experienced agency.** A choice may reactivate when its expected consequence becomes visible. Integration into a personal history might support the attribution “I caused this.” Functional attribution can be tested by swapping or decoupling consequences. The experience of agency remains a philosophical interpretation of that process.

**Emotional appraisal.** Someone who associates dogs with pleasant encounters may approach one. After a threatening encounter the same sight may prompt withdrawal. In the model an outwardly identical stimulus can evoke different action patterns depending on learning history. These relationships might determine what the network treats as threatening or attractive and where it directs attention. Whether distinct emotional states emerge remains open. The further claim about *felt* fear also requires the identity thesis.

<a name="volition"></a>

### 8.4 Deciding, wanting and acting

How the encounter unfolds depends in part on whether the person approaches the dog, stands still or steps back. If the network could link its own movement to what followed, that experience might guide its choice the next time it encounters a dog.

**Spontaneous action.** Even in an inexperienced network, probabilistic activation may produce a readable pattern that moves an actuator or generates a sound. The environmental consequence provides an initial opportunity to learn. How often meaningful differences can be experienced depends on the technical mapping. A random movement impulse alone is no evidence of intention.

**Decision behavior.** When several patterns can trigger actions, the weighting of context, memory and current activity may favor one sequence. Once activity reaches an effective channel code, the action makes the choice observable. An individual decision tendency should recur more often in comparable situations after similar experiences while remaining adaptable to changed consequences. A hardwired output bit would be an insufficient explanation.

**Linking perception and action.** This occurs when a perceptual context evokes an appropriate movement or sound sequence. Repeated coactivity can couple perceptual and action components, and temporal Hebbian strengthening can reinforce their order. The readout mechanism must translate the same bits consistently over time. A suitable experiment varies context while keeping the actuator mapping identical.

**Motor learning.** Initially variable movements could give rise to reproducible relationships between preparation, output and observed effect. If a movement often reaches an object, the resulting touch may become linked to the preceding action pattern. A later observation could reactivate parts of that pattern. Improved precision of execution and adaptation must be tested from new starting positions and after changing actuator effects.

**Coordination.** Component movements would be coordinated if they jointly or successively produced a reproducible effect in the appropriate order. Temporal transitions can prepare the next component, while coactivity can connect simultaneous outputs with positional information. Repetition with bodily feedback might stabilize the sequence. A single frequent output sequence leaves open whether coordination adapts to a different starting position.

**Repeating learned actions.** A cue, an expectation or spontaneous activity can recall a previously integrated action path. With stable readout from the same positions, the action can actually be performed again. Repeatability connects recall to motor learning. A sustained external control signal must be ruled out as an alternative explanation.

**Imitation.** When a network observes another's movement or hears a sound made by someone else, the perceived effect might reactivate its own earlier action sequences with similar effects. This depends on previously learned relationships between its actions and feedback. Novel sequences require suitable recombination of their parts. Delayed reproduction without a continuing demonstration tests whether imitation goes beyond simultaneous excitation.

**Learning from action consequences.** When an action regularly precedes a perceptible change, directed Hebbian relationships may prepare an expectation. After the environment changes, a different consequence could become linked to the action. This supports prediction and possibly behavioral adaptation. Associating an action with pain, sound or light alone establishes neither evaluation nor pursuit of the consequence.

**Interest.** Certain topics might repeatedly hold attention and prompt further exploration. Each return offers the network further opportunities to strengthen relevant paths. Interest links individual perception with subsequent selection. It should also be apparent when the topic is neither the most frequent nor the strongest external signal.

**Preference.** Consistently favoring one of several possible situations under similar conditions may indicate a preference acquired through experience. Positive return paths, inhibitory competition and the consequences of the network's actions may stabilize that tendency. Changed circumstances should still allow another choice. An asymmetric decoder or a movement that is easier to perform would suggest a technical explanation.

**Desire.** Earlier pleasant or repeatedly sought situations can internally reactivate a state currently absent. If the representation remains influential through feedback and guides selection of appropriate paths, it could constitute a desire. Desire connects imagination with motivation. Whether the network actually approaches a state must be observed independently of how often the state occurs internally.

**Motivation.** An individually developed personality might reactivate some ideas often enough to prompt further search or action. An unexpected encounter may change the course of development as the consequences of the network's own actions become part of learning. Functional motivation could be tested through independently sustained behavior across changing situations. The model includes no reward function and assumes no predefined value for an experienced state.

**Will.** Recurrent relationships can sustain a tendency to act over several steps and prompt other learned paths when obstacles arise. The tendency would emerge from personality and influence its development through its own consequences. A strong test blocks a familiar route and asks whether another route achieves the same result. A rigid attractor may mimic persistence without allowing flexible choice of means.

**Willpower.** This refers to maintaining such a tendency despite competing impulses. Recurring excitatory paths might support it while learned inhibitory paths suppress particularly tempting alternatives. Successful detours in the past might make persistence more flexible with experience. Rigid insensitivity to every new stimulus would also prevent necessary changes of course.

**Goal-directed behavior.** A state may function as a goal if the network selects different actions to reach it again under changed circumstances. A possible mechanism links an internally reactivated outcome to available paths and their earlier consequences. Evidence requires flexible pursuit from multiple starting situations. Neither a prescribed target nor frequency of a state alone provides that evidence.

**Subgoals.** If a desired outcome can be reached through a particular intermediate state, repeatedly integrated action sequences can make that intermediate state influential too. The network might deliberately move to a position from which an object can be grasped. This could support planning. If the position loses its usefulness after a change, the network should be able to acquire an alternative.

**Action planning.** Given several possible routes, planning would use internal sequences to prepare a suitable action. Directed relationships supply possible steps, recurrent reactivation keeps the expected result in context and alternative paths permit detours. In a novel arrangement the network would have to use a sequence it had never executed as a whole. A fixed learned routine is insufficient evidence of planning.

**Mental preparation for action.** Before reaching for a cup, the sight of it, its remembered position and parts of an earlier arm movement might become active in sequence. Repeated reaching has built relationships between these subpatterns, the actual command and touch. The first steps can occur during neutral output. Evidence for preparation would be that they predict *which* grasp later succeeds and that briefly disrupting this particular path impairs the corresponding grasp.

**Weighing alternative actions.** At a fork, learned consequences of the left and right routes might return in turn. The memory of an obstacle might influence one route and that of a reachable goal the other. Which sequence persists depends on current weights, biases and recurrent activity. Mental simulation could thus lead to a choice without an additional mechanism evaluating alternatives. With the movement channel continuously neutral, traces of both alternatives and a changed later choice after altering only one expected consequence would be more informative than delay alone.

**Initiative.** An internally reactivated interest may start an action or communication without an immediate prompt. The consequences of this self-selected interaction in turn provide new learning opportunities. Initiative would thus be linked to motivation and individual development. Reproducible, context-appropriate sequences distinguish it experimentally from spontaneous noise.

**Independent initiation of action.** A familiar internal cue can activate a directed path to readout positions. If the code for a step to the left appears there after several neutral ticks, the device executes it at the next readout. An action can thus begin without a new input pulse or prompt. For acquired initiative the action must repeatedly fit the internally evoked context. Unpredictable commands from an untrained network are an important comparison. An internal representation could become an action this way even if it does not itself map to an adapter movement field. Later execution after an initially neutral preparation phase can test this possibility.

**Habit.** Repeated transitions from stimulus to action can establish a short, strongly weighted path. It may facilitate execution even when intermediate steps are rarely reprocessed. Development through repetition and persistence after a pause would suggest an acquired habit. An output channel permanently set from the outset must be distinguished from this.

**Suppressing an impulse to act.** A familiar stimulus may activate a grasping path. If a previously experienced danger is reactivated concurrently, active senders can reduce excitation at particular receivers through negative edges. If the grasp command requires a one at such a position, the probability of the required bit falls. If another command needs a zero there, the same inhibition can favor it. Whether the channel as a whole stays neutral depends on the *complete* code. Even at an overlapping channel address the internal response bit is read before the next external write. A test could reveal a grasping path that starts but less often reaches the command under a learned danger cue.

**Impulse control.** A network might repeatedly withhold a habitual action in an appropriate context and execute it again after the situation changes. Experience would need to form lasting relationships between context, competing consequences and neurons that affect action. Positive return paths might sustain an alternative and negative contributions weaken the immediate action path. A test can make waiting and grasping advantageous in turn under identical temptation. A permanently silent or damaged channel would fail to explain this contextual reversal.

**Consciously refraining from action.** A further hypothesis is that the network revisits its own prepared response after integration. The impulse to reach might then be related to an expected danger or an earlier consequence while the actuator receives a neutral value at each readout. Under the philosophical identity thesis, what matters is the *actual occurrence* of reprocessing one's own response. A neutral output alone reveals neither the preceding events nor subjective experience. A functioning output chain, measurable preparation and targeted disruption of the suspected return path can test the functional part of this interpretation.

**Feeling of free will.** A choice can return to processing as one's own decision and change subsequent intentions. Within the identity thesis this offers an interpretation of the subjective sense of conscious control. The Bernoulli draw introduces variability. Randomness alone implies neither flexible goal pursuit nor a conclusion about metaphysical free will.

<a name="knowledge"></a>

### 8.5 Knowledge, time and new insights

A person stops walking. A moment later, the dog stops too. Did the dog react to the person, or did both hear the same sound? To infer the effects of its own actions from the order of events, the network might compare similar encounters under different conditions.

**Understanding time and temporal orientation.** The Hebbian term for $`t`$ and $`t+1`$ can leave a directional trace in relationships. A memory may then be situated by typical predecessors, successors and accompanying circumstances. On this reading the present corresponds to the current pattern, the past to a reactivated trace and an imagined future to a recombined sequence. Order is easier to infer than duration. Distinguishing seconds from days may depend on intervening events or regularly recurring environmental stimuli. The simulation clock is not automatically available to the network as a time signal.

**Understanding temporal relationships.** A network might recognize that a light precedes a movement even when the two rarely coincide. The product $`X_{t+1}^{\mathrm{int}}X_t^\top`$ can strengthen the transition from the effective light pattern to an internally generated successor. Retained intermediate activity can link later movement signals to this context in subsequent processing. A targeted comparison reverses the order at equal individual frequencies. If the difference disappears when technical channel latency is corrected, the network may have learned only the interface.

**Sense of time.** The succession of internal state changes and recurring environmental patterns might provide an experience-dependent sense of how an activity unfolds. Dense event sequences and quiet periods could thus be represented differently. Whether functionally classifying a duration corresponds to subjective experience of time remains part of the philosophical hypothesis.

**Expectation and anticipation.** After repeated event sequences the first state can activate characteristic features of the second before it arrives. If a sound precedes a door opening, the network might turn toward the entrance before any visible movement. Expectation connects temporal learning to predictions that influence action. Omitting or shifting subsequent events helps detect genuine preactivation.

**Anticipating consequences of one's own actions.** A movement pattern read from the network can become associated with a later touch. Reactivating it may create an expectation of contact before it occurs. This would support adaptation and planning. Controlled alternation between a functioning and a disconnected actuator tests whether the prediction actually depends on the network's own action.

**Understanding cause and effect.** A capability beyond temporal expectation would be distinguishing whether an action *changes* an outcome. Hebbian learning can link contexts in which an effect regularly follows execution and is absent when the action is withheld. Variation in the network's own actions could supply such comparisons. A causal interpretation requires appropriate responses to changed causal relationships and discrimination of shared external triggers.

**Abstraction.** A candle, a stove and hot water are different experiences sharing a link between heat and an unpleasant outcome. If heat and expected danger repeatedly become active together in internal responses to different situations, the connecting paths may gain influence relative to context-specific details. The network could grasp the shared relationship “excessive heat is dangerous.” Varying color, location and other accompanying features must test whether the supporting paths actually represent heat.

**Independently developed internal representations.** A cup and a bucket can both contain something despite very different image fields and word forms. Recurring relationships between filling, carrying and pouring could establish a distributed internal relationship that the adapter specifies in no payload field. If it supports a suitable expectation for a novel container, its role in abstraction can be tested. Vary color, image position and wording and selectively perturb the suspected internal pathways.

**Generalization.** A network generalizes when it transfers an acquired relationship to a new case. Overlap in $`X`$ may open a path to learned relationships even if individual contacts or specific episodes have disappeared. Avoiding an unfamiliar hot surface would be one example. A visually similar cold surface is the necessary control.

**Category formation.** Different examples with partially shared patterns may repeatedly activate the same downstream neurons. Through repeated integration the network could tolerate differences within a group while responding behaviorally to differences between groups. Appropriate classification of a new example would suggest a category. Incidental similarities in the background might just as easily become the apparent basis for one.

**Concept formation.** A concept would go beyond grouping by making features, actions and implications accessible in multiple contexts. An apple may be red or green, can be grasped and may be called an “apple.” Overlapping and temporally directed relationships could make these different experiences accessible from one another. A functional test requires transfer between examples, modalities or uses.

**Logical thinking and inference.** If the network knows relationships from A to B and from B to C, an internal sequence starting at A may bring C into play. In the stove example this could yield an inference about a consequence never experienced directly. Unfamiliar combinations, counterexamples and competing intermediate paths test the soundness of inferences. An arbitrary associative chain can also lead to a false conclusion.

**Mental simulation of possible futures.** An internally reactivated starting situation can evoke a possible successor through learned temporal relationships before the environment supplies it. Someone who has seen a cup fall off a table might anticipate the motion and then impact on seeing a wobbling cup. Further recombination can vary the sequence, including the possible effect of catching it in time. This links imagination, expectation and planning. With constant input and continuously neutral output one could test whether the internal sequence predicts a specific later outcome and adapts after different experiences.

**Thinking ahead.** An internal sequence would be used prospectively if a later possibility changed present attention or behavior. The network might leave an unfavorable route early because several learned transitions together suggest an unwanted outcome. This requires reliable paths beyond a single step. Test for an advantage in novel situations over a network with interrupted recurrence.

**Mental simulation of one's own actions.** Partial activation of earlier movements can reactivate their learned sensory consequences. The network might thus try out different grasps while the movement channel supplies a complete neutral code on every tick. If the external scene stays constant, new touch cannot explain the internal sequence. Evidence beyond recalling a familiar grasp would be a sequence that distinguishes the consequences of different grasps in a new arrangement and influences the subsequent choice.

**Belief.** An interpretation can recur consistently across contexts when many learned paths support the same expectations and actions. Repeated confirmation reinforces these relationships and may make alternatives harder to access. Stability is experimentally testable. Accuracy requires an independent comparison.

**Doubt.** If new experiences support a path incompatible with an existing expectation, the two interpretations may alternately guide further responses. This might appear as delay, rechecking or seeking more information. It would connect to self-reflection if the network revisited its own initial answer. Random fluctuations alone are an insufficient criterion.

**Gaining insight.** Existing experiences can be recombined for the first time in a way that reliably predicts a previously unknown relationship. Integration would carry the new link into later processing. Even without new input, two separately acquired pieces of knowledge might become linked through their first internal coactivity. Successful subsequent transfer would suggest that the network independently developed its knowledge further. It must succeed in unfamiliar situations beyond stable self-confirmation.

**Self-correction.** If the network first learns A → B, repeated A → C can build a competing path. Sensory confirmation may recruit further features and anchor a relationship more broadly. Internal recombination can also make past counterexamples accessible. Older paths reinforced less often may lose weight and disappear under global inhibition. Conversely, repeated feedback can entrench an error. For identical activity sequences, the learning rule gives external signals no automatic priority as truth. Self-correction requires an improvement in the *substance* of a prediction or action.

**Self-confirmation.** An internally generated assumption can encourage its own recurrence when its consequences regularly lead back along the same path and Hebbian strengthening dominates. This can consolidate useful relationships or stabilize an error against contradictory experience. Comparing internal repetition, independent confirmation and systematic counterexamples helps distinguish these trajectories.

**Creativity.** Internal activity can bring parts of different experiences into play simultaneously. The first shared internal response may already connect previously separate parts synaptically. Later recurrence could develop the combination further. A combination never previously experienced might thus become useful for a new task. Test both novelty relative to developmental history and suitability in the new context. Rare random patterns meet only the first criterion. A concrete test might allow two separately learned movement or sound sequences to be combined so that only their novel composition solves an unfamiliar problem.

<a name="culture"></a>

### 8.6 Language, social development and culture

<a name="language-acquisition"></a>

#### From one's own sound to the word “Papa”

The network starts without a dictionary, grammar model, pretrained language model or predefined semantic representations. A microphone channel can encode sound and an output channel can control a sound generator. A smooth mapping from a few bits to articulation parameters can create learnable neighborhoods in which similar movements produce similar sounds. Interpreting arbitrary bits directly as audio may yield effects difficult to reproduce. In either case the network must learn through experience the mapping between its activity, the sound heard and the social consequence.

| Possible developmental step | What the network might experience and integrate |
|---|---|
| 1 · Produce a sound | After integration an internally sampled response pattern can be read as a drive signal to the sound generator. A short vowel might result. |
| 2 · Hear one's own sound | The microphone captures the actual sound. The adapter buffers the payload bits until the next permitted write phase. |
| 3 · Associate cause and sound | If a trace of the production pattern is still active when sound bits are written, both act together in the next starting pattern. The internal response to them may also strengthen directed paths. |
| 4 · Differentiate sensorimotor relationships | Varying the drive changes the sounds heard. Distinguishable consequences might allow the network to reproduce similar sounds reliably. |
| 5 · Move from heard sound to one's own movement | If a return path or a shared intermediate path has developed alongside the forward path, a heard sound may reactivate the corresponding production components. A one-way learned transition provides no guarantee. |
| 6 · Imitate someone else's utterance | The child hears the father say “Papa.” His voice differs from the child's. Partially similar features might allow an approximation of the sequence heard. |
| 7 · Link sound and person | While the father speaks, his face and other features of the situation are present. Repeated coactivity may strengthen the same distributed relationships. |
| 8 · Develop a linguistic concept | “Papa” might evoke appropriate expectations and memories with a new photograph, a different pronunciation or in the father's absence. |
| 9 · Produce an ordered sound sequence | Directed transitions between sound production patterns may support excitation, opening and repetition of the syllable in the appropriate order. |
| 10 · Experience the social effect | When the child says “Papa,” the father turns toward the child or replies. The network can link the observed consequences to its utterance in context. |
| 11 · Communicate independently | Later the face **or a purely internal memory** of the father might reactivate the sound pathway. If activity reaches the readout positions in the required sequence, the utterance becomes audible. |

```mermaid
flowchart TD
    Q["Integrated response read for output"] --> A["Sound generator translates the bits"]
    A --> S["Microphone captures the network's own sound"]
    S -->|input after current integration| K["Sound and retained context shape the next transition"]
    V["Father's face and the sound of Papa"] --> K
    K --> R["Partial cue or internal memory reactivates sound pathways"]
    R -->|neutral speech channel values| H["The word can continue to resonate internally"]
    R -->|appropriate sequence of articulation commands| P["Papa becomes audible"]
    P --> F["Father turns toward the child or replies"]
    F --> K
```

**Language acquisition.** The network acquires a linguistic sign when it can use it in connection with an object, person or action in multiple situations. The father's face, the sound and his reply illustrate how coactivity, temporal learning and social feedback can combine. An initial meaningful test varies speaker, setting and specific utterance. Success, extent and time course of acquisition remain empirically open.

**Speech production.** Internal reactivation of a person might open a path to a temporally structured utterance. Whether the word becomes audible depends on the output pattern reached, its timing and physical or simulated articulation. Producing the utterance in an appropriate new context without an immediate acoustic model would mark a developmental step. The technical readout must never generate or complete words. A relationship internally encoded as neither a word nor a sound sequence might engage the same articulation paths as a familiar utterance. New objects and varied wording can test whether linguistic expression transfers to the intended relationship.

**Inner speech.** In speaking, the sequence of sounds, their auditory effect and their meaning can become linked. A later memory of the father might therefore evoke “Pa” internally and then “pa.” The associated sound and meaning components can remain active while continuous readout supplies the sound generator only valid values without vocal excitation. Negative contributions to neurons required for excitation might separate imagining a word from pronouncing it. To distinguish inner speech from a brief acoustic echo, examine novel context-appropriate word sequences and their influence on subsequent answers while verifying that the sound generator is silent and functional.

**Development of grammar.** Across different utterances particular orders may recur with different people, objects or actions. Shared subpaths and directed transitions might capture variable and constant parts of these sequences. Understanding or producing appropriate novel combinations would indicate grammatical productivity. Repeating memorized sound sequences alone cannot support this conclusion. Whether the learning rules give rise to productive grammar remains open.

**Independent communication.** An utterance becomes functionally communicative when a partner responds to it differentially in context and the network can independently use its consequences later. The father's response might turn “Papa” into a means of social action. A test examines whether use varies with context, partner and reply. Intelligible communication, like language acquisition and speech production, remains an unconfirmed emergence hypothesis.

#### Development with other networks

Two autonomous networks can use the same frame specification. One transmits the payload read from its neurons and the other assigns it to living neurons according to its own mapping. Networks may differ in size, bit assignments and developmental history. Only shared channels require compatible technical specifications. Each receiver processes the bits supplied during its write phase on the following transition using its own weights, connections and biases.

```mermaid
flowchart LR
    A["Network A with its own learning history"] -->|buffer output from A until the write phase in B| B["Network B integrates the experience"]
    B -->|buffer reply until the write phase in A| A
```

**Mutual perception.** When a partner responds differently to different signals from the network, both networks may develop paths for the resulting sequences. Each can learn about the other as part of a changing environment. Switching to independent playback with the same signal frequencies tests whether the reciprocal dependency is actually recognized.

**Social behavior.** With a social partner the consequences of an action also depend on the partner's history and response. Repeated interaction might develop partner-specific expectations and allow behavior to adapt to a partner who responds or turns away. Test reliable adaptation across partners with identical physical possibilities. Comparable changes caused solely by periodic timing would provide no evidence of social learning.

**Social learning.** A partner can demonstrate sequences of perceptions and actions or respond to the network's attempts. The receiving network integrates these experiences through its normal learning rules and might later use a new movement, concept or sign independently. A controlled comparison in the same environment without a model separates social acquisition from independent discovery.

**Friendship.** Repeated interactions that unfold differently for different individuals could produce partner-specific preferences. Functionally, a bond would be evident if the network sought out a particular partner across situations. A mere channel difference is insufficient. Whether such a bond is experienced as affection remains open.

**Shared concept formation.** Repeated demonstration, responses and personal experimentation might allow different neural representations to support the same practical distinctions. Two networks might use a sign for the same object group despite different weights. A test transfers the sign to new examples and exchanges sender and receiver roles. A common transmission standard initially guarantees only readable messages.

**Cooperation.** If each network can perform part of a required action sequence, one network's contribution may trigger the other's learned next step. Many interactions might develop reciprocal expectations and corrections for delays. Cooperation would be evident if both jointly accomplished a task and coordinated their contributions when roles changed. Coincidentally aligned parallel behavior must be ruled out.

**Nurturing development.** A developed network can introduce a young network to situations, show it objects, demonstrate sounds and respond to its first actions. It thus shapes the developmental environment. The young network starts with its own weak connectivity. Such interactive upbringing involves neither direct weight manipulation nor copying structures. Whether it responds to guidance depends on its development and the shared channels.

**Knowledge transfer and education.** Through examples one network might teach another a previously unknown relationship. By forming its own connections the recipient might apply what it learned to new cases without the teacher and pass it on in turn. An experiment compares new networks in human, purely digital and mixed social settings. Repeating a sign without successful transfer would be insufficient evidence of learning.

**Cultural development.** If independently learning networks pass useful signs and practices to further generations, different groups might develop different conventions under identical basic laws. Knowledge would remain available beyond an individual's lifetime. Evidence requires persistent differences after replacing the first teachers and under common test conditions.

**Tradition.** A particular form of action or communication might persist in a group for generations through demonstration, repetition and social responses. This connects motor and social learning to cultural memory. A good test allows several equally useful variants to reveal whether behavior was culturally transmitted or imposed by the technical environment.

**Misunderstandings.** A valid frame may evoke a different learned relationship in the receiver than in the sender. A mismatched reply and its consequences might give both new opportunities to adjust their associations. Before identifying a semantic misunderstanding, check separately for transmission errors, misassigned channels and missing data.

**Prejudice.** Social confirmation can stabilize a chance or factually false relationship across many individuals. Hebbian learning and transmission preserve the same kinds of traces as for accurate knowledge. Independent counterexamples and changed social conditions might strengthen alternative paths. The prevalence of a relationship is no criterion of its accuracy.

<a name="whole-system"></a>

### 8.7 Development of the system as a whole

**Intelligence.** The overarching hypothesis connects remembering, recombining and acting. A network might reconstruct acquired knowledge despite losing individual episodes, transfer it to an unfamiliar situation and correct its behavior in response to an unexpected consequence. The combination of these capabilities would be particularly informative. A system may reproduce a learned chain well yet fail at every small deviation. How far such intelligence extends beyond specific experimental tasks remains open.

**Self-organization.** Local strengthening, global inhibition and rules for edges and population change the architecture during operation. Different developmental histories might produce distinct, functionally useful structures. Changes in density or neuron count follow from the rules. Whether organized structures emerge that can support new tasks is an empirical question.

**Adaptation.** When the environment or body changes, existing knowledge encounters new consequences. Repeated integration may reduce the influence of earlier action paths and reinforce other uses of the same neurons. Successful adaptation would appear as recovered or improved performance under changed conditions. It must be distinguished from simply forgetting earlier behavior.

**Regeneration.** When edges or neurons are lost, alternative paths may survive and new contacts can form through later coactivity. Repeated experience might restore access to a temporarily lost capability. An increase in $`N`$ or an adapter reassignment alone cannot show this. Compare performance before the loss, immediately afterward and after further development.

<a name="specialization"></a>

**Functional neural specialization.** All neurons follow the same rules. Yet groups repeatedly involved in similar processes during development may acquire stronger relationships with one another or with specific successor patterns. Recurrence can sustain this collaboration. Inhibition, edge deletion and growth may change its boundaries. Groups may overlap and change functions. Even a frequently addressed node only suggests *acquired* specialization when its specific contribution extends beyond its technical channel assignment. For example, a neuron assigned to a sound field might also become important for remembering a route. If a brief perturbation of that neuron impairs route recall while sound output is silent and functional, this would suggest an additional internal function.

| Possible specialization | What experience would shape the relationships? | How could the function be recognized? |
|---|---|---|
| Sensory modalities | Neighboring image regions or successive frequency patterns regularly occur together within a channel. | Once the channel is released, the group completes partial patterns typical of that modality. |
| Multimodal processing | Visual and acoustic features of the same source repeatedly arrive close together in time. | One channel can evoke missing parts of the other through learned intermediate paths. |
| Memories | Different cues lead back to a previously integrated situation. | Disrupting particular pathways impairs recall even though the raw signal remains accessible. |
| Language and sound production | Word sequences, the network's articulation and social responses repeatedly coincide in time or follow one another. | Some groups contribute more to comprehension and others to the ordered sound sequence. |
| Action and coordination | Readout patterns and sensations of the resulting position change together. | Disrupting a subpath impairs coordination of particular movements. |
| Attention | Certain contexts keep specific patterns in focus despite changing competition. | Disruption affects selection or its duration more than the sensory response alone. |
| Abstract relationships, categories and concepts | Different episodes share features, consequences or learned signs. | The same pathways support appropriate responses in new contexts and to new examples. |

**Resource efficiency.** Successful generalization over many episodes could allow the network to prune individual traces while retaining a useful relationship. This might deliver the same performance with fewer connections. The computational costs of continuous activity, global checks and contact formation count toward the balance. The effect is meaningful only at comparable performance and operating duration. Any change in encoding or adapter overhead must also enter the total operating cost.

**Autonomy.** Without continuous human requests the network can recombine activity, integrate responses and initiate new experiences through effective commands read from $`X`$. What it learns next then also depends on its own trajectory. The mathematical capacity to keep running is clearly defined. Meaningful independent action must still be demonstrated in an interactive environment.

**Self-monitoring.** A network might link previous outputs to their consequences so that a failed sequence triggers a new response. Bias and structural rules monitor activity and connectivity in a narrowly defined sense. Generalizable self-assessment would additionally require behavior that responds specifically to the network's own errors and remains useful in a new context.

**Self-optimization.** Repeated recombination and integration might allow a network to correct some of its own unreliable processing paths. A functional improvement would mean more reliable results with similar means or retention of a capability at lower resource cost. The same rules can also entrench errors and inefficient loops, so improvement may fail to occur. Self-modification in the core concerns neural structure. Changing program code is outside the learning rule.

**Lifelong individual development.** Every internal and external experience can alter the conditions under which the next experience is processed. Actions selected or randomly triggered by the network also change which stimuli it encounters later. The rules apply throughout operation. Long-term studies with changing tasks must test whether the system can acquire new knowledge while retaining earlier knowledge.

<a name="information-compression"></a>

### 8.8 Information compression

The child in the [stove example in Chapter 1](#intuition) may have forgotten the pot's color or when the bathwater was too hot, yet still judge whether the stove is too hot to touch after cooking. Experiences with stoves, hot water and other heat sources might give rise to a shared expectation.

**Excessive heat → pain and injury**

The arrow indicates a possible outcome. The risk depends in part on temperature and duration of contact.

**How experiences might become compressed.** Different experiences can evoke overlapping patterns of neural activity. If heat and expected pain repeatedly become active together, Hebbian learning can strengthen the same connections during integration. A shared path could then evoke the expectation of pain across many situations.

Global inhibition applies the same decrement to every edge present at the start of the tick. Repeated strengthening may offset it more readily for frequently used connections. Rarely reactivated edges may lose excitatory influence and become inhibitory if their weights turn negative. The more negative the weight, the more likely deletion becomes at a pruning check. Incidental features can also be reinforced because the rules do not assess their relevance to the task.

A fundamental hypothesis of UHC is that **the neural structure itself is the network's memory**. Experiences might be compressed directly in the continually changing connectivity $`M`$ and weights $`W`$. The same structure processes new inputs and the network's own responses after integration. The model provides no dedicated compression algorithm, additional module or separate store.

**Functional information compression** would mean that the network can reconstruct fewer details yet still uses the shared relationship. The child might distinguish hot burners from cool ones without recalling a single original episode. This ability to [retain knowledge despite forgetting](#perception) illustrates *semantic memory*. Losing the distinction as well would suggest simple information loss.

**Abstraction and transfer.** The same pattern might support several abilities described in [Section 8.5](#knowledge). Recognizing the relationship between heat and pain across different objects illustrates *abstraction*. Grouping objects by the danger of touching them would be *category formation*. Linking this pattern to the word “hot” and to actions such as heating food or letting it cool could support *concept formation*. Recognizing when it would be dangerous to touch an unfamiliar clothes iron would suggest *generalization*.

**Recombining knowledge.** The network might recombine abstracted relationships without reconstructing entire episodes. A child who knows that metal conducts heat well might infer that the metal handle of a hot pot could also be too hot to touch. This would illustrate *logical inference*. The child's first design for a double-walled cup that uses an insulating layer of air to protect the hands could illustrate *creativity*. The soundness of the inference, the novelty of the design and its suitability would each require testing.

The emergence of information compression remains an **empirically unconfirmed hypothesis**. The mathematical rules guarantee neither the retention of task-relevant relationships nor their transfer to new situations.

<a name="sensory-substitution"></a>

### 8.9 Spatial orientation after failure of the visual interface

A network has learned to reach for a ringing alarm clock with a robotic arm. When a board blocks the way, the network uses the camera image to choose which side to reach around. Now the camera fails. The sound still gives the network a bearing on the clock. But how might it find the edge of the board?

Without valid image data, the adapter writes neither zeros nor the last image to the camera addresses. Unless another channel writes there, each surviving neuron at those addresses carries its internal response bit into the next tick. A valid bit `0` makes the addressed neuron inactive at the start of that tick ([Section 7.4](#streams)).

**Active sensorimotor exploration.** If the location of the edge is uncertain, the network might slide the hand along the board until contact ends. Proprioceptive feedback about joint positions and arm movements could then help it locate the hand and guide the next movement.

**Sensory substitution.** The network might develop an alternative spatial representation by combining the direction of the sound with the position of the edge it feels. It could then withdraw the hand and guide it around the edge from a different starting position without tracing the entire board again. Hearing, touch and proprioception would then share part of the task previously performed through vision.

**Compensatory learning.** At first the network might have to feel for the edge on every attempt. If similar exploratory movements repeatedly activate the same neurons together, the Hebbian rule can strengthen their connections. Over time, brief contact might suffice to adjust the reach to the position of the board. Evidence for compensatory learning would be a gradual improvement in avoiding the board compared with performance immediately after failure.

**Functional neural reorganization.** The model has a single neuron type and assigns no neuron permanently to a sensory modality. Synaptic and structural plasticity allow connections to form, change in strength or disappear. This could shift a group's [acquired specialization](#specialization). Neurons that once mainly processed visual contours might now help track the hand's position as it explores by touch. The adapter's mapping of external data remains unchanged. Tactile signals could reach the group through internal connections without any automatic reassignment of camera addresses.

**Functional fault tolerance following sensory interface failure.** Existing pathways might preserve some spatial abilities, while learning might restore others. Reliably reaching the clock again would illustrate functional compensation for the loss of vision without restoring sight. The camera would still supply no image, so a change in the clock's color alone would go unnoticed.

All five capabilities remain **empirically unconfirmed hypotheses about emergence**. The [comparative experiment in Section 9.2](#camera-failure) could test whether they emerge under the existing rules.

<a name="evaluation"></a>

## 9. Open decisions and experimental evaluation

### 9.1 Decisions before a specific simulation

| Area | What remains to be determined | Why it affects the outcome |
|---|---|---|
| Initial state and interfaces | $`N_0`$, initial activity and biases, permitted contacts, sensory encoding, motor readout and environment | These determine which experiences, responses and loops are reachable at all. |
| Timing | Activation tick duration, possible asynchrony respecting the integration boundary and intervals for inhibition, deletion and population changes. The reference checks contact formation every tick. | The same probability *per check* can produce very different lifetime changes depending on frequency. |
| Parameters and limits | $`\eta_{\mathrm{sim}},\eta_{\mathrm{seq}},\beta,\alpha,\gamma`$, $`0<\rho_i<1`$, inhibition amplitudes and exponents, deletion rates, growth and death parameters, possible bias bounds | Their relative values may favor functional dynamics, saturation, dominant loops or disintegration. |
| Contact and population management | Unrestricted, limited or local candidate selection, initial weight, maturation, degree or weighted connectivity, density denominator, zero capacity and minimum population, handling interface failures | Rarely used contacts can be important. New neurons are initially particularly vulnerable to loss. |
| Unequal numbers of checks | At most one global birth per check or multiple birth opportunities, compared with individual death checks for many neurons | With one global birth opportunity $`\mathbb E[G]=p^{\mathrm{new}}`$, whereas $`\mathbb E[L]=\sum_i p_i^{\mathrm{death}}`$ for the neurons checked. The sum may exceed growth. |
| Selectivity and content | Content marker, time window, intervention on the suspected return path and controls under Section 6.1 | The same mean activity is consistent with many different contents and return paths. |
| Protection and growth | Possible protection of strong positive edges, a limited maturation period or local growth conditions | Each addition changes the hypothesis under test. Benefits can be assessed against the simpler core. |
| Motivation and social environment | Environments with traceable consequences of actions, sufficient shared signals for teaching and learning, observation of spontaneously emerging goals | Without suitable consequences even complex internal activity may lack a discernible link to the world. |
| Protocol and encoding | Version, payload fields, channel mapping, field boundaries, technical encoding of neutral and effective values, detection of failed channels | Comparable experiences should engage comparable activation patterns despite device changes or data compression. |
| Operation and deadlines | Pulse duration, time windows and synchronization, write conflicts, buffering, read intervals, mappings after death, runtime and memory limits | The same data stream can generate different Hebbian pairs and feedback depending on timing. |
| Developmental environment | Digital task or physical body, feedback from sensors and partners, delays and disturbances | Only observable action consequences linked closely enough in time can reliably contribute to development. |

### 9.2 Experiments and comparison conditions

All experiments below are proposals. Comparable initial states, multiple random seeds and separate learning and test episodes help isolate effects. Learning remains active during evaluation unless an intervention is explicitly marked as a control. Before starting, specify how to recognize remembered content, an action or a presumed goal. Measurement itself must not supply the solution to the network.

#### Comparing the three Hebbian variants

| Variant | Simultaneous Hebbian contribution and candidates for formation | Directed contribution |
|---|---|---|
| **A · Coactivity only at the start** | All active pairs in the starting pattern. An internal pairing may count at the next start if still present there. | Sender at the start, receiver in the internal response. |
| **B · Coactivity at the start and in the response (reference)** | All active pairs at the start and in the internal response. A pair carried over unchanged counts again at the next start. | As in A. |
| **C · Filtered starting coactivity (optional)** | All pairs at the initial start, then only newly added pairs at each start. The internal response counts in full. Mapping follows neuron IDs through population changes. [Filter equation and learning rule](#coactivity-filter) | As in A. |

For variant A the Hebbian increment is $`\Delta^+_{ij}(t)=\eta_{\mathrm{sim}}x_i(t)x_j(t)+\eta_{\mathrm{seq}}x_i^{\mathrm{int}}(t+1)x_j(t)`$.

All three variants begin with the same six state variables, channel assignments and technical parameters. For each experimental condition they receive the same scheduled inputs and the same random numbers per tick, neuron ID or edge pair and type of check. The additional formation option in Section 4.5 stays off for this comparison. The three variants differ in when they count coactivity. All use the global inhibition rule from Section 4.1. Short replays of recorded transitions isolate arithmetic differences. During free runs activity and structure may diverge despite identical random numbers once probabilities change.

1. **Identical learning rates.** Use the same $`\eta_{\mathrm{sim}}`$ and $`\eta_{\mathrm{seq}}`$ in A, B and C. Record positive increments before clipping separately from weight changes after inhibition and clipping. This condition shows the total effect of choosing the rule, including the change in overall strengthening.
2. **Effective strengthening calibrated to comparable levels.** Evaluate the same set of existing edges on a shared, separate calibration sequence. The target measure is the mean positive Hebbian increment per observed existing edge per tick before inhibition and clipping. Hold $`\eta_{\mathrm{seq}}`$ fixed because all three rules deliver the same directed contribution on that sequence. Choose $`\eta_{\mathrm{sim}}`$ for each variant so the mean simultaneous contribution reaches the same prespecified target. Each variant must register simultaneous hits on the calibration sequence. Freeze the resulting rates for the test runs. Report actual strengthening again on those runs because it may change with the activity distribution.

**Worked comparison.** The following table gives the two endpoint bits of an existing edge. Both four-tick sequences have the same internal responses. In the second sequence, the adapter sets both bits to zero before tick 2 and both to one before tick 4.

| Sequence | Starting patterns on the four ticks | Internal responses |
|---|---|---|
| Calibration sequence without writes | 11, 11, 11, 00 | 11, 11, 00, 11 |
| Separate test sequence with writes | 11, 00, 11, 11 | 11, 11, 00, 11 |

Each sequence begins with an initial starting pattern. Both contain two directed hits. On the calibration sequence A counts three simultaneous hits, B six and C four. On the test sequence A and B have unchanged counts. C gains a new pair at the fourth start, giving five simultaneous hits. With $`\eta_{\mathrm{seq}}=0.01`$ the following are the **sums of positive learning increments** before inhibition and clipping.

| Variant | Calibration sequence at identical $`\eta_{\mathrm{sim}}=0.02`$ | Test sequence at identical rate | Calibrated $`\eta_{\mathrm{sim}}`$ | Calibration sequence at calibrated rate | Test sequence at calibrated rate |
|---|---:|---:|---:|---:|---:|
| A | 0.08 | 0.08 | 0.04 | 0.14 | 0.14 |
| B | 0.14 | 0.14 | 0.02 | 0.14 | 0.14 |
| C | 0.10 | 0.12 | 0.03 | 0.14 | 0.17 |

Calibration here equalizes the mean total increment at 0.035 per tick. With rates frozen, C receives a larger total increment than B on the test sequence. The pair newly formed at the fourth start counts in C at the calibrated rate of 0.03, whereas C had no hit at that start on the calibration sequence. The example shows how the timing of hits changes the result despite equal mean strengthening during calibration. Whether such a distribution improves recall or adaptation is a question for the network experiments.

**Measures for both comparison conditions**

| Area | Measurement |
|---|---|
| Memory and autonomous association | Record partial cue recall after fixed delays, false positive retrievals, formation of internal contacts without paired input and consolidation under repeated reactivation. |
| Selectivity and loops | After a partial cue, measure return of matching content relative to competing content. Assess loop duration, diversity, interruptibility and the fraction of time spent in a dominant pattern. |
| Regulation and long-term stability | Record weight distributions, fractions at both clipping limits, activity and bias trajectories, frequency and magnitude of global inhibition, edge deletion, connection density, births and neuronal deaths over equal run lengths. |
| Adaptability | After changing action consequences, measure how quickly the new relationship becomes usable and how much earlier knowledge remains accessible. |
| Computational and memory costs | With the same initial population and workload, compare runtime per tick, achieved throughput and peak memory. For C also measure identity matching and temporary data. If network densities diverge, report the respective numbers of active neurons and existing edges as well. |

Comparing B with C at equal rates and at matched mean strengthening can reveal a possible benefit of filtering. A versus B tests the contribution of immediate response coactivity with full counting at the start. Only reproducible benefits on independent test tasks could justify the additional complexity of C.

**Additional control for contact formation.** To separate the contribution of coactivity to contact formation from its contribution to strengthening, set $`\eta_{\mathrm{sim}}=0`$ in a separate experiment. As in B, coactivity at the start and in the response determines which missing contacts qualify for formation. Existing contacts receive Hebbian strengthening exclusively from the temporally directed relationship.

<a name="succession-test"></a>

#### Controlled comparison of directed contact formation

**Calculation check.** Compare variant B with and without the [experimental option](#temporal-succession). Start each case with the same two unconnected neurons, allow both directions, admit all candidates and suspend deletion and population changes. The prescribed transitions are test data for integration. The right-hand side always denotes the internal response before the write.

| Start → response in A, B order | New contacts in variant B | New contacts with option |
|---|---|---|
| 10 → 01 | none | A → B only |
| 01 → 10 | none | B → A only |
| 10 → 11 | both directions | both directions, once each |
| 10 → 00, then write 01 externally | none | none |

For an existing edge A → B the transition $`10\to01`$ must yield the same directed learning increment in both conditions. For $`10\to11\to01`$ also check the weight difference from Section 4.5 before clipping.

**Functional test.** In free runs pair the initial states, permitted contacts, inputs, schedules and random numbers as in the A/B/C comparison. Use separate episodes with directed, reversed and temporally shuffled sequences at equal individual frequencies. Separate episodes with a pause without the target stimulus and log all sampled transitions, including those during pauses. Uninterrupted repetition of A, B, A, B also includes B → A. Analyze external order, internal successive hits and simultaneous overlap separately.

**Decision criterion.** Prespecify how to recognize response B, the target hit rate, the tolerable false alarm rate and the number of learning episodes available. In independent test episodes present A alone and measure B in the immediately following internal response before any further write. Count B after a prespecified mismatched cue as a false alarm. Swap the roles of A and B in the reverse condition. The hypothesis gains support if the extra rule reliably reduces the number of learning episodes needed to reach the target hit rate across multiple random seeds while meeting the false alarm limit. Report runs that fail to reach the target separately and account for them in the analysis. Report uncertainty in paired differences and the hit rate after a delay. Also record time to first edge, directional weight difference, false associations, density, edge losses and computational cost. A control with a comparable number of randomly selected eligible new contacts tests how much the increase in density alone explains. An earlier contact without reliably better prediction at a tolerable false alarm rate does not support the benefit hypothesis.

<a name="camera-failure"></a>

#### Spatial orientation after camera failure

**Baseline and failure.** As the network learns the [reaching task in Section 8.9](#sensory-substitution), vary the positions of the board and clock independently. Switch the open side without changing the sound. Does the hand move toward the visible opening before first contact?

Test initially identical copies before failure, immediately afterward and after equal periods of exploration. Include unfamiliar layouts. Measure how far the hand travels and how often it reaches the clock within a fixed time limit. Count hard impacts against the board separately from light exploratory touches. In some trials, reposition the hand after it feels the edge. Can it take the detour without searching again?

**Comparison conditions.** Keep the camera active in one run. Simulate failure by omitting only image data, keeping all adapter addresses fixed. Record losses of addressed neurons separately. Use valid all-zero frames as a technical control. Compare three copies after failure.

- The first explores freely. Its movements influence subsequent tactile, acoustic and proprioceptive feedback.
- The second receives a recording of the same feedback regardless of its movements.
- The third also explores freely. Only in this copy do the weights, connectivity, biases, each neuron's running mean activity and the neuron population remain fixed during exploration. Neural activity itself continues to evolve.

**Evaluation.** All three then control the arm without images and receive feedback from their own movements. Report performance retained immediately after failure separately from later gains. If the first copy reliably recovers some lost ability even in unfamiliar layouts and improves more than both controls, this would support compensatory learning through active exploration. How much of the gain disappears when tactile, acoustic or proprioceptive feedback is briefly withheld in separate tests?

**Additional control.** At each measurement point, also test all three copies in brief, separate runs with plasticity suspended. Start from each copy's state at that point and hold the same quantities fixed as for the third copy during exploration. Activity and feedback continue. This isolates the performance attained so far from any further learning during the test. The regular trials with ongoing learning remain unchanged.

**Internal reorganization.** Before failure, identify a group whose brief perturbation impairs the use of visible edges to guide the reach. Exclude neurons the adapter reads from or writes to. Before permanent failure, briefly withhold image data in a separate run. As the hand feels for the edge, compare reaching with and without a brief perturbation of the same group. Repeat this test on the same surviving neurons immediately after failure and again after exploration. If the effect on reaching increases more than in a comparison group of equal size and similar connectivity, this would suggest a change in the group's functional contribution. A measurable contribution to orientation by touch before failure would suggest an existing multimodal function. A subsequent increase could indicate that this function has grown stronger. A contribution first detected after exploration would suggest that the group has acquired a new role. Changes in connections and weights alone cannot establish a change in function.

#### Experimental questions

| Question | Experiment and informative observation |
|---|---|
| How does the regulatory loop work? | Compare the full core with runs separately disabling the global inhibitory decrement, bias rule or edge deletion. Track activity, bias distribution, fraction of negative edges, deletions, births and losses. Check whether inhibition events actually precede weight decline, degree loss and changed death risk. |
| Does the network learn durable, selective associations? | Repeatedly pair image and sound, then present just one. Compare hit rates for complete, incomplete and recombined stimuli against unpaired controls. Measure recall separately after distraction and after a longer interval. |
| Does integration before feedback matter? | Compare identically initialized runs using the specified order and a deliberately delayed update. Measure the influence of the just-integrated transition on the next processing step and on longer-term pattern persistence. |
| Does structured thought occur without external input? | After learning, suspend all external writes and keep the neural clock running. Test whether known paths reactivate selectively and new usable sequences emerge. Compare with random networks of similar activity rates and with interrupted return paths. |
| Can the network act and pause under continuous readout? | With the actuator enabled, log each tick, frame content, time and actual device event. Test forced neutral values, valid commands, missing frames and disconnection separately. Then examine freely learned sequences. Does a network capable of action stay internally active during valid neutral output and subsequently switch to effective output on its own? |
| Can impulse control be learned? | Present the same trigger in two previously experienced contexts. Compare the prepared pattern, transition to neutral or effective output and subsequent execution. Briefly disrupt the suspected return path or inhibitory influence, using an equally strong off-path disturbance as a control. This tests a functional contribution to restraint. Subjective experience remains open. |
| Does preparation without action support later choice? | With equal input and continuous readout, test whether different learned actions, anticipated consequences or word sequences can be identified internally during neutral ticks. Interrupt one path only during preparation in comparison runs. A specific change in later choice or utterance would be more informative than prolonged silence. |
| Can an error be resolved? | First present A → B, then consistently present A → C. Test predictions and behavior on held-out examples. A condition with purely internal repetition shows when reprocessing favors self-confirmation. |
| Does knowledge survive loss of the episode? | In a controlled comparison remove the direct stove-to-pain connection. Then test familiar and novel heat sources. Add a comparison that also interrupts the indirect path through heat. This separates local edge loss from functional loss of knowledge. |
| Does the network compress experiences into usable knowledge? | Present many simulated heat sources both hot and cool. Vary colors and locations independently of temperature. First test recall of scene details and recognition of danger. After further experiences, check which episode-specific connections have disappeared and which details can still be recalled. For familiar and novel objects, measure hits when hot and false alarms after cooling separately. Declining detail recall with preserved discrimination would support [information compression](#information-compression). Evaluate transfer to novel objects separately. Test whether briefly disrupting the same path impairs discrimination across several heat sources more than an equally strong disruption outside that path. |
| Do temporal understanding, reasoning and creativity emerge? | Present new combinations of known events, reversed orders and altered intervals. Then ask for predictions of unseen sequences or solutions requiring new combinations. Assess novelty, accuracy and suitability separately. |
| Do personality, will and planning emerge? | Let copies of the same initial network develop in different environments. Test stable preferences in a shared situation. Block a habitual route and observe whether the network finds alternative actions toward the same goal. |
| Can networks transmit knowledge socially? | Let identically initialized young networks develop in human, purely digital or mixed social settings. Test signals and transferred skills on new tasks. A further generation without the original teacher separates short-term imitation from lasting tradition. |
| Does the learning system save resources? | Compare dense and sparse implementations and growth with and without pruning at comparable performance. Include peak and sustained memory, compute time, edge changes and costs during periods without input. |
| What can be observed about consciousness? | Use the controls in Section 6.1 to test whether the network causally reprocesses the content of its own integrated response and whether subsequent action depends on it. A positive result would support the functional conditions of the identity thesis. This test leaves the subjective perspective unresolved. |
| Do activity and size remain functional in the long term? | Run long trials at rest and under changing demands across multiple random seeds. Measure fractions of time in silence or saturation, distribution of return times, density, births and deaths per interval, population trajectory and retained performance. A steady mean activity can conceal endless repetition of a single loop. |
| Does the encoding support generalization? | Use overlapping patterns A and B and variants with new features. Compare partial cue recall and transfer to untrained combinations with randomly permuted mappings at equal active bit fractions. Check whether identical IDs reach the same edges. |
| Is temporal direction represented? | Compare A → B and B → A at equal frequencies and coactivity with temporally shuffled sequences. Measure successor prediction and asymmetric weight changes. Vary simultaneous and directed learning contributions separately. |
| Do internal patterns and external impulses compete? | After evoking a familiar internal loop, present an independent stimulus. Vary intensity, fraction of addressed positions and duration. Measure persistence outside overwritten bits, recovery after release and transition to the new pattern separately. |
| Can the network partially compensate for failure of the visual interface? | In the [camera failure experiment](#camera-failure), test which spatial abilities persist immediately, which return through active exploration and whether neurons previously used mainly for vision contribute to the recovered ability. |
| What effects do continuous and multimodal data have? | Supply identical payload information with synchronized, offset, missing and continuously repeated frames. Measure cross-modal image ↔ sound recall, effects of new writes on the following transition and retention by modality. Compare valid all-zero frames with muting the channel. |
| Does the network learn the consequences of its own actions? | In two environments the same movement produces different visible effects. Record preactivation of the respective effect, adaptation after changing the mapping and behavior when the action is technically blocked. Independently replaying identical outcomes controls for correlation alone. |
| Do coordination and imitation emerge? | Demonstrate a new movement or sound sequence and provide only its observable consequences. Compare similarity, order and reproducibility in the network's output against spontaneous activity and a control group without demonstration. |
| Do language, productive grammar and intelligible communication emerge? | Combine a face, a word and a partner's replies under controlled conditions. Test retrieval in new situations, spontaneous utterance in the model speaker's absence, intelligibility to independent listeners and novel combinations of utterances. An acoustically similar echo alone cannot support a semantic interpretation. |
| Are the technical mappings correct? | Test valid 0, valid 1 and a missing field for the same ID. At an overlapping read and write address, opposite bit values can verify that the output receives the integrated response and the next tick the new input. After removal of an earlier matrix row and subsequent growth, verify identical transmission to surviving IDs. Test arbitrary outputs for structurally valid framing. |
| Is the clock rate sufficient for the intended application? | Prespecify each channel's deadline, tolerated failures and workload. Under sustained and peak loads measure end-to-end latency, dispersion, upper quantiles, maximum observed delay, missed deadlines, memory and buffer losses. An observed maximum is no guaranteed upper bound. |
| Do neurons of the same type specialize? | Compare development under identical channel assignments and different tasks. Selective perturbation and restoration of groups during testing can reveal learned contributions to recall, coordination or categorization. Briefly disrupt a directly addressed neuron in a task without its channel content and compare it with equally connected unaddressed neurons. Does a specific impairment persist with intact technical input and output? |
| Do shared meaning and cooperation emerge? | Test senders and receivers in unfamiliar situations and with changing roles. Shuffle only message timing in a control condition. Compare task performance, successful transfer to a new partner and context-specific replies. |
| Does the internal learning trace survive contradictory external bits? | Use identical starting states, data and random draws. Replace target bits before learning only in the control run. On the first divergent tick compare directed and simultaneous increments, activity means, biases and readout with calculated values. On the next tick check how the written bits act as senders and affect the starting pairs counted in each variant. Measure retrieval of the internal sequence in longer runs. |
| Do internal sequences persist during input, and how do new data interact with them? | Trigger a familiar internal sequence and supply matching, contradictory or temporally shuffled cues at equal data rates. Track continuation on neurons free of external writes. From the same start omit the cue in one run and disrupt the internal return path in another. Does the interaction alone change the internal response and subsequent solution? |
| Does an internal representation develop beyond the payload fields? | Introduce the same relationship through an image and through touch. Test transfer to new examples. Check whether a pattern outside the channel addresses predicts the relationship independently of raw bits and modality. Brief disruption should impair transfer. Use channel values and equally sized uninvolved groups as controls. |
| What does growth enable with an unchanged interface? | With identical payload width, channel assignments, environment and time budget compare growing networks with fixed-size networks. Introduce another task and measure new performance, retention of earlier skills and contributions of newborn neurons. Record failures and reassignments separately. More neurons alone do not demonstrate increased capability. |
| How do spontaneous commands and neutral states develop? | Before and during learning compare the draws of two fixed IDs before the population check with the mean conditional neutral probability. Separately compare valid readouts of that pair after the check with the prediction conditional on their survival and readout. Log failures and reassignments separately. Neither counts as a neutral frame. Include a control with fixed endpoints. With a functioning actuator measure waiting, execution and adaptation to changed consequences in familiar and novel contexts. Permanent neutrality alone cannot show flexible control. |
| What is the effect of limited contact capacity? | Keep permitted edges, starting states and parameters identical and vary only the density denominator. Measure global density, occupied fraction of permissible contacts, births, deaths and performance across runs. Test single survivors, zero capacity and complete extinction as boundary cases. |
| How do global inhibition and constant multiplicative decay differ? | Start with identical positive initial weights, masks, biases, inputs, Hebbian rates and check schedules. The comparison arm uses $`\widetilde w_{ij}=\mathrm{clip}_{[-1,1]}\bigl((1-\lambda)w_{ij}(t)+\Delta^+_{ij}(t)\bigr)`$ with $`0<\lambda<1`$. The reference arm uses the combined update with global decrement $`J_tH_t`$. Calibrate comparable mean initial reductions and use separate reproducible random streams for activation and structural checks. Compare weight distributions, sign changes, edge and neuron losses, activity and recall of rare associations. |
| Does integration capture internal pairs before a contradictory write? | Repeat the three-neuron case in Section 4.1 with existing B ↔ C edges, first without and then with a subsequent write of zero to C. In variants B and C expect one simultaneous increment per direction before the write. Variant A produces none in that transition. Log the directed increment from neuron A, the shared inhibition draw and the final weight separately. |
| Can pairs active only internally form new contacts? | Leave neurons B and C in the three-neuron example initially unconnected and allow both contact directions. Elicit a shared internal response. Check candidates, new mask entries and initial weights, including a case with only one direction allowed. Then use free runs without new input to measure how often previously separate patterns form a lasting contact and a later partial cue reactivates the other pattern. |
| Does carrying a pair over count differently from a new draw? | Without structural changes carry an integrated active pair over unchanged, overwrite it with identical bits or create it for the first time by writing. The start indicators for these three cases must all be one in A and B and zero, zero and one in C. If both endpoints are sampled active together in the new response, B and C receive a simultaneous response contribution in each case. A omits this term on the current tick. Log directed and simultaneous contributions separately. Repeat after renumbering, death and introduction of a new active neuron. |
| Does learning without input alter recall, creativity and autonomous processing? | First teach separate image, sound or movement patterns. Then suspend the input channels. Compare A, B and C on newly formed internal links, subsequent partial cue recall and solutions to unseen combination tasks. Analyze novelty, practical suitability, false associations and duration of self-reinforcing loops separately. |
| How does additional response coactivity affect regulation? | For A, B and C under both learning rate conditions and multiple random seeds, record connection density, activity, number and magnitude of global inhibition events, deletions, births and losses. Separate the immediate extra weight increment from later effects on activity and inhibition rate. Check when diversity and recall persist and when saturation, rigid loops or population loss occur. |

An initial experiment should demonstrate memory formation, subsequent adaptability and sufficient diversity of activity together. A system that saturates every weight can appear stable while barely learning new distinctions. One that continually produces new patterns may just as easily lose every acquired relationship. A meaningful result would be a network that still uses a learned relationship after a long pause and selectively adjusts its action following a change in experience.

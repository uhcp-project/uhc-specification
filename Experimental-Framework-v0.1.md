# Universal Human Cognition (UHC) – Experimental Framework

**Autonomous Neural Network · Version 0.1 · 13 December 2026 · Research draft**

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

> This document is licensed under [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/).
>
> Attribution · **Universal Human Cognition Project (UHCP)** · [Full license text](LICENSES/CC-BY-SA-4.0.txt)

**Recommended citation**

> Universal Human Cognition Project (UHCP). (2026). *Universal Human Cognition (UHC) – Experimental Framework* (Version 0.1). CC BY-SA 4.0.

[Theoretical and Mathematical Specification](Autonomous-Neural-Network-Specification-v0.1.md) · [Potential Emergent Properties](Potential-Emergent-Properties-v0.1.md)

<a name="evaluation"></a>

## 9. Open decisions and experimental evaluation

**Contents**

- [9.1 · Decisions before simulation](#decisions)
- [9.2 · Experiments and comparison conditions](#experiments)
- [Hebbian variants](#hebbian-comparison) · [Directed contact formation](#succession-test)
- [Camera failure](#camera-failure) · [Operating modes](#mode-comparison) · [Experimental questions](#experimental-questions)

<a name="decisions"></a>

### 9.1 Decisions before a specific simulation

| Area | What remains to be determined | Why it affects the outcome |
|---|---|---|
| Initial state and interfaces | $`N_0`$, initial activity and biases, permitted contacts, sensory encoding, motor readout and environment | These determine which experiences, responses and loops are reachable at all. |
| Timing | Activation tick duration, possible asynchrony respecting the integration boundary and intervals for inhibition, deletion and population changes. The reference checks contact formation every tick. | The same probability *per check* can produce very different lifetime changes depending on frequency. |
| Parameters and limits | $`\eta_{\mathrm{sim}},\eta_{\mathrm{seq}},\beta,\alpha,\gamma`$, $`0<\rho_i<1`$, inhibition amplitudes and exponents, deletion rates, growth and death parameters, possible bias bounds | Their relative values may favor functional dynamics, saturation, dominant loops or disintegration. |
| Contact and population management | Unrestricted, limited or local candidate selection, initial weight, maturation, degree or weighted connectivity, density denominator, zero capacity and minimum population, handling interface failures | Rarely used contacts can be important. Newly formed neurons with few initial connections may be particularly vulnerable to loss. |
| Unequal numbers of checks | Does each population check allow a single opportunity for a new neuron to form across the network or several? The risk of death is evaluated separately for many neurons. | With a single global check for the [formation of a neuron](Autonomous-Neural-Network-Specification-v0.1.md#population-dynamics) $`\mathbb E[G_t]=p^{\mathrm{new}}`$, whereas $`\mathbb E[L_t]=\sum_i p_i^{\mathrm{death}}`$ for the neurons checked. The sum may exceed growth. |
| Selectivity and content | Content marker, time window, intervention on the suspected return path and controls under [Section 6.1](Autonomous-Neural-Network-Specification-v0.1.md#reprocessing) | The same mean activity is consistent with many different contents and return paths. |
| Protection and growth | Possible protection of strong positive edges, a limited maturation period or local growth conditions | Each addition changes the hypothesis under test. Benefits can be assessed against the simpler core. |
| Motivation and social environment | Environments with traceable consequences of actions, sufficient shared signals for teaching and learning, observation of spontaneously emerging goals | Without suitable consequences even complex internal activity may lack a discernible link to the world. |
| Protocol and encoding | Version, payload fields, channel mapping, field boundaries, technical encoding of neutral and effective values, detection of failed channels | Comparable experiences should engage comparable activation patterns despite device changes or data compression. |
| Operation and deadlines | Pulse duration, time windows and synchronization, write conflicts, buffering, read intervals, mappings after death, runtime and memory limits | The same data stream can generate different Hebbian pairs and feedback depending on timing. |
| Developmental environment | Digital task or physical body, feedback from sensors and partners, delays and disturbances | Only observable action consequences linked closely enough in time can reliably contribute to development. |

<a name="experiments"></a>

### 9.2 Experiments and comparison conditions

All experiments below are proposals. Comparable initial states, multiple random seeds and separate learning and test episodes help isolate effects. Learning remains active during evaluation unless the experiment specifies non-plastic mode or another intervention in learning. Before starting, specify how to recognize remembered content, an action or a presumed goal. Measurement itself must not supply the solution to the network.

<a name="hebbian-comparison"></a>

#### Comparing the three Hebbian variants

| Variant | Simultaneous Hebbian contribution and candidates for formation | Directed contribution |
|---|---|---|
| **A · Coactivity only at the start** | All active pairs in the starting pattern. An internal pairing may count at the next start if still present there. | Sender at the start, receiver in the internal response. |
| **B · Coactivity at the start and in the response (reference)** | All active pairs at the start and in the internal response. A pair carried over unchanged counts again at the next start. | As in A. |
| **C · Filtered starting coactivity (optional)** | All pairs at the initial start, then only newly added pairs at each start. The internal response counts in full. Mapping follows neuron IDs through population changes. [Filter equation and learning rule](Autonomous-Neural-Network-Specification-v0.1.md#coactivity-filter) | As in A. |

For variant A the Hebbian increment is $`\Delta^+_{ij}(t)=\eta_{\mathrm{sim}}x_i(t)x_j(t)+\eta_{\mathrm{seq}}x_i^{\mathrm{int}}(t+1)x_j(t)`$.

All three variants begin with the same six state variables, channel assignments and technical parameters. For each experimental condition they receive the same scheduled inputs and the same random numbers per tick, neuron ID or edge pair and type of check. The additional formation option in [Section 4.5](Autonomous-Neural-Network-Specification-v0.1.md#temporal-succession) stays off for this comparison. The three variants differ in when they count coactivity. All use the global inhibition rule from [Section 4.1](Autonomous-Neural-Network-Specification-v0.1.md#hebbian-rule). Short replays of recorded transitions isolate arithmetic differences. During free runs activity and structure may diverge despite identical random numbers once probabilities change.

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
| Regulation and long-term stability | Record weight distributions, fractions at both clipping limits, activity and bias trajectories, frequency and magnitude of global inhibition, edge deletion, connection density, neuron formation and death over equal run lengths. |
| Adaptability | After changing action consequences, measure how quickly the new relationship becomes usable and how much earlier knowledge remains accessible. |
| Computational and memory costs | With the same initial population and workload, compare runtime per tick, achieved throughput and peak memory. For C also measure identity matching and temporary data. If network densities diverge, report the respective numbers of active neurons and existing edges as well. |

Comparing B with C at equal rates and at matched mean strengthening can reveal a possible benefit of filtering. A versus B tests the contribution of immediate response coactivity with full counting at the start. Only reproducible benefits on independent test tasks could justify the additional complexity of C.

**Additional control for contact formation.** To separate the contribution of coactivity to contact formation from its contribution to strengthening, set $`\eta_{\mathrm{sim}}=0`$ in a separate experiment. As in B, coactivity at the start and in the response determines which missing contacts qualify for formation. Existing contacts receive Hebbian strengthening exclusively from the temporally directed relationship.

<a name="succession-test"></a>

#### Controlled comparison of directed contact formation

**Calculation check.** Compare variant B with and without the [experimental option](Autonomous-Neural-Network-Specification-v0.1.md#temporal-succession). Start each case with the same two unconnected neurons, allow both directions, admit all candidates and suspend deletion and population changes. The prescribed transitions are test data for integration. The right-hand side always denotes the internal response before the write.

| Start → response in A, B order | New contacts in variant B | New contacts with option |
|---|---|---|
| 10 → 01 | none | A → B only |
| 01 → 10 | none | B → A only |
| 10 → 11 | both directions | both directions, once each |
| 10 → 00, then write 01 externally | none | none |

For an existing edge A → B the transition $`10\to01`$ must yield the same directed learning increment in both conditions. For $`10\to11\to01`$ also check the weight difference from [Section 4.5](Autonomous-Neural-Network-Specification-v0.1.md#temporal-succession) before clipping.

**Functional test.** In free runs pair the initial states, permitted contacts, inputs, schedules and random numbers as in the A/B/C comparison. Use separate episodes with directed, reversed and temporally shuffled sequences at equal individual frequencies. Separate episodes with a pause without the target stimulus and log all sampled transitions, including those during pauses. Uninterrupted repetition of A, B, A, B also includes B → A. Analyze external order, internal successive hits and simultaneous overlap separately.

**Decision criterion.** Prespecify how to recognize response B, the target hit rate, the tolerable false alarm rate and the number of learning episodes available. In independent test episodes present A alone and measure B in the immediately following internal response before any further write. Count B after a prespecified mismatched cue as a false alarm. Swap the roles of A and B in the reverse condition. The hypothesis gains support if the extra rule reliably reduces the number of learning episodes needed to reach the target hit rate across multiple random seeds while meeting the false alarm limit. Report runs that fail to reach the target separately and account for them in the analysis. Report uncertainty in paired differences and the hit rate after a delay. Also record time to first edge, directional weight difference, false associations, density, edge losses and computational cost. A control with a comparable number of randomly selected eligible new contacts tests how much the increase in density alone explains. An earlier contact without reliably better prediction at a tolerable false alarm rate does not support the benefit hypothesis.

<a name="camera-failure"></a>

#### Spatial orientation after camera failure

**Baseline and failure.** As the network learns to reach the clock ([Section 8.9](Potential-Emergent-Properties-v0.1.md#sensory-substitution)), vary the positions of the board and clock independently. Switch the open side without changing the sound. Does the hand move toward the visible opening before first contact?

Test initially identical copies before failure, immediately afterward and after equal periods of exploration. Include unfamiliar layouts. Measure how far the hand travels and how often it reaches the clock within a fixed time limit. Count hard impacts against the board separately from light exploratory touches. In some trials, reposition the hand after it feels the edge. Can it take the detour without searching again?

**Comparison conditions.** Keep the camera active in one run. Simulate failure by omitting only image data, keeping all adapter addresses fixed. Record losses of addressed neurons separately. Use valid all-zero frames as a technical control. Compare three copies after failure.

- The first explores freely. Its movements influence subsequent tactile, acoustic and proprioceptive feedback.
- The second receives a recording of the first copy's feedback regardless of its own movements. The two copies use independent random number streams.
- The third also explores freely, but in non-plastic mode. Only in this copy do the weights, connectivity, biases, each neuron's running mean activity and the neuron population remain fixed during exploration. Neural activity itself continues to evolve.

**Evaluation.** All three then control the arm without images and receive feedback from their own movements. Report performance retained immediately after failure separately from later gains. If the first copy reliably recovers some lost ability even in unfamiliar layouts and improves more than both controls, this would support compensatory learning through active exploration. How much of the gain disappears when tactile, acoustic or proprioceptive feedback is briefly withheld in separate tests?

**Additional control.** At each measurement point, also test all three copies in brief, separate runs in non-plastic mode. Start from each copy's state at that point and hold the same quantities fixed as for the third copy during exploration. Activity and feedback continue. This isolates the performance attained so far from any further learning during the test. The regular trials with ongoing learning remain unchanged.

**Internal reorganization.** Before failure, identify a group whose brief perturbation impairs the use of visible edges to guide hand movement. Exclude neurons the adapter reads from or writes to. Before permanent failure, briefly withhold image data in a separate run. As the hand feels for the edge, compare hand movements with and without a brief perturbation of the same group. Repeat this test on the same surviving neurons immediately after failure and again after exploration. If the effect on hand movement increases more than in a comparison group of equal size and similar connectivity, this would suggest a change in the group's functional contribution. A measurable contribution to orientation by touch before failure would suggest an existing multimodal function. A subsequent increase could indicate that this function has grown stronger. A contribution first detected after exploration would suggest that the group has acquired a new role. Changes in connections and weights alone cannot establish a change in function.

<a name="mode-comparison"></a>

#### Reprocessing and learning in the five operating modes

**Experimental setup.** A network using reference variant B learns the shape of a bird and the stripe pattern of a zebra separately. Compare non-plastic mode with each of the four plastic modes in turn. For each comparison, start two copies of the same developed network in the same state. Run one in non-plastic mode and the other in the selected plastic mode, with either full plasticity, a fixed neuron population, growth only or loss only ([Section 5.4](Autonomous-Neural-Network-Specification-v0.1.md#operating-modes)). Provide the same cues without showing the combination. Pair random draws as in the comparison of Hebbian variants. Define in advance how to recognize the combination of both features. Across repeated trials, check whether it occurs for the first time in the recorded history of the network. Assess its suitability for a task separately.

**Response generation and adapter output.** Include periods without new input in all five modes. Record the sampled response of each neuron alive at the start of the tick. When output is due, verify that after integration the adapter reads the response bits of the assigned surviving neurons before writing valid input bits. In a separate test, supply the opposite bit as input at a shared read/write address. In the example from Section 7.3, record a valid neutral output (`00`), an effective command and a channel failure separately.

**Plasticity and neuron population.** In all four plastic modes, check changes in weights, activity averages, biases and contacts against Section 5.3. Count neuron formation and death separately. With a fixed population both $`G_t`$ and $`L_t`$ must be zero. In growth-only mode, the requirement is $`L_t=0`$ and in loss-only mode it is $`G_t=0`$. Verify that enabled checks run when scheduled even if the neuron count stays the same.

**Processing without plasticity.** On every non-plastic tick, verify that $`W`$, $`M`$, $`B`$, $`\bar X`$ and $`N`$ remain unchanged. Track activity $`X`$, valid inputs and scheduled outputs. The switch itself must leave all six quantities unchanged. In separate runs, switch back to each of the four plastic modes and recompute the first Hebbian increments from the current starting pattern and the new response. Skipped changes must never be applied retroactively.

**Revisiting the content.** When the combination arises internally, use the [controls in Section 6.1](Autonomous-Neural-Network-Specification-v0.1.md#reprocessing) in both runs of each comparison to test whether its content influences a later response without another cue. Briefly interrupt signal transmission along the suspected return path without altering stored weights. Use an equally strong off-path perturbation as a control. If this specific content is lost reliably more often after targeted interruption than after the control perturbation in non-plastic mode, that supports causal reprocessing without concurrent learning.

**Later recall.** For each comparison, test both copies and a control copy taken from the state before the episode in separate non-plastic runs. For this test only, start all three copies with neural activity set to zero and input buffers cleared. Give all three copies the same matching partial cue in the same environment. Repeat the test with partial cues of comparable strength that are unrelated to the combination. Check whether the copy that continued to learn recalls the combination reliably more often than the other two. An advantage specific to the matching cue would suggest a new learning trace. A similar increase with the control cues could also reflect a general change in excitability. A single recurrence could also arise from fresh recombination of previously learned patterns. The experiment tests the functional condition of the [identity thesis](Potential-Emergent-Properties-v0.1.md#consciousness). Whether the network subjectively experiences its own thoughts remains open to an outside observer.

<a name="experimental-questions"></a>

#### Experimental questions

| Question | Experiment and informative observation |
|---|---|
| How does the regulatory loop work? | Compare the full core with runs separately disabling the global inhibitory decrement, bias rule or edge deletion. Track activity, bias distribution, fraction of negative edges, deletions, neuron formation and loss. Check whether inhibition events actually precede weight decline, degree loss and changed death risk. |
| Does the network learn durable, selective associations? | Repeatedly pair image and sound, then present just one. Compare hit rates for complete, incomplete and recombined stimuli against unpaired controls. Measure recall separately after distraction and after a longer interval. |
| Does integration before feedback matter? | Compare identically initialized runs using the specified order and a deliberately delayed update. Measure the influence of the just-integrated transition on the next processing step and on longer-term pattern persistence. |
| Does structured thought occur without external input? | After learning, suspend all external writes and keep the neural clock running. Test whether known paths reactivate selectively and new usable sequences emerge. Compare with random networks of similar activity rates and with interrupted return paths. |
| Can the network act and pause under continuous readout? | With the actuator enabled, log each tick, frame content, time and actual device event. Test forced neutral values, valid commands, missing frames and disconnection separately. Then examine freely learned sequences. Does a network capable of action stay internally active during valid neutral output and subsequently switch to effective output on its own? |
| Can impulse control be learned? | Present the same trigger in two previously experienced contexts. Compare the prepared pattern, transition to neutral or effective output and subsequent execution. Briefly disrupt the suspected return path or inhibitory influence, using an equally strong off-path disturbance as a control. This tests a functional contribution to restraint. Subjective experience remains open. |
| Does preparation without action support later choice? | With equal input and continuous readout, test whether different learned actions, anticipated consequences or word sequences can be identified internally during neutral ticks. Interrupt one path only during preparation in comparison runs. A specific change in later choice or utterance would be more informative than prolonged silence. |
| Can an error be resolved? | First present A → B, then consistently present A → C. Test predictions and behavior on held-out examples. A condition with purely internal repetition shows when reprocessing favors self-confirmation. |
| Does knowledge survive loss of the episode? | In a controlled comparison remove the direct stove-to-pain connection. Then test familiar and novel heat sources. Add a comparison that also interrupts the indirect path through heat. This separates local edge loss from functional loss of knowledge. Before and after the intervention, test separately whether the network can reconstruct the original episode in detail and whether it can still use the general relationship. |
| Does the network compress experiences into usable knowledge? | Present many simulated heat sources both hot and cool. Vary colors and locations independently of temperature. First test recall of scene details and recognition of danger. After further experiences, check which episode-specific connections have disappeared and which details can still be recalled. For familiar and novel objects, measure hits when hot and false alarms after cooling separately. Declining detail recall with preserved discrimination would support [information compression](Potential-Emergent-Properties-v0.1.md#information-compression). Evaluate transfer to novel objects separately. Test whether briefly disrupting the same path impairs discrimination across several heat sources more than an equally strong disruption outside that path. |
| Do temporal understanding, reasoning and creativity emerge? | Present new combinations of known events, reversed orders and altered intervals. Then ask for predictions of unseen sequences or solutions requiring new combinations. Assess novelty, accuracy and suitability separately. |
| Do personality, will and planning emerge? | Let copies of the same initial network develop in different environments. Test stable preferences in a shared situation. Block a habitual route and observe whether the network finds alternative actions toward the same goal. |
| Can networks transmit knowledge socially? | Let identically initialized young networks develop in human, purely digital or mixed social settings. Test signals and transferred skills on new tasks. A further generation without the original teacher separates short-term imitation from lasting tradition. |
| Does the learning system save resources? | At comparable performance, compare dense and sparse implementations as well as the “Fully plastic” and “Growth only” modes. Both modes allow neurogenesis. Only the first allows neuronal death. Connections can be pruned in both. Include peak and sustained memory, compute time, edge changes and costs during periods without input. |
| What can be observed about consciousness? | Use the controls in [Section 6.1](Autonomous-Neural-Network-Specification-v0.1.md#reprocessing) to test whether the network causally reprocesses the content of its own integrated response and whether subsequent action depends on it. A positive result would support the functional conditions of the identity thesis. This test leaves the subjective perspective unresolved. |
| Do activity and size remain functional in the long term? | Run long trials at rest and under changing demands across multiple random seeds. Measure fractions of time in silence or saturation, distribution of return times, density, numbers of neurons formed and lost per interval, population trajectory and retained performance. A steady mean activity can conceal endless repetition of a single loop. |
| Does the encoding support generalization? | Use overlapping patterns A and B and variants with new features. For the control encoding, randomly permute bit positions separately for each stimulus and keep that mapping fixed across repetitions. This preserves the number of active bits per stimulus. Verify that pattern overlap no longer systematically reflects similarity between stimuli. Compare partial cue recall and transfer to untrained combinations across the two encodings. Check whether identical IDs reach the same edges. |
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
| Do internal sequences persist during input, and how do new data interact with them? | Trigger a familiar internal sequence and supply matching, contradictory or temporally shuffled cues at equal data rates. Track continuation on neurons free of external writes. Compare four conditions from the same starting state. Run one trial with the cue and one without it while the internal return path is intact. Repeat both trials with the path interrupted. Does the combined effect of the cue and the return path on the internally sampled response and the subsequent solution differ from the sum of their individual effects? |
| Does an internal representation develop beyond the payload fields? | Introduce the same relationship through an image and through touch. Test transfer to new examples. Check whether a pattern outside the channel addresses predicts the relationship independently of raw bits and modality. Brief disruption should impair transfer. Use channel values and equally sized uninvolved groups as controls. |
| What does growth enable with an unchanged interface? | With identical payload width, channel assignments, environment and time budget compare the “Growth only” and “Fixed neuron population” modes. Neuronal death remains disabled in both modes. Introduce another task and measure new performance, retention of earlier skills and contributions of newly formed neurons. Record failures and reassignments separately. More neurons alone do not demonstrate increased capability. |
| How do spontaneous commands and neutral states develop? | Before and during learning compare the draws of two fixed IDs before the population check with the mean conditional neutral probability. Separately compare valid readouts of that pair after the check with the prediction conditional on their survival and readout. Log failures and reassignments separately. Neither counts as a neutral frame. Include a control with fixed endpoints. With a functioning actuator measure waiting, execution and adaptation to changed consequences in familiar and novel contexts. Permanent neutrality alone cannot show flexible control. |
| What is the effect of limited contact capacity? | Keep permitted edges, starting states and parameters identical and vary only the density denominator. Measure global density, occupied fraction of permissible contacts, numbers of neurons formed and lost, and performance across runs. Test single survivors, zero capacity and complete extinction as boundary cases. |
| How do global inhibition and constant multiplicative decay differ? | Start with identical positive initial weights, masks, biases, inputs, Hebbian rates and check schedules. The comparison arm uses $`\widetilde w_{ij}=\mathrm{clip}_{[-1,1]}\bigl((1-\lambda)w_{ij}(t)+\Delta^+_{ij}(t)\bigr)`$ with $`0<\lambda<1`$. The reference arm uses the combined update with global decrement $`J_tH_t`$. Calibrate against the expected mean initial decrement before clipping. Match the two values only if a permissible decay factor allows it. Document any remaining differences. Use separate reproducible random streams for activation and structural checks. Compare weight distributions, sign changes, edge and neuron losses, activity and recall of rare associations. |
| Does integration capture internal pairs before a contradictory write? | Repeat the three-neuron case in [Section 4.1](Autonomous-Neural-Network-Specification-v0.1.md#hebbian-rule) with existing B ↔ C edges, first without and then with a subsequent write of zero to C. In variants B and C expect one simultaneous increment per direction before the write. Variant A produces none in that transition. Log the directed increment from neuron A, the shared inhibition draw and the final weight separately. |
| Can pairs active only internally form new contacts? | Leave neurons B and C in the three-neuron example initially unconnected and allow both contact directions. Elicit a shared internal response. Check candidates, new mask entries and initial weights, including a case with only one direction allowed. Then use free runs without new input to measure how often previously separate patterns form a lasting contact and a later partial cue reactivates the other pattern. |
| Does carrying a pair over count differently from a new draw? | Without structural changes carry an integrated active pair over unchanged, overwrite it with identical bits or create it for the first time by writing. The start indicators for these three cases must all be one in A and B and zero, zero and one in C. If both endpoints are sampled active together in the new response, B and C receive a simultaneous response contribution in each case. A omits this term on the current tick. Log directed and simultaneous contributions separately. After renumbering or the death of other neurons, repeat the carryover test with two surviving neurons. A pair that includes a newly formed neuron cannot carry over from the preceding response. If both neurons are active at the start of the first tick after the population change, variant C counts the pair exactly once toward the starting contribution. |
| Does learning without input alter recall, creativity and autonomous processing? | First teach separate image, sound or movement patterns. Then suspend the input channels. For each Hebbian variant, run two copies from the same learned state for the same duration with paired random draws. One copy continues to learn while the control copy operates in non-plastic mode during this phase. Both can still generate responses, reprocess them through internal feedback and produce output through the adapter. Measure newly formed internal links, subsequent partial cue recall and solutions to unseen combination tasks. Compare A, B and C with one another and each with its corresponding control copy. Analyze novelty, practical suitability, false associations and duration of self-reinforcing loops separately. |
| How does additional response coactivity affect regulation? | For A, B and C under both learning rate conditions and multiple random seeds, record connection density, activity, number and magnitude of global inhibition events, deletions, neuron formation and loss. Separate the immediate extra weight increment from later effects on activity and inhibition rate. Check when diversity and recall persist and when saturation, rigid loops or population loss occur. |

An initial experiment should demonstrate memory formation, subsequent adaptability and sufficient diversity of activity together. A system that saturates every weight can appear stable while barely learning new distinctions. One that continually produces new patterns may just as easily lose every acquired relationship. A meaningful result would be a network that still uses a learned relationship after a long pause and selectively adjusts its action following a change in experience.

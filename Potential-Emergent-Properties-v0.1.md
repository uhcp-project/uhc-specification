# Universal Human Cognition (UHC) – Potential Emergent Properties

**Autonomous Neural Network · Version 0.1 · 13 December 2026 · Research draft**

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

> This document, including its Mermaid diagrams, is licensed under [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/).
>
> Attribution · **Universal Human Cognition Project (UHCP)** · [Full license text](LICENSES/CC-BY-SA-4.0.txt)

**Recommended citation**

> Universal Human Cognition Project (UHCP). (2026). *Universal Human Cognition (UHC) – Potential Emergent Properties* (Version 0.1). CC BY-SA 4.0.

[Theoretical and Mathematical Specification](Autonomous-Neural-Network-Specification-v0.1.md) · [Experimental Framework](Experimental-Framework-v0.1.md)

<a name="emergence"></a>

## 8. Potential emergent properties

Past experiences shape the network's connections and influence how it responds to its environment. Its actions can in turn change what it perceives and learns next. What abilities might emerge from this interplay as the network develops?

The following properties are **empirically unconfirmed hypotheses for this network**. Each concerns the link between a specified rule and a possible capability. A change to a connection is measurable. Evidence that it carries a memory might come from a partial cue making an earlier experience useful in a new context. Subjective experience also involves a philosophical interpretation.

The same network can generate its own responses, reprocess them and convey them through the adapter in all [five operating modes](Autonomous-Neural-Network-Specification-v0.1.md#operating-modes). In the four plastic modes it can acquire and consolidate new relationships. In fully plastic mode neurons can form and die. With a fixed neuron population neither occurs. In growth-only mode neurons can be added but cannot die. In loss-only mode neurons can die but cannot be added. In non-plastic mode the neuron population, connectivity, weights, biases and the moving activity averages of individual neurons all remain fixed. This makes it possible to distinguish abilities it can exercise with its existing structure from those that require further learning.

**Contents**

- [8.1 · Perception and memory](#perception) · [8.2 · Personality and attention](#personality) · [8.3 · Consciousness and self-reference](#consciousness)
- [8.4 · Volition and action](#volition) · [8.5 · Knowledge and time](#knowledge) · [8.6 · Language and culture](#culture)
- [8.7 · Properties of the whole system](#whole-system) · [8.8 · Information compression](#information-compression) · [8.9 · Sensory substitution and reorganization](#sensory-substitution)

<a name="perception"></a>

### 8.1 Perception, meaning and memory

Looking at a picture can bring back memories. Past experiences might also influence where we look first.

**Perception.** When one observer first notices the façade and another the dog in the same picture, the image bits initially written are identical. Different return paths, weights and biases then alter where activity spreads. Earlier experiences with buildings or animals might thus shape individual perception. Gaze or action sequences could reveal the difference under comparable readout mappings, image data and current contexts.

**Pattern recognition.** Recognizing a familiar voice means responding similarly to different recordings of the same person. Overlapping bit positions may engage the same edges and, through learning, bind other variable subpatterns to a shared path. With experience, an incomplete signal might suffice for retrieval. Recognition must generalize to new recordings and discriminate another voice. Repeating exactly the same bits tests only reproducibility.

**Multimodal understanding.** A sound can create an expectation of *what will be seen*. Stable channel assignments and overlapping time windows permit Hebbian connections between patterns involved in sound and vision. With staggered input, an active internal trace of the first stimulus may allow the combined response to strengthen additional directed relationships. Cross-modal transfer with one channel withheld is a stronger test than simultaneous activation. Shared background or fixed packet order may explain apparent transfer.

**Association.** A new association can arise even without external pairing. When two memory fragments first become active together in an internal response, contacts between them may form before the next stimulus. Recurring temporal sequences can strengthen existing directed pathways. If the link is effective, a partial cue can later raise the probability of an appropriate successor pattern. How reliably such an association describes the world also depends on the counterexamples the network encounters.

**Meaning.** What “apple” means to a network could arise from relationships with shape, color, taste, grasping and social use of the word. A word would have functional meaning if it prompted appropriate expectations and actions in a different context. New experiences or a change in current context can shift which relationships dominate. This example illustrates distributed representations in which a concept may involve many neurons.

**Memory.** Retained connectivity and weights provide a basis for earlier events to have later effects. Groups repeatedly active together or in succession can develop more robust paths given sufficient strengthening. A partial cue may then trigger a learned sequence even after a long pause. Bias also preserves a trace of past activity rates. The reliability of recall for specific content must be assessed after intervening experiences.

**Experience.** An experience is the lasting change in neural structure or excitability resulting from a particular processing step. If a voice and face first elicit an internal response and the father then replies, each transition may shape different relationships. Two networks integrate the same stimulus into different histories. Applying the learning rule guarantees neither a durably retrievable trace nor a correct interpretation of the event.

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

**Displacement from focus.** A result can remain integrated even while contributing little to the next response. A competing pattern, local inhibition or a shifted bias can temporarily make feedback unlikely. Later reactivation by a partial cue would suggest surviving traces. No edge deletion is required for this loss of focus, which distinguishes it from structural forgetting.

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

The memory of the dog might stir up fear, which in turn could shape what the viewer thinks about next. When does the viewer also become aware of the fear itself? This distinction lies at the heart of the identity thesis in [Chapter 1](Autonomous-Neural-Network-Specification-v0.1.md#intuition).

**Consciousness and subjective experience.** Under the identity thesis, a minimal conscious episode consists in the network actually reprocessing the content of its own already integrated response through a causal path. In this way the nature of its own response becomes functionally accessible to the system. Feedback probability describes a frequency under comparable conditions. High probability alone does not constitute an episode. According to the thesis, an episode begins when the network actually takes up its own response again. A complex response sustained through extended feedback might constitute a more differentiated experience. Loop duration and structure could be measured. Its subjective quality remains open to an outside observer.

**Experiencing one's own thoughts.** Even in non-plastic mode, the memory of the dog might evoke fear. If the network revisits that fear and relates it to an earlier encounter, its own response becomes the subject of processing. Under the identity thesis, the network could experience the fear in that moment without forming a new lasting memory of the episode. It might likewise experience and develop a thought of its own even if it cannot recall that thought later.

**Unconscious processing and the subconscious.** For an individual episode the theory asks whether the integrated response is actually reprocessed. Even if it is not, a Hebbian trace and a bias change in any of the four plastic modes may still influence a later choice. Low feedback probability increases the fraction of responses that are never revisited within the observation window. A rare feedback event that actually occurs still meets the theoretical definition of a minimally conscious episode. If a later experience connects the trace to stronger pathways, the earlier result may become an object of reprocessing for the first time. Experiments can test this functional change while subjective experience remains open.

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

**Independent initiation of action.** A familiar internal cue can activate a directed path to readout positions. If the code for a step to the left is present at a scheduled readout after several neutral ticks, the device executes it. An action can thus begin without a new input pulse or prompt. For acquired initiative the action must repeatedly fit the internally evoked context. Unpredictable commands from an untrained network are an important comparison. An internal representation could become an action this way even if it does not itself map to an adapter movement field. Later execution after an initially neutral preparation phase can test this possibility.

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

**Creativity.** Internal activity can bring parts of different experiences into play simultaneously. The first shared internal response may already connect previously separate parts synaptically. Later recurrence could develop the combination further. A combination never previously experienced might thus become useful for a new task. Test both novelty relative to developmental history and suitability in the new context. The rarity of a random pattern alone establishes neither its novelty in light of the network's developmental history nor its suitability for a task. A concrete test might allow two separately learned movement or sound sequences to be combined so that only their novel composition solves an unfamiliar problem.

**Creativity without further learning.** Having learned the shape of a bird and the stripe pattern of a zebra separately, the network might imagine a bird with zebra stripes for the first time in non-plastic mode. In this sense, the novel combination of two learned patterns would itself be creative. Its usefulness can be assessed separately. Feedback could allow the network to develop the image further. Once the activity subsides, no new structural trace of this episode remains. The same combination might arise again later. If the network returns to any of the four plastic modes while the image is still active, further learning could consolidate the association.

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

**Self-organization.** Local strengthening, global inhibition and rules for edges and population can change the architecture during operation. Different developmental histories might produce distinct, functionally useful structures. It follows directly from the rules that both connection density and neuron count can change. Whether organized structures emerge that can support new tasks is an empirical question.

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

**Autonomy.** Without continuous human requests the network can recombine activity, integrate responses and initiate new experiences through effective commands. The adapter reads these commands from the already integrated internal response $`X_{t+1}^{\mathrm{int}}`$. In the four plastic modes, what the network learns next also depends on its own trajectory. The mathematical capacity to keep running is clearly defined. Meaningful independent action must still be demonstrated in an interactive environment.

**Acting in all five modes.** If the network imagines the bird with zebra stripes, it might describe it through a speech channel even without a new external stimulus. This could happen even in non-plastic mode if the network has already learned the necessary language patterns. Whether the network expresses the idea and whether it consolidates it through learning are separate questions.

**Self-monitoring.** A network might link previous outputs to their consequences so that a failed sequence triggers a new response. Bias and structural rules monitor activity and connectivity in a narrowly defined sense. Generalizable self-assessment would additionally require behavior that responds specifically to the network's own errors and remains useful in a new context.

**Self-optimization.** Repeated recombination and integration might allow a network to correct some of its own unreliable processing paths. A functional improvement would mean more reliable results with similar means or retention of a capability at lower resource cost. The same rules can also entrench errors and inefficient loops, so improvement may fail to occur. Self-modification in the core concerns neural structure. Changing program code is outside the learning rule.

**Lifelong individual development.** Every internal and external experience can alter the conditions under which the next experience is processed. Actions selected or randomly triggered by the network also change which stimuli it encounters later. The rules apply throughout operation. Long-term studies with changing tasks must test whether the system can acquire new knowledge while retaining earlier knowledge.

<a name="information-compression"></a>

### 8.8 Information compression

The child in the [stove example in Chapter 1](Autonomous-Neural-Network-Specification-v0.1.md#intuition) may have forgotten the pot's color or when the bathwater was too hot, yet still judge whether the stove is too hot to touch after cooking. Experiences with stoves, hot water and other heat sources might give rise to a shared expectation.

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

A network has learned to reach a ringing alarm clock with a robotic arm. When a board blocks the way, the network uses the camera image to decide which way to move the hand around the board. Now the camera fails. The sound still gives the network a bearing on the clock. But how might it find the edge of the board?

Without valid image data, the adapter writes neither zeros nor the last image to the camera addresses. Unless another channel writes there, each surviving neuron at those addresses carries its internal response bit into the next tick. A valid bit `0` makes the addressed neuron inactive at the start of that tick ([Section 7.4](Autonomous-Neural-Network-Specification-v0.1.md#streams)).

**Active sensorimotor exploration.** If the location of the edge is uncertain, the network might slide the hand along the board until contact ends. Proprioceptive feedback about joint positions and arm movements could then help it locate the hand and guide the next movement.

**Sensory substitution.** The network might develop an alternative spatial representation by combining the direction of the sound with the position of the edge it feels. It could then withdraw the hand and guide it around the edge from a different starting position without tracing the entire board again. Hearing, touch and proprioception would then share part of the task previously performed through vision.

**Compensatory learning.** At first the network might have to feel for the edge on every attempt. If similar exploratory movements repeatedly activate the same neurons together, the Hebbian rule can strengthen their connections. Over time, brief contact might suffice to adjust the hand movement to the position of the board. Evidence for compensatory learning would be a gradual improvement in avoiding the board compared with performance immediately after failure.

**Functional neural reorganization.** The model has a single neuron type and assigns no neuron permanently to a sensory modality. Synaptic and structural plasticity allow connections to form, change in strength or disappear. This could shift a group's [acquired specialization](#specialization). Neurons that once mainly processed visual contours might now help track the hand's position as it explores by touch. The adapter's mapping of external data remains unchanged. Tactile signals could reach the group through internal connections without any automatic reassignment of camera addresses.

**Functional fault tolerance following sensory interface failure.** Existing pathways might preserve some spatial abilities, while learning might restore others. Reliably reaching the clock again would illustrate functional compensation for the loss of vision without restoring sight. The camera would still supply no image, so a change in the clock's color alone would go unnoticed.

All five capabilities remain **empirically unconfirmed hypotheses about emergence**. The [comparative experiment in Section 9.2](Experimental-Framework-v0.1.md#camera-failure) could test whether they emerge under the existing rules.

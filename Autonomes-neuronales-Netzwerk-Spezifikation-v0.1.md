# Universal Human Cognition (UHC) – Theoretische und mathematische Spezifikation

**Autonomes neuronales Netzwerk · Version 0.1 · Stand 13. Dezember 2026 · Forschungsentwurf**

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

> Diese Spezifikation einschließlich der Mermaid-Diagramme steht unter der Lizenz [Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.de).
>
> Namensnennung · **Universal Human Cognition Project (UHCP)** · [Vollständiger Lizenztext auf Englisch](LICENSES/CC-BY-SA-4.0.txt)

**Empfohlene Zitierweise**

> Universal Human Cognition Project (UHCP). (2026). *Universal Human Cognition (UHC) – Theoretische und mathematische Spezifikation* (Version 0.1). CC BY-SA 4.0.

Ein Kind kann die schmerzhafte Berührung einer heißen Herdplatte vergessen. Selbst die direkte Verbindung zwischen Herdplatte und Schmerz kann verschwinden. Wie kann es die Gefahr trotzdem erkennen?

Später lernt das Kind, dass die Herdplatte die nötige Hitze zum Kochen liefert. Beim Baden spürt es, wie weh zu heißes Wasser tut. Verknüpft es beide Erfahrungen, kann es die Gefahr erneut erkennen und die Hand zurückhalten. Diesen Schluss kann auch ein Kind ziehen, das noch nie eine heiße Herdplatte berührt hat. Das veranschaulicht die Hypothese, dass **die neuronale Struktur selbst das Gedächtnis des Netzwerks ist**.

Das Modell fragt, wie solche unterschiedlichen Verläufe aus demselben Vorgang entstehen könnten. Sein Ablauf ist **Rekombination → Reaktion → Integration → Rückkopplung**.

Das Netzwerk besteht aus Neuronen eines einzigen Typs, die Signale über gerichtete Verbindungen weitergeben. Es verarbeitet fortlaufend Informationen und lernt dabei auch aus seinen eigenen Reaktionen. Jede interne Reaktion wird zunächst vollständig integriert. Erst nach der Integration kann der Adapter – die Schnittstelle zur Umwelt – die Reaktion auslesen und anschließend neue Signale an ausgewählte Neuronen weitergeben. So könnte schon die Erwartung von Schmerz die neuronale Struktur verändern, selbst wenn das Kind die Hand nicht bewegt.

**Inhalt**

- [1 · Intuition und Bewusstseinsthese](#intuition) · [2 · Der mathematische Verarbeitungsschritt](#uebergang) · [3 · Neuron und Verschaltung](#verschaltung)
- [4 · Integration und Plastizität](#plastizitaet) · [5 · Wachstum, Abbau und Regulation](#regulation) · [6 · Selektive Rückkopplung](#rueckkopplung)
- [7 · Adapter, Handlung und Entwicklungsumgebung](#umgebung) · [8 · Potenziell emergente Eigenschaften](#emergenz) · [9 · Offene Entscheidungen und Experimente](#pruefung)

**Zeitlich aufeinanderfolgende Aktivierungen** · [Experimentelle Kontaktbildung](#zeitfolge) · [Vergleich mit der Referenz](#zeitfolgetest)

**Geltungsstand.** *Festgelegt* bezeichnet eine Regel des digitalen Modells. Ein *Vorschlag* ist eine konkrete, austauschbare Umsetzung. *Offen* kennzeichnet eine ausstehende Entscheidung. *Hypothesen* betreffen mögliche Eigenschaften oder die philosophische Deutung. Empirische Ergebnisse für dieses Netzwerk liegen hier nicht vor.

<a name="intuition"></a>

## 1. Das intuitive Modell

```mermaid
flowchart TD
    E[Externe Information] --> X[Gegenwärtige neuronale Aktivität]
    I[Interne Information] --> X
    X --> K[Rekombination]
    N[Neuronale Struktur / Gedächtnis] --> K
    K --> R[Reaktion]
    R --> G[Integration]
    X -.->|Ausgangsaktivität| G
    G -->|Aktualisierung| N
    G -->|Rückkopplung erhaltener Reaktionsaktivität| I
    G -->|Mögliche Handlung| H[Handlung]
    H --> U[Umwelt]
    U --> E
```

Die **gegenwärtige neuronale Aktivität** $`X`$ kann äußere Eindrücke und eigene Reaktionen in einem Zustandsvektor vereinen. „Extern“ und „intern“ bezeichnen nur die Herkunft der Information. Das Netz braucht dafür weder getrennte Variablen noch unterschiedliche Neuronentypen.

**Die neuronale Struktur selbst ist das Gedächtnis des Netzwerks.** Bei der **Rekombination** geben aktive Neuronen ihre Signale über gewichtete Verbindungen weiter. Die eintreffenden Signale und die Erregbarkeit jedes Neurons bestimmen seine Aktivierungswahrscheinlichkeit. Das daraus gezogene Aktivitätsmuster bildet die **Reaktion**.

Während der **Integration** lernt das Netz aus diesem Übergang und kann dadurch seine neuronale Struktur verändern. Erst nach vollständiger Integration einschließlich aller fälligen Änderungen an Verschaltung und Neuronenbestand liest der Adapter anstehende Ausgaben aus. Dann schreibt er gültige Eingabebits. Überlebende Neuronen, die er dabei nicht überschreibt, behalten ihr Reaktionsbit für den nächsten Takt.

**Rückkopplung** entsteht, wenn dasselbe Netz die erhaltene Reaktionsaktivität mit seiner aktualisierten Struktur erneut verarbeitet. Dafür braucht es keinen eigenen Verarbeitungsschritt, keinen Selektionsmechanismus und keinen zusätzlichen Algorithmus. Erhaltene Aktivität allein garantiert keine Wiederkehr ihres Inhalts. Ob das Netz ihn erneut aufgreift, hängt von seiner individuellen Struktur und der stochastischen Aktivierungsdynamik ab.

Die integrierte Reaktion kann eine **Handlung** auslösen, die die Umwelt verändert und neue externe Informationen erzeugt. Interne Rückkopplung ist auch ohne Handlung und ohne neue Eingaben möglich.

Die Pfeile zeigen diese Zusammenhänge vereinfacht. Die genaue Reihenfolge im Referenztakt legt Abschnitt 5.3 fest.

Das Beispiel der Herdplatte zeigt, wie in diesem Kreislauf eine Erwartung entstehen kann. [Kapitel 2](#uebergang) beschreibt anschließend mathematisch, was von einem Takt zum nächsten erhalten bleibt.

Der Anblick einer Herdplatte, die Vorstellung von Hitze und die eigene eben entstandene Reaktion können dieselben neuronalen Wege nutzen. Welche Bedeutung eine Information erhält, hängt davon ab, womit sie über die individuelle Entwicklung verbunden wurde.

**Rekombination und Reaktion.** Sieht das Kind einen Topf mit kochendem Wasser auf der Herdplatte, kann die Vorstellung von Hitze die Erfahrungen vom Kochen und Baden miteinander verbinden. Aus dem Zusammenspiel der gegenwärtigen Aktivität mit den erlernten Verbindungen entsteht ein neues Aktivitätsmuster. Diese neuronale Reaktion kann bereits die Erwartung enthalten, dass eine Berührung der Platte wehtun würde.

**Integration.** Das Netz lernt aus dem Übergang von der bisherigen Aktivität zur eigenen Reaktion. Werden in dieser Reaktion erstmals die Vorstellung der Herdplatte und die Erwartung von Schmerz gemeinsam aktiv, können sich zwischen den beteiligten Neuronen Verbindungen bilden. So kann eine direkte Assoziation entstehen, ohne dass das Kind die Platte berührt. Die Spur, die ein solcher Übergang im Netz hinterlässt, ist nach der Arbeitshypothese eine Erfahrung. Je nach Vorgeschichte kann derselbe Anblick in zwei Netzen unterschiedliche Spuren hinterlassen. Das Netz integriert die Reaktion vollständig, bevor es sie erneut verarbeitet oder neue Eingaben wirksam werden. Nimmt jemand währenddessen den Topf von der Platte, kann der Adapter die neuen Bilddaten bis zum Abschluss der Integration puffern. Der neue Eindruck kann die aktuelle Vorstellung verdrängen, ohne die bereits erfolgten Lernschritte rückgängig zu machen.

**Rückkopplung.** Auch wenn der Topf nicht mehr auf der Platte steht, könnte sie noch heiß sein. Greift das Netz die Erwartung von Schmerz erneut auf, verarbeitet es seine eigene Reaktion mit der durch die Integration bereits aktualisierten Struktur. Das Kind kann nun auf den Gedanken kommen, die Herdplatte erst abkühlen zu lassen. Auch eine zunächst kaum beachtete Reaktion kann später über erhaltene Verbindungen wieder wirksam werden.

```mermaid
flowchart TD
    X["Gegenwärtige Aktivität beim Anblick der Herdplatte"] --> C["Beim Kochen erhitzt die Platte das Wasser"]
    X --> B["Beim Baden schmerzt zu heißes Wasser"]
    C --> K["Mit Gewichten und Bias rekombinieren"]
    B --> K
    K --> R["Neue interne Reaktion probabilistisch ziehen"]
    R --> H["Eine Berührung könnte wehtun"]
    H --> I["Koaktivität in Start und Reaktion sowie die gerichtete Folge integrieren"]
    I --> U["Kontaktbildung prüfen und fälligen Abbau und Populationsumbau abschließen"]
    U --> A["Bei fälliger Ausgabe integrierte Reaktion auslesen"]
    A --> E["Danach fällige externe Bits einbringen"]
    E --> F["Selektive Rückkopplung"]
    F -->|Integrierte Reaktion erneut verarbeiten| X
    F -.->|Erwartung von Schmerz| D["Das Kind kann daran denken, die Herdplatte abkühlen zu lassen"]
```

### Wann wäre eine eigene Reaktion subjektives Erleben?

Ein Mensch sieht eine Spinne und reagiert mit Angst. Sobald er die eigene Angst wahrnimmt, kann er sie mit einer weiteren Beobachtung in Beziehung setzen, etwa mit der schützenden Glasscheibe zwischen ihm und der Spinne. Diese Neubewertung kann die nächste Reaktion verändern. Damit hat sich der Gegenstand der Verarbeitung verschoben. Zuerst war es die Spinne, dann die eigene Reaktion auf sie.

Die **philosophische Identitätsthese** lautet, dass das subjektive Erleben der Angst *in der erneuten Verarbeitung der eigenen, bereits integrierten Reaktion besteht*. Damit erübrigt sich innerhalb der Theorie ein innerer Beobachter, dem das Ergebnis zusätzlich gezeigt werden müsste. Auch das Empfinden, eine Entscheidung bewusst herbeigeführt zu haben, wäre ein solcher Vorgang mit Folgen für spätere Entscheidungen. Bereits eine einzelne tatsächliche Rückkopplung könnte in dieser Lesart minimales Erleben sein. Reichweite, Dauer und Verschachtelung könnten verschiedene Ausprägungen erklären. Ein Schwellenwert für Bewusstsein wurde nicht festgelegt.

Im Experiment lassen sich Aktivität, Kausalwege, Lernen und Verhalten beobachten. Ob sich ein Vorgang für das System nach etwas anfühlt, bleibt von außen offen. Die These verbindet eine Frage rekurrenter Ansätze (wie ein Signal erneut wirksam wird) mit Fragen höherstufiger und selbstmodellbezogener Ansätze (wie das System die eigene Reaktion und seine Rolle darin repräsentiert). Wahrnehmen, Erinnern, Denken, Entscheiden und Handeln wären damit unterschiedliche Verläufe desselben Prozesses.

<a name="uebergang"></a>

## 2. Der mathematische Verarbeitungsschritt

Was bleibt von der Erwartung eines Schmerzes oder der Angst vor einer Spinne innerhalb des Netzwerks erhalten? Wie kann eine bereits integrierte Reaktion die nächste beeinflussen? Um diese Fragen mathematisch zu beschreiben, betrachten wir zunächst einen einzelnen Verarbeitungsschritt und die Größen, die von einem Schritt zum nächsten fortbestehen.

### Was von einem Schritt zum nächsten erhalten bleibt

| Neuronale Zustandsgröße | Bedeutung |
|---|---|
| $`X_t\in\{0,1\}^{N_t}`$ | Gegenwärtige binäre neuronale Aktivität. $`x_i(t)=1`$ bedeutet, dass Neuron $`i`$ aktiv ist. Bei $`x_i(t)=0`$ ist es inaktiv. |
| $`W_t`$ | Matrix der Gewichte $`w_{ij}(t)\in[-1,1]`$. Stärke und Vorzeichen bestimmen den Einfluss von Sender $`j`$ auf Empfänger $`i`$. |
| $`M_t`$ | Binäre Verbindungsmatrix. $`m_{ij}(t)=1`$ bedeutet, dass die Kante $`j\to i`$ existiert. Für fehlende Kanten gilt $`w_{ij}(t)=0`$. Eine vorhandene Kante darf vorübergehend Gewicht null haben. Die Diagonale bleibt null. |
| $`B_t`$ | Ein individueller Bias $`b_i(t)`$ je Neuron. Er verschiebt dessen Erregbarkeit. |
| $`\bar X_t`$ | Ein gleitender Aktivitätsmittelwert $`\bar x_i(t)`$ je Neuron. Er geht in die nächste Biasanpassung ein. |
| $`N_t`$ | Zahl lebender Neuronen. Beide Matrizen haben $`N_t`$ Zeilen und Spalten, die drei Zustandsvektoren jeweils $`N_t`$ Einträge. |

$`X_t`$ bezeichnet ausschließlich die aktuelle Aktivität, unabhängig davon, ob ein Bit intern entstanden ist oder gerade vom Adapter gesetzt wurde. Erlernte Beziehungen liegen in den Gewichten und der Verschaltung. Wenn die Aktivität erlischt, können diese Beziehungen fortbestehen. Der Index $`t`$ bezeichnet den Beginn einer Rekombination. Zu diesem Zeitpunkt sind die für diesen Takt fälligen Eingangsdaten bereits in $`X_t`$ enthalten.

**Reaktion und Gesamtzustand.** Die unmittelbare Reaktion besteht aus den neu gezogenen Aktivitätsbits. Das Ergebnis des vollständigen Takts sind $`X_{t+1}, W_{t+1}, M_{t+1}, B_{t+1}, \bar X_{t+1}`$ und $`N_{t+1}`$ gemeinsam. So kann dieselbe Erfahrung sowohl die aktuelle Aktivität als auch die Gewichte, die Erregbarkeit und die verfügbaren Signalwege verändern. Unter diesen Bedingungen beginnt die nächste Verarbeitung.

### Ein Durchlauf

Das hochgestellte $`\mathrm{int}`$ kennzeichnet die Momentaufnahme *vor* dem nächsten externen Schreibzugriff. $`X_{t+1}^{\mathrm{int}}`$ enthält die auf den $`N_t`$ lebenden Neuronen gezogene Reaktion. $`X_{t+1}`$ ist die am Anfang des nächsten Takts wirksame Aktivität auf den dann $`N_{t+1}`$ lebenden Neuronen. Beide Bezeichnungen beziehen sich auf zeitlich verschiedene Stände derselben neuronalen Aktivität.

1. **Rekombination.** $`Z_t=W_tX_t+B_t`$. Aktive Sender tragen ihre gewichteten Verbindungen zur Erregung der Empfänger bei.
2. **Reaktion.** $`P_{t+1}=\sigma(\beta Z_t)`$ mit komponentenweiser Sigmoidfunktion $`\sigma(v)=1/(1+e^{-v})`$ und Steilheit $`\beta>0`$. Für jeden bei der Berechnung lebenden Empfänger gilt $`p_i(t+1)=\sigma(\beta z_i(t))`$ und $`x_i^{\mathrm{int}}(t+1)\sim\mathrm{Bernoulli}(p_i(t+1))`$. Das gilt auch für Neuronen mit technischer Kanaladresse.
3. **Integration.** Die Hebb-Regel erfasst alle gemeinsam aktiven Paare des Startmusters, gerichtete Übergänge vom Start zur Reaktion und alle gemeinsam aktiven Paare der neu gezogenen Reaktion. Dadurch können auch Zusammenhänge zwischen zwei erst jetzt aktiv gewordenen Neuronen gelernt werden. Gewichte, Aktivitätsmittel und Bias werden fortgeschrieben. Die Referenz prüft in jedem Takt, welche Kontakte neu entstehen können. Löschung und Populationsumbau können in größeren Abständen stattfinden.
4. **Auslesen und neue Eingabe.** Nach der Integration liest der Adapter in der Referenzimplementierung die fälligen Kanäle aus. Erst danach schreibt er gültige externe Bits an die dafür vorgesehenen Positionen. Überlebende, unbeschriebene Neuronen behalten ihr Reaktionsbit für die nächste Rechnung.
5. **Erneute Verarbeitung.** $`Z_{t+1}=W_{t+1}X_{t+1}+B_{t+1}`$. Die aktualisierte Struktur verarbeitet jetzt die verbliebene interne Aktivität gemeinsam mit neuen äußeren Impulsen. Ob der vorherige Inhalt dabei erneut wirksam wird, ergibt sich aus den erlernten Rückwegen, konkurrierenden Signalen, dem Bias und den Ziehungen.

**Was nur für die Rechnung benötigt wird.** $`Z_t`$ ist die Gesamterregung, $`P_{t+1}`$ die daraus berechnete Aktivierungswahrscheinlichkeit je Neuron. Auch Lernimpulse, vorläufige Gewichte, der Anteil aktiver Neuronen und die Wahrscheinlichkeiten für strukturelle Änderungen werden aus dem jeweiligen Zustand berechnet. Lernraten und Kurvenparameter bestimmen die Regeln. Kanaladressen, Gültigkeitsmerkmale, Puffer und Datenrahmen verwaltet der Adapter. Der nächste neuronale Schritt benötigt weder eine Kopie der externen Ausgabe noch einen separat gespeicherten Rückkopplungsvektor. Für die Hebb-Rechnung eines Takts genügen die wirksame Startaktivität und die frisch gezogene Reaktion dieses Takts.

<a name="verschaltung"></a>

## 3. Das einzelne Neuron und seine Verschaltung

**Ein Neuronentyp.** Der Kanalvertrag legt fest, welche Neuronen beispielsweise Kamerapixel, Mikrofonwerte und Berührungsdaten erhalten und welche für Lauterzeugung, Bewegungen, digitale Handlungen oder Nachrichten an andere Netze ausgelesen werden. Die Lese- und Schreibadressen dürfen sich überschneiden. Ein adressiertes Neuron kann intern aktiviert werden, eine Erinnerung reaktivieren, an Rückkopplungen teilnehmen und erregende oder hemmende Kontakte ausbilden. Für seine Aktivierung, sein Lernen und seinen Abbau gelten dieselben Regeln wie für jedes andere Neuron. Die technisch zugewiesene Rolle ist vom ersten Takt an bekannt. Eine funktionale Spezialisierung müsste sich erst durch Erfahrung entwickeln.

Die Zeile $`i`$ von $`M`$ enthält die Eingänge des Neurons $`i`$, die Spalte $`j`$ die Ausgänge von $`j`$. Beide Anzahlen können sich ändern. Der Ausgang eines Neurons kann über mehrere unterschiedlich gewichtete Kanten wirken. Für die Gegenrichtung braucht es einen eigenen Kontakt. Bereits mehrgliedrige Wege erlauben Rückkopplung ohne Selbstkanten.

### Vier Neuronen als Rechenbeispiel

```mermaid
flowchart LR
    A["A"] -->|0,6| B["B"]
    B -->|0,4| A
    B -->|0,5| C["C"]
    C -->|0,3| B
    C -->|0,7| D["D"]
    D -->|0,2| A
```

Mit A, B, C und D in dieser Reihenfolge lässt sich der Graph durch zwei Matrizen darstellen. Die zweite Zeile zeigt die beiden Eingänge von B. Die erste Spalte zeigt, wen der Ausgang von A direkt erreicht. Die Buchstaben bezeichnen vier Neuronen derselben Art. Beispielsweise könnte der Adapter die Reaktionsbits von B und C auslesen und anschließend die neuen Eingangsbits an A und C schreiben. Bei C treffen beide Zuordnungen zusammen. Seine Kantengewichte bestimmen weiterhin, wie seine Aktivität direkt auf B und D und über Zwischenstationen auch auf A wirken kann.

```math
M=\begin{pmatrix}
0&1&0&1\\1&0&1&0\\0&1&0&0\\0&0&1&0
\end{pmatrix},\qquad
W=\begin{pmatrix}
0&0{,}4&0&0{,}2\\
0{,}6&0&0{,}3&0\\
0&0{,}5&0&0\\
0&0&0{,}7&0
\end{pmatrix}.
```

Sind gerade A und C aktiv, dann ist $`X_t=(1,0,1,0)^\top`$. Ihre ausgehenden Kanten ergeben zusammen $`W X_t=(0,0{,}9,0,0{,}7)^\top`$. B empfängt $`0{,}6+0{,}3`$, D empfängt $`0{,}7`$. Für B mit $`b_B=-0{,}5`$ und Steilheit $`\beta=5`$ folgt $`p_B=1/(1+e^{-2})\approx0{,}881`$. In einem Durchlauf kann B inaktiv bleiben. Bleibt sein Reaktionsbit nach der Integration aktiv, kann B im *folgenden* Schritt A und C über die inzwischen aktualisierten Gewichte beeinflussen. Genau darin steckt der Übergang von der statischen Zeichnung zur zeitlichen Ausbreitung. Wird die Kante C → B später hemmend mit $`w_{BC}=-0{,}3`$, ergibt sich bei denselben aktiven Sendern und demselben Bias $`z_B=0{,}6-0{,}3-0{,}5=-0{,}2`$. Die freie Aktivierungswahrscheinlichkeit sinkt auf $`\sigma(-1)\approx0{,}269`$. Solange C inaktiv ist, trägt diese Kante unabhängig von ihrem Vorzeichen null bei.

### Vom einzelnen Eingang zur Reaktion

Der Beitrag der gerichteten Kante vom Sender $`j`$ zum Empfänger $`i`$ lässt sich als $`s_{ij}(t)=m_{ij}(t)w_{ij}(t)x_j(t)`$ schreiben. Bei einem aktiven Sender wirken sämtliche vorhandenen ausgehenden Kanten im selben Takt. Eine schwache Kante überträgt einen kleineren Beitrag, eine negative Kante einen hemmenden. Es gibt keine eigene Ziehung dafür, ob eine Kante ihr Signal überträgt. $`s_{ij}(t)`$ ist lediglich der berechnete Summand.

| Nullwert | Bedeutung |
|---|---|
| $`x_i(t)=0`$ | Neuron $`i`$ ist momentan inaktiv. Als Sender trägt es über keine seiner Kanten zur Erregung bei. |
| $`w_{ij}(t)=0`$ | Die Kante hat momentan keinen gewichteten Einfluss. Bei $`m_{ij}(t)=1`$ kann ihr Gewicht weiterhin durch Lernen verändert werden. |
| $`m_{ij}(t)=0`$ | Die Kante fehlt. Ihr Gewicht ist definitionsgemäß null. Ein neuer Kontakt muss erst entstehen. |

Weil fehlende Kanten bereits Gewicht null haben, genügt für die Gesamterregung die Summe

```math
z_i(t)=\sum_{j=1}^{N_t}w_{ij}(t)x_j(t)+b_i(t).
```

Die intuitive Vorstellung „Information UND Gedächtnis“ lässt sich am einzelnen Beitrag erläutern. Eine Kante überträgt nur bei aktivem Sender ein Signal. Sein Beitrag kann positiv oder negativ sein. Mehrere Beiträge addieren sich oder heben einander auf. Ein binäres UND tritt bei der Prüfung zweier gleichzeitig aktiver Neuronen auf. Eine feste Aktivierungsschwelle $`\theta_i`$ kann als Anfangswert $`b_i=-\theta_i`$ in den Bias eingehen.

**Bedingt unabhängige Ziehungen.** In der synchronen Referenzimplementierung ziehen alle Neuronen ihre internen Reaktionsbits bei gegebenem Zustand zu Beginn des Takts unabhängig voneinander. Zwei Empfänger mit demselben Eingang können in einem einzelnen Durchlauf unterschiedlich reagieren. Über viele Takte können ihre Aktivitäten dennoch korrelieren. Gemeinsame Eingänge, individuelle Biaswerte und gerichtete Rückwege prägen ihre Wahrscheinlichkeiten. Gemeinsame Lernerfahrungen, globale Hemmungsereignisse und strukturelle Plastizität verändern diese Bedingungen. Die gemeinsame Zufallsziehung für die globale Hemmung ist eine eigene plastische Prüfung.

```mermaid
flowchart LR
    S["Aktive Sender"] -->|alle vorhandenen ausgehenden Gewichte wirken| Z["Beiträge im Empfänger summieren"]
    B["Individueller Bias"] --> Z
    Z --> P["Sigmoid ergibt die Aktivierungswahrscheinlichkeit"]
    P -->|Bernoulli-Ziehung für diesen Empfänger| R["Internes Reaktionsbit für die Integration"]
```

Die gewichtete Summe knüpft an das klassische künstliche Neuron an. Rekurrente Wege ermöglichen assoziative Mustervervollständigung wie in Hopfield-Netzen. Die stochastische Aktivierung und das Lernen zeitlicher Folgen sind weitere Vergleichspunkte zu stochastischen bzw. spikenden Netzen. Die hier definierten Übergänge erfolgen in diskreten Schritten.

<a name="plastizitaet"></a>

## 4. Integration und Plastizität

Die Integration kann auf drei Ebenen wirken. **Synaptische Plastizität** verändert den Einfluss eines Senders auf sein Ziel. **Intrinsische Plastizität** verändert die Erregbarkeit eines Neurons. **Strukturelle Plastizität** verändert die Menge seiner möglichen Signalwege. Auf längerer Zeitskala kann sich auch der Bestand der Neuronen ändern.

### 4.1 Wie aus gemeinsam aktiven Bits lernbare Beziehungen werden

Zwei gleichzeitig aktive Neuronen können über dieselbe Hebb-Regel miteinander verknüpft werden, gleichgültig, ob ihre gemeinsame Aktivität von außen angestoßen wurde oder erst in einer internen Reaktion entstand. Die synchrone Referenzimplementierung unterscheidet drei Beziehungen. Zeile $`i`$ bezeichnet stets den Empfänger und Spalte $`j`$ den Sender. Bei allen Kantenoperationen gilt $`i\ne j`$.

| Beziehung | Beobachtete Aktivität je Paar | Was gelernt werden kann |
|---|---|---|
| Gleichzeitig am Start | $`x_i(t)x_j(t)`$ | Gemeinsam eingebrachte Reize, gemischte innere und äußere Aktivität sowie vollständig aus der letzten Reaktion übernommene Paare. |
| Zeitlich gerichtet | $`x_i^{\mathrm{int}}(t+1)x_j(t)`$ | Der aktive Sender $`j`$ im Startmuster und die intern gezogene Antwort des Empfängers $`i`$. |
| Gleichzeitig in der Reaktion | $`x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)`$ | Neue Assoziationen innerhalb der eigenen Reaktion. Jede neue Ziehung bietet eine Lerngelegenheit, auch wenn dieselben Neuronen zuvor schon aktiv waren. |

**Beispiel für überlappende Muster.** Zum ersten Start und zur anschließenden intern gezogenen Reaktion gehören die Muster

```math
X_A=(1,0,1,1,0)^\top,\qquad X_B=(1,0,1,0,1)^\top
```

In beiden sind 1 und 3 aktiv. Bei A kommt Neuron 4 hinzu, bei B Neuron 5. Die beiden äußeren Produkte zeigen links die Koaktivität des initialen Startmusters A, rechts die Koaktivität der frisch gezogenen Reaktion B. Die Diagonale ist ausgeblendet.

```math
\begin{pmatrix}
0&0&1&1&0\\0&0&0&0&0\\1&0&0&1&0\\1&0&1&0&0\\0&0&0&0&0
\end{pmatrix},\qquad
\begin{pmatrix}
0&0&1&0&1\\0&0&0&0&0\\1&0&0&0&1\\0&0&0&0&0\\1&0&1&0&0
\end{pmatrix}.
```

Die Positionen $`(1,3)`$ und $`(3,1)`$ werden in zwei verschiedenen Aktivitätsereignissen getroffen. Eine bereits vorhandene Kante kann deshalb zwei gleichzeitige Hebb-Beiträge erhalten. Für einen noch fehlenden, zulässigen Kontakt ergibt sich in diesem Takt die Möglichkeit einer schwachen Neubildung. Für dieselbe Richtung existiert genau ein Matrixeintrag. Die Koaktivität ist symmetrisch, die zulässigen Kontakte und Gewichte können asymmetrisch sein.

Das gerichtete äußere Produkt $`X_{t+1}^{\mathrm{int}}X_t^\top`$ im selben Beispiel hat für $`4\to5`$ den Eintrag eins und für $`5\to4`$ den Eintrag null. Bei umgekehrter Folge tauschen diese beiden Einträge ihre Werte. Alle drei Produkte beschreiben beobachtete Aktivität. Auch ein zufälliges Zusammentreffen kann zum Lernen beitragen.

#### Was eine wiederholte Zählung bedeutet

**Übernahme derselben Momentaufnahme.** Waren zwei Neuronen in der Reaktion gemeinsam aktiv und bleiben beide Bits bis zur nächsten Rekombination erhalten, zählt ihr Produkt einmal bei der Integration der Reaktion und einmal als Startbeitrag des Folgetakts. Für eine durchgehend bestehende Kante ergeben sich aus diesen beiden Beiträgen zusammen $`2\eta_{\mathrm{gl}}`$ vor Hemmung und Begrenzung. Die mehrfache Berücksichtigung derselben Momentaufnahme ist mathematisch konsistent. Sie gibt Paaren, die über die Schreibgrenze bestehen bleiben, ein höheres effektives Lerngewicht. Wie viel davon im tatsächlichen Gewicht ankommt, hängt auch von der gemeinsamen Hemmung und der Begrenzung ab.

**Erneute probabilistische Aktivierung.** Bei der folgenden Ziehung kann dasselbe Paar wieder aktiv werden, auch wenn zwischenzeitlich Eingabebits verändert wurden. Dieses Ergebnis ist ein neues Aktivierungsereignis. Dass es für die Assoziation einen weiteren Lernimpuls geben kann, ist erwünscht.

**Selektive Rückkopplung eines Inhalts.** Ein erinnerter Wortklang kann eine andere Szene anregen, in der nur ein Teil des ursprünglichen Lautmusters wiederkehrt. Ob der integrierte Inhalt in der Folge tatsächlich wirksam wird, hängt von den individuell entwickelten Verbindungen, ihren Gewichten, den Biaswerten, der aktuellen Aktivität und den Ziehungen ab. Zwei Zählungen an derselben Taktgrenze belegen eine solche Wiederverarbeitung für sich genommen nicht.

**Voraussetzung der Wiedererkennbarkeit.** Die gleiche Quelle muss bei vergleichbaren Beobachtungen hinreichend überlappende oder verlässlich verknüpfbare Muster ansprechen. Eine stabile Feldbelegung und beispielsweise ortsfeste Bildmerkmale können dies unterstützen. Eine Kodierung durch beliebig zugeteilte Hashwerte könnte trotz korrekter Bitübertragung alle Nachbarschaften zerstören. Das Netz integriert die Übergänge in dieselbe Struktur. Ob daraus Mustervervollständigung und Generalisierung folgen, ist prüfbar, ohne eine gesonderte Wiedererkennungsfunktion einzubauen.

#### Verstärkung bestehender Kontakte und globale Hemmung

Abschnitt 9.2 vergleicht drei Varianten der Hebb-Regel. Variante A zählt gemeinsam aktive Paare nur zu Taktbeginn, die Referenzvariante B zusätzlich in der internen Reaktion. Die optionale Variante C erfasst die Reaktion wie B, zählt aber zu Beginn des jeweils nächsten Takts nur neu hinzugekommene Paare.

**Festgelegt** ist, dass die gleichzeitige Hebb-Regel auch die unveränderte interne Reaktion erfasst, bevor neue Eingabebits geschrieben werden. Dies gilt für die Verstärkung bestehender Kanten und für die Auswahl zulässiger Neubildungen. Die **synchrone Referenzimplementierung (Variante B)** wertet beide Momentaufnahmen vollständig aus. Sie summiert für eine zu Taktbeginn bestehende Kante die folgenden Lernimpulse.

```math
\Delta^+_{ij}(t)=
\eta_{\mathrm{gl}}\Bigl(
x_i(t)x_j(t)+x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)
\Bigr)
+\eta_{\mathrm{seq}}\,x_i^{\mathrm{int}}(t+1)x_j(t),
\qquad i\ne j,\quad m_{ij}(t)=1 .
```

$`\eta_{\mathrm{gl}},\eta_{\mathrm{seq}}\ge 0`$ gewichten gleichzeitige bzw. gerichtete Zusammenhänge. Dieselbe Rate $`\eta_{\mathrm{gl}}`$ gilt für beide Momentaufnahmen. Start, Reaktion und gerichtete Folge können in einem Takt je einen Treffer für denselben bestehenden Kontakt liefern. Alle Beiträge werden auf dem Bestand der $`N_t`$ Neuronen vor einem fälligen Populationsumbau bestimmt. Die konkreten Lernraten bleiben offen.

Diesem lokalen Lernen steht ein **matrixweiter stochastischer Hemmungsfaktor** gegenüber. Je geringer der Anteil aktiver Neuronen im wirksamen Startmuster $`X_t`$, desto größer sind sowohl sein Betrag als auch seine Anwendungswahrscheinlichkeit. **Vorschlag.** Mit zwei Potenzfunktionen lassen sich Stärke und Wahrscheinlichkeit getrennt einstellen.

```math
a_t=\frac{1}{N_t}\sum_i x_i(t),\qquad
H_t=h_{\max}(1-a_t)^{k_H},\qquad
p_H(t)=p_{\max}^{H}(1-a_t)^{\ell_H},\qquad
J_t\sim\mathrm{Bernoulli}(p_H(t)).
```

$`J_t`$ ist **eine gemeinsame Ziehung für die gesamte Matrix** pro Hemmungsprüfung. $`k_H,\ell_H>0`$ steuern die Kurvenformen. Dabei bezeichnet $`h_{\max}\ge0`$ die maximale Absenkung und $`p_{\max}^{H}\in[0,1]`$ die maximale Wahrscheinlichkeit. Bei voller Aktivität sind beide Terme null, bei völliger Ruhe maximal. Außerhalb einer Hemmungsprüfung entfällt der Abzug. Alle Hebb-Beiträge und der eine globale Abzug gehen in **dieselbe** Aktualisierung der zu Taktbeginn existierenden Kanten ein. Erst die resultierende Summe wird einmal begrenzt

```math
\widetilde w_{ij}=\mathrm{clip}_{[-1,1]}
\bigl(w_{ij}(t)+\Delta^+_{ij}(t)-J_tH_t\bigr).
```

Ohne Hebb-Verstärkung kann etwa die Absenkung um $`0{,}2`$ aus $`+0{,}1`$ ein Gewicht von $`-0{,}1`$ machen. Erst wenn der Sender später aktiv ist, hemmt diese Kante ihren Empfänger direkt. Ein späterer Hebb-Impuls kann das Gewicht wieder anheben.

Bei gegebenem Startzustand beträgt die erwartete globale Absenkung vor Begrenzung und Löschung $`p_H(t)H_t=p_{\max}^{H}h_{\max}(1-a_t)^{k_H+\ell_H}`$. Der gleichzeitige Beitrag aus dem Startmuster steht dann mit $`\eta_{\mathrm{gl}}x_i(t)x_j(t)`$ fest. Für $`i\ne j`$ haben in der synchronen Referenzimplementierung die neu gezogenen Reaktionsbits dank bedingter Unabhängigkeit die gemeinsame Aktivierungswahrscheinlichkeit $`p_i(t+1)p_j(t+1)`$. Der mittlere gleichzeitige Hebb-Beitrag **aus der Reaktion** beträgt damit $`\eta_{\mathrm{gl}}p_i(t+1)p_j(t+1)`$, der mittlere gerichtete Beitrag $`\eta_{\mathrm{seq}}x_j(t)p_i(t+1)`$. Häufig erneut aktivierte Kontakte können die Absenkung eher ausgleichen. Ein anschließend geschriebener Eingang ändert erst die Lerngelegenheiten des Folgetakts.

#### Rechenbeispiel mit drei Neuronen

Die Reihenfolge der Zeilen und Spalten ist A, B, C. Es gibt keinen Populationsumbau. Zum Start ist nur A aktiv. In diesem Durchlauf werden in der Reaktion B und C gemeinsam aktiv.

```math
X_t=\begin{pmatrix}1\\0\\0\end{pmatrix},
\qquad
X_{t+1}^{\mathrm{int}}=\begin{pmatrix}0\\1\\1\end{pmatrix}.
```

Am Start gibt es kein gemeinsam aktives Paar verschiedener Neuronen. Das **gerichtete** Produkt übernimmt als erste Spalte die interne Reaktion, weil am Start nur A sendet.

```math
X_{t+1}^{\mathrm{int}}X_t^\top
=\begin{pmatrix}
0&0&0\\
1&0&0\\
1&0&0
\end{pmatrix}.
```

Die Zeilen B und C enthalten in Spalte A je eine Eins. Bestehen A → B und A → C, erhält jede Kante den gerichteten Lernimpuls $`\eta_{\mathrm{seq}}`$. Für die **gleichzeitige Aktivität in der Reaktion** ergibt sich

```math
X_{t+1}^{\mathrm{int}}\left(X_{t+1}^{\mathrm{int}}\right)^\top
=\begin{pmatrix}
0&0&0\\
0&1&1\\
0&1&1
\end{pmatrix}
\quad\xrightarrow{\text{Diagonale auslassen}}\quad
\begin{pmatrix}
0&0&0\\
0&0&1\\
0&1&0
\end{pmatrix}.
```

Für B → C und C → B gibt es je einen gleichzeitigen Treffer. Eine vorhandene Richtung erhält den Lernimpuls $`\eta_{\mathrm{gl}}`$. Eine fehlende, zulässige Richtung kommt in diesem Takt für einen schwachen neuen Kontakt infrage. Die genannten Impulse sind Beiträge vor globaler Hemmung und Begrenzung.

Erst nach dieser Integration und einer gegebenenfalls fälligen Auslesung setzt der Adapter C auf null. Damit beginnt der nächste Takt mit

```math
X_{t+1}=\begin{pmatrix}0\\1\\0\end{pmatrix}.
```

Am nächsten Start ist für B,C und C,B das Produkt $`1\cdot0=0`$ bzw. $`0\cdot1=0`$. Beide Richtungen hatten ihre Lerngelegenheit bereits vor dem Schreiben. Der jetzt ausbleibende Startbeitrag macht die frühere Aktualisierung nicht rückgängig. **Ohne den Schreibzugriff** wäre der nächste Start weiterhin 011. Die Referenz sähe für B und C dort je einen weiteren gleichzeitigen Treffer. Werden beide Neuronen anschließend erneut gemeinsam gezogen, erhalten bestehende Kanten zusätzlich den Reaktionsbeitrag. Ob ein früher gebildeter Kontakt bis dahin erhalten bleibt, bestimmen die plastischen Prozesse.

```mermaid
flowchart TD
    A["Start 100: Nur A ist aktiv"] --> R["Interne Reaktion 011: B und C werden aktiv"]
    R --> T["Gerichtete Treffer von A nach B und von A nach C"]
    R --> P["Gleichzeitige Treffer zwischen B und C in beiden Richtungen"]
    T -->|Kontakt vorhanden| U["Vorhandene Kontakte einmal gemeinsam aktualisieren"]
    P -->|Kontakt vorhanden| U
    P -->|Kontakt fehlt und ist zulässig| N["B und C als Bildungskandidaten erfassen"]
    U --> I["In jedem Takt die Bildung fehlender zulässiger Kontakte prüfen"]
    N --> I
    I -->|nach Auslesung C auf 0 setzen| X["Start 010 ergibt keinen B-C-Treffer"]
    I -->|ohne Schreibzugriff| Y["Start 011 zählt B und C in der Referenz erneut"]
```

### 4.2 Bias und intrinsische Homöostase

**Festgelegt** ist eine aktivitätsabhängige individuelle Erregbarkeit. Die synchrone Referenzimplementierung bildet für jedes Neuron den gleitenden Mittelwert seiner Aktivität und passt den Bias an die Abweichung von der Zielrate $`\rho_i\in(0,1)`$ an.

```math
\bar x_i(t+1)=(1-\gamma)\bar x_i(t)+\gamma x_i^{\mathrm{int}}(t+1),\qquad
b_i(t+1)=b_i(t)+\alpha\bigl(\rho_i-\bar x_i(t+1)\bigr).
```

$`0<\gamma\le 1`$ bestimmt, wie stark die jüngste Aktivität zum Mittel beiträgt. $`\alpha>0`$ steuert die Anpassung des Bias. Unterhalb seiner Zielrate steigt die individuelle Erregbarkeit, oberhalb sinkt sie. Der Bias reagiert auf die *eigene geglättete* Aktivität, die globale Hemmung auf den *momentanen netzweiten* Anteil aktiver Neuronen. Pro Übergang geht genau das interne Reaktionsbit des Neurons in sein Mittel ein. Eine anschließend geschriebene Sensor-Eins erhöht es nicht nochmals. Sie kann über die nächste Rekombination spätere Reaktionsbits und damit deren Aktivitätsmittel beeinflussen. Die genauen Zielraten im offenen Intervall, Biasgrenzen und Zeitskalen sind offen.

**Grenzfälle als Experiment.** Bei endlicher Erregung und endlicher Steilheit liegt die Sigmoidwahrscheinlichkeit strikt zwischen null und eins. Für einen in $`[0,1]`$ initialisierten Mittelwert gilt bei $`\rho_i=0`$ stets $`b_i(t+1)\le b_i(t)`$, bei $`\rho_i=1`$ stets $`b_i(t+1)\ge b_i(t)`$. Der Bias kann dann ohne gegenläufige Korrektur driften. Solche Zielwerte werden nur in gesonderten Versuchen mit festgelegten Biasgrenzen betrachtet. Auch eine innere Zielrate garantiert weder Konvergenz noch Stabilität.

### 4.3 Bildung und Löschung von Verbindungen

**Bildung.** Zwei verschiedene Neuronen sind Kandidaten für einen neuen Kontakt, wenn sie am Start, in der internen Reaktion oder in beiden Momentaufnahmen gleichzeitig aktiv sind. In jedem Takt ermittelt die synchrone Referenzimplementierung die Kandidaten für jede Richtung getrennt. Es gilt

```math
i\ne j,\quad m_{ij}(t)=0,\quad
\left(x_i(t)x_j(t)=1
\;\lor\;
x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)=1\right).
```

Die Bildungsprüfung berücksichtigt nur zulässige Richtungen. Bei Erfolg setzt sie $`m_{ij}`$ auf eins und vergibt einmal das schwache Anfangsgewicht. Auch bei Treffern in beiden Momentaufnahmen entsteht in diesem Takt höchstens ein Kontakt pro Richtung. Die synaptische Aktualisierung bezog sich auf die *zu Taktbeginn* vorhandenen Kanten. Für den neuen Kontakt wird derselbe Treffer daher nicht nochmals auf das Anfangsgewicht addiert. Beide Richtungen können entstehen, wenn beide zulässig sind. Ist die Kante im Folgetakt bereits vorhanden, können sowohl ein übernommenes Startpaar als auch ein erneut gezogenes Paar zu ihrer Verstärkung beitragen.

**Festgelegtes Abbauprinzip.** Je negativer ein vorhandenes Gewicht, desto größer seine Löschwahrscheinlichkeit. Die vorgeschlagene Kurve für eine Abbauprüfung nach der Gewichtsänderung lautet für $`0\le\mu\le1`$ und $`r>0`$

```math
p_{ij}^{\text{Löschung}}=\mu\left(\frac{1-\widetilde w_{ij}}{2}\right)^r .
```

$`\mu`$ gibt die maximale Löschwahrscheinlichkeit pro Prüfung an. Der Exponent $`r`$ bestimmt den Verlauf zwischen den Randwerten.

Bei $`+1`$ ist die Wahrscheinlichkeit null, bei $`0`$ beträgt sie $`\mu/2^r`$, bei $`-1`$ erreicht sie $`\mu`$. Auch eine funktional starke hemmende Kante kann deshalb strukturell gefährdet sein. Eine erfolgreiche Löschung setzt **beide** Einträge auf null, $`m_{ij}=0`$ und $`w_{ij}=0`$. Erst eine spätere Neubildung macht diesen Signalweg wieder verfügbar.

*Offene Schutzvarianten.* Bei $`m`$ gleichzeitig aktiven Neuronen gibt es pro betrachteter Momentaufnahme bis zu $`m(m-1)`$ gerichtete Kandidaten. Räumliche oder topologische Erreichbarkeit, Kontaktobergrenzen oder Stichproben können die Zahl der neu gebildeten Kontakte begrenzen. Eine Reifungsfrist kann einer neuen Kante Zeit geben, durch weitere Aktivität stärker zu werden, bevor die erste Abbauprüfung ansteht. Der genaue Anfangswert und die Auswahl bei Konkurrenz um freie Plätze sind offen.

**Zeitpunkt der Bildung.** Die Referenz prüft die Kandidaten desselben Takts nach einer gegebenenfalls fälligen Löschung. Die Maske zu Taktbeginn entscheidet, welche Kanten fehlen. Eine gerade gelöschte Kante kann deshalb erst in einem späteren Takt neu entstehen. Die Prüfung garantiert keine Auswahl. Nicht ausgewählte Kandidaten werden nicht vorgemerkt. Eine experimentell seltenere Bildungsprüfung wertet nur Start und Reaktion des jeweils fälligen Takts aus. Ein einmaliges Ereignis zwischen zwei solchen Prüfungen kann verloren gehen.

<a name="koaktivitaetsfilter"></a>

### 4.4 Optionale Variante C zur Vermeidung mehrfacher Koaktivitätszählung

**Experimenteller Status.** Variante C untersucht, ob sich ein Vorteil ergibt, wenn eine bereits als Reaktion integrierte Koaktivität beim unveränderten Übergang in das nächste Startmuster nur einmal zählt. Ihr funktionaler Nutzen ist bislang nicht nachgewiesen. Eine Übernahme in die Referenz setzt einen experimentell bestätigten Vorteil voraus, der auch bei vergleichbarer effektiver Verstärkung besteht und den Zusatzaufwand aufwiegt.

Im initialen Startmuster wurden noch keine Paare integriert. Danach ergibt sich für jede gerichtete Position der **neue Startbeitrag** aus dem Vergleich zweier Momentaufnahmen. $`K^{\mathrm{Start}}`$ bezeichnet ausschließlich das temporäre Ergebnis dieses Vergleichs. Bei gleichem Bestand und gleicher Reihenfolge der Neuronen gilt außerhalb der Diagonale

```math
\begin{aligned}
K^{\mathrm{Start}}(0) &= X_0X_0^\top,\\
K^{\mathrm{Start}}(t+1) &=
\max\!\left(0,\;
X_{t+1}X_{t+1}^{\top}-
X_{t+1}^{\mathrm{int}}\left(X_{t+1}^{\mathrm{int}}\right)^\top
\right).
\end{aligned}
```

Maximum und Differenz wirken elementweise. Ausgewertet werden die tatsächlich wirksamen Bits nach Abschluss aller fälligen Schreibzugriffe. Bleiben zwei Einsen erhalten, ist der neue Startbeitrag für dieses Paar null. Das gilt auch, wenn der Adapter dieselben Einsen nochmals schreibt. Wird ein Bit von null auf eins gesetzt, zählt jedes damit neu gebildete aktive Paar. Verschwindet ein Paar, entsteht daraus kein negativer Hebb-Impuls. Bei einer **neuen internen Ziehung** wird dagegen das gesamte Reaktionsprodukt ausgewertet, selbst bei bitgleicher Wiederkehr. Die gerichtete Beziehung vom Start zu dieser Reaktion bleibt eigenständig wirksam.

Für zu Beginn des Takts bestehende Kanten lautet der Lernimpuls in **Variante C**

```math
\Delta^+_{ij}(t)=
\eta_{\mathrm{gl}}\Bigl(K^{\mathrm{Start}}_{ij}(t)
+x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)\Bigr)
+\eta_{\mathrm{seq}}\,x_i^{\mathrm{int}}(t+1)x_j(t),
\qquad i\ne j,\quad m_{ij}(t)=1 .
```

Für einen neuen zulässigen Kontakt prüft C entsprechend $`K^{\mathrm{Start}}_{ij}(t)=1`$ oder $`x_i^{\mathrm{int}}(t+1)x_j^{\mathrm{int}}(t+1)=1`$. Die Einmaligkeit des gerichteten Kontakts, das Anfangsgewicht und die gemeinsame Gewichtsaktualisierung mit dem globalen Abzug gelten wie in der Referenz.

**Bei verändertem Bestand** wird für den Vergleich der rechte Produktterm anhand persistenter Neuronen-IDs oder einer gleichwertigen Identitätszuordnung auf den neuen Bestand abgebildet. Für zwei Überlebende verwendet er deren vor dem Umbau gezogene Bits. Zeilen und Spalten verstorbener Neuronen entfallen. Bei Beteiligung eines Neugeborenen ist der Vergleichseintrag null, weil es im vorangegangenen Übergang noch keine gemeinsame Aktivierung dieses Paares gab. Damit zählt auch ein neu entstandenes Paar mit einem aktiven Neugeborenen genau einmal, selbst ohne externen Schreibzugriff. Umnummerierte Matrixpositionen müssen ihren Neuronenidentitäten folgen.

Die technische Buchhaltung dieser Variante kann den Unterschied an der Schreibgrenze ermitteln und die neu hinzugekommenen Paare nur bis zur folgenden Integration bereithalten. Alternativ kann sie die beiden Aktivitätsmomentaufnahmen kurz vergleichen. Die sechs fortgeführten neuronalen Größen bleiben dieselben. Für die Zählung genügt die Kenntnis aktiver Paare und ihrer Herkunft an dieser Taktgrenze. Eine dichte zusätzliche Matrix muss dafür nicht gespeichert werden.

<a name="zeitfolge"></a>

### 4.5 Experimentelle Kontaktbildung bei zeitlicher Folge

**Was bereits in der Referenz entstehen kann.** Für zwei anfangs unverbundene Neuronen A und B stehen die beiden Ziffern jeweils für die Aktivität von A und B. Betrachten wir die Folge $`10\to11\to01`$. Die erste interne Reaktion $`11`$ kann durch Koaktivität beide Kontakte anbahnen. Angenommen, beide entstehen mit gleichem Anfangsgewicht, bleiben bestehen und das Muster wird unverändert übernommen. Im zweiten Takt zählt die gleichzeitige Startaktivität für beide Richtungen. Nur A → B erhält zusätzlich den gerichteten Beitrag, weil B in der Reaktion aktiv ist und A nicht. Bei gleichem globalem Abzug beträgt die Gewichtsdifferenz vor der Begrenzung $`\eta_{\mathrm{seq}}`$ zugunsten von A → B. Bei einer gerichteten Lernrate von null bleiben die beiden Gewichte in diesem Beispiel gleich. Eine gerichtete Assoziation kann sich also durch Überlappung und anschließende Verstärkung herausbilden. Auch indirekte Wege über weitere Neuronen können zeitliche Beziehungen vermitteln.

**Was der Versuch ändert.** Sind A und B anfangs unverbunden und in keiner ausgewerteten Momentaufnahme gemeinsam aktiv, erzeugt die Folge $`10\to01`$ in Variante B allein keinen direkten Kontakt. Im Experiment kommt eine fehlende Kante auch dann infrage, wenn ihr Sender am Start und ihr Empfänger in der unmittelbar folgenden internen Reaktion aktiv sind. Sei $`F_{ij}(t)`$ der Indikator für einen Koaktivitätstreffer der gewählten Variante, in Variante B also die Oder-Verknüpfung der beiden Produkte aus Abschnitt 4.3. Als Kandidat für $`j\to i`$ gilt im Experiment

```math
i\ne j,\quad m_{ij}(t)=0,\quad
\left(F_{ij}(t)=1\;\lor\;x_j(t)x_i^{\mathrm{int}}(t+1)=1\right).
```

Im Beispiel kommt nur A → B als Kandidat hinzu. Die Gegenrichtung benötigt einen eigenen Treffer. Ein erst nach der Integration extern geschriebenes Bit zählt nicht als interne Reaktion. Die Option verändert ausschließlich die Kandidatenmenge und lässt sich getrennt von der Wahl A, B oder C schalten. Zulässigkeit, Kapazitätsgrenzen, Auswahl, Zeitpunkt und schwache Initialisierung bleiben gleich. Mehrere Treffer derselben Richtung zählen als ein Kandidat. Es entsteht höchstens ein Kontakt, ohne Hebb-Zuschlag im Bildungstakt. Bestehende Kanten lernen unverändert. Es wird keine zusätzliche Aktivitätshistorie gespeichert.

**Prüfbare Hypothese.** Bei zuverlässig aufeinanderfolgenden, wenig überlappenden Mustern könnte das Netz mit der Zusatzregel schneller lernen, das jeweils nächste Muster vorherzusagen. Zufällige Folgen könnten zugleich mehr Fehlassoziationen erzeugen und freie Kontakte belegen. Zeitliche Folge allein belegt keine Ursache. Der [Vergleichsversuch](#zeitfolgetest) trennt die korrekte Bildung einer Kante von ihrem möglichen funktionalen Nutzen.

<a name="regulation"></a>

## 5. Wachstum, Abbau und Regulation

### 5.1 Wie aus der Verbindungsmaske eine variable Neuronenzahl wird

**Festgelegt.** Die Anfangszahl der Neuronen ist vorgegeben, die anfängliche Verschaltung schwach und spärlich. Hohe Netzdichte begünstigt Wachstum. Geringe Restvernetzung eines einzelnen Neurons begünstigt dessen Absterben.

**Wachstum.** Für die Populationsprüfung im Übergang $`t\to t+1`$ sei $`C_t`$ die Zahl der Kanten *nach* der Kontaktbildung und einer gegebenenfalls fälligen Kantenlöschung und *vor* dem Populationsumbau. Zu diesem Zeitpunkt leben noch $`N_t`$ Neuronen. Sind sämtliche gerichteten Kontakte zwischen verschiedenen Neuronen zulässig und gilt $`N_t>1`$, ergeben sich Dichte und vorgeschlagene Geburtswahrscheinlichkeit pro Prüfung aus

```math
D_t=\frac{C_t}{N_t(N_t-1)},\qquad
p^{\mathrm{neu}}=p_{\max}^{G}\frac{e^{k_GD_t}-1}{e^{k_G}-1},\qquad k_G>0.
```

$`p_{\max}^{G}\in[0,1]`$ ist die maximale Geburtswahrscheinlichkeit pro Prüfung. $`k_G`$ bestimmt, wie steil die Kurve bei hoher Dichte ansteigt. Die normierte Exponentialkurve wächst von null bei leerer Maske bis $`p_{\max}^{G}`$ bei voller Maske. $`D_t`$ misst, welcher Anteil möglicher Kantenplätze belegt ist. Selbst bei $`D_t=1`$ können die vorhandenen Gewichte weiter lernen. Ein zunächst spärlich angeschlossenes neues Neuron eröffnet weitere Kantenplätze, wodurch die Dichte sinken kann. Als Varianten können die Dichte in einem Teilnetz oder eine länger anhaltende lokale Überlastung das Wachstum dort auslösen, wo neue Verbindungen benötigt werden.

**Variante bei begrenzter Verschaltung.** Beschränken lokale Erreichbarkeit oder Kontaktobergrenzen die Verschaltung, kann $`D_t=C_t/C_t^{\max}`$ in derselben Wachstumskurve stehen. $`C_t^{\max}`$ bezeichnet die maximale Anzahl *gleichzeitig zulässiger* gerichteter Kanten für den aktuellen Bestand unter allen geltenden Einschränkungen. Bei 100 Neuronen mit höchstens zwei Ausgängen je Neuron und sonst freier Wahl sind 200 Kanten möglich. Bei 180 vorhandenen Kanten sind 90 % dieser Kapazität belegt, gegenüber nur rund 1,82 % der 9.900 theoretischen Kontakte. Der Unterschied betrifft den Bezug der Dichte. Die Wachstumswahrscheinlichkeit steigt in beiden Fällen mit der Ausschöpfung des verfügbaren Raums.

**Randfälle.** Bei $`N_t=1`$ ist die Kapazität ohne Selbstkanten null. Sie kann auch bei größerem Bestand durch Kontaktbeschränkungen null sein. In beiden Fällen ist der Quotient undefiniert. Eine mögliche Referenzbehandlung überspringt die dichtebasierte Geburtsprüfung. Bei einem lebenden Einzelneuron bleiben Bias und Aktivierungsziehung anwendbar. Bei $`N_t=0`$ entfallen Rekombination, Aktivitätsmittelung über die Population und sämtliche neuronalen Prüfungen. Ohne festgelegte Wiederbesiedlung bleibt der Bestand leer. Eine Mindestpopulation oder eine gesonderte Initialisierung für einen Neustart sind offene Betriebsentscheidungen.

**Absterben.** Die folgenden Summen verwenden Maske und Gewichte zum selben Prüfzeitpunkt wie die Dichte. Die gradabhängige Regel berücksichtigt die Eingangskanten $`C_i^{\mathrm{in}}=\sum_jm_{ij}`$ und die Ausgangskanten $`C_i^{\mathrm{out}}=\sum_jm_{ji}`$. Die Referenzform lautet

```math
C_i=C_i^{\mathrm{in}}+C_i^{\mathrm{out}},\qquad
p_i^{\mathrm{Tod}}=p_{\max}^{L}e^{-k_L C_i},\qquad k_L>0.
```

$`p_{\max}^{L}\in[0,1]`$ ist die Todeswahrscheinlichkeit eines isolierten Neurons pro Prüfung. $`k_L`$ bestimmt, wie schnell das Risiko mit zunehmender Vernetzung abfällt. Geht eine Kante verloren, sinkt der Eingangsgrad des Empfängers und der Ausgangsgrad des Senders. Die Regel für den Gesamtgrad erhöht dadurch das Absterberisiko beider Neuronen. **Variante mit Eingangsgrad.** Setzt man $`C_i=C_i^{\mathrm{in}}`$, erhöht derselbe Verlust unmittelbar nur das Risiko des Empfängers. Seine verbleibenden Eingänge stehen in der zugehörigen Zeile von $`M`$.

**Vorgeschlagene gewichtsabhängige Variante.** Zwei starke Kanten können funktional mehr tragen als acht sehr schwache. Eine mögliche Regel ersetzt den Grad durch die gewichtete Vernetzung $`S_i=\sum_j m_{ij}|w_{ij}|+\sum_j m_{ji}|w_{ji}|`$. Damit ergibt sich $`p_i^{\mathrm{Tod}}=p_{\max}^{L}e^{-k_L S_i}`$. Bei zwei Kanten vom Betrag $`0{,}95`$ ergibt sich $`1{,}9`$, bei acht vom Betrag $`0{,}05`$ nur $`0{,}4`$. Negative Gewichte zählen hier mit ihrem Betrag zur Stärke des **Neurons**. Für die Löschung der **Kante** gilt weiterhin das vorzeichenabhängige Risiko aus Abschnitt 4.3. Eine vorhandene Kante mit Gewicht $`-0{,}95`$ trägt an beiden Endpunkten jeweils $`0{,}95`$ zu dieser Summe bei, obwohl ihr eigenes Löschrisiko hoch ist. Nach ihrer Löschung entfällt der Beitrag. Das erhöht in dieser Variante das Todesrisiko beider Endpunkte. **Offen** bleibt, ob Eingangsgrad, Gesamtgrad oder gewichtete Vernetzung die Neuronentode im Experiment bestimmt.

Ein neues Neuron erhält eigene Zustands-, Bias- und Mittelwerte sowie eine Zeile und eine Spalte in beiden Matrizen. Ein abgestorbenes Neuron verliert alle zugehörigen Einträge und Kontakte. Die Bilanz ist $`N_{t+1}=N_t+G_t-L_t`$, mit den tatsächlich eingetretenen Geburten $`G_t`$ und Verlusten $`L_t`$. Eine Mindestgröße, die Initialisierung der Neugeborenen, eine Reifungsfrist, Aktivitätsschutz und die Pflege der technischen Lese- und Schreibzuordnungen sind **offen**.

### 5.2 Warum sich der Kreis schließt

```mermaid
flowchart TD
    X["Aktivität zu Beginn des Takts"] --> H["Bei geringer Aktivität häufiger und stärker global absenken"]
    X --> R["Intern gezogene Reaktion"]
    X --> K["Alle gemeinsam aktiven Paare am Start und in der internen Reaktion"]
    R --> K
    X --> D["Gerichtete Treffer vom Start zur Reaktion"]
    R --> D
    H --> W["Gewichte bestehender Kanten gemeinsam aktualisieren und einmal begrenzen"]
    D --> W
    K -->|Hebb-Verstärkung| W
    K -->|neue Kontakte möglich| M["Verschaltung M ändert sich"]
    W -->|negativere Kanten häufiger löschen| M
    W -->|veränderte Signalbeiträge im Folgetakt| R
    M -->|entfernte hemmende Kante fehlt im Folgetakt| R
    M -->|wenige verbleibende Kontakte| T["Höheres Todesrisiko"]
    M -->|höhere Dichte| G["Neurogenese wahrscheinlicher"]
    T --> N["Bestand N und verfügbare Kontakte ändern sich"]
    G --> N
    N -->|neue schwach verbundene Neuronen können die Dichte senken| M
    N -->|Bestand im Folgetakt| X
    R --> V["Gleitendes Aktivitätsmittel je Neuron"]
    V --> B["Unter Soll steigt der Bias, über Soll sinkt er"]
    B -->|Erregbarkeit im Folgetakt| R
```

Wird eine hemmende Kante gelöscht, entfällt ihr negativer Beitrag. Bei aktivem Sender und sonst gleichem Zustand steigt dadurch die Aktivierungswahrscheinlichkeit des Empfängers. Der Verlust derselben Kante senkt zugleich die Vernetzung beider Endpunkte und kann nach der Gesamtgradregel ihr Absterberisiko erhöhen.

Bei geringer Aktivität werden Gewichtsabsenkungen wahrscheinlicher. Solange die betroffenen Kanten bestehen, kann ihr sinkender Beitrag die Aktivität weiter dämpfen. Biasregulation und Löschung hemmender Verbindungen können diesem Verlauf entgegenwirken. Bei hoher Aktivität greift die globale Hemmung seltener, während Hebb-Verstärkung häufig werden kann. Ob sich Stille, Sättigung, Oszillation, struktureller Zerfall oder ein arbeitsfähiger Bereich einstellt, hängt von den Raten ab. **Konzeptionelle Geschlossenheit** heißt hier, dass die Ursachen und Rückwirkungen benannt sind. Ein Stabilitätsnachweis steht aus. Die erneute Berücksichtigung übernommener Paare kann in der Referenz die Hebb-Seite dieser Bilanz erhöhen. Wie sich dadurch Gewichtssättigung, Bias, Kantenlöschung und Populationsgröße über viele Takte entwickeln, ist experimentell offen.

### 5.3 Ein konsistenter Zeitschritt

**Verbindlich** ist die Reihenfolge von interner Reaktion, vollständiger Integration einschließlich fälliger Umbauten und erst danach dem Einbringen neuer externer Informationen. Der folgende synchrone Referenztakt legt zusätzlich die Auslesung vor den Schreibzugriff. So gibt auch eine gemeinsam zum Lesen und Schreiben verwendete Adresse die gerade integrierte Reaktion aus.

1. **Rekombinieren.** Mit $`X_t,W_t,M_t,B_t,\bar X_t,N_t`$ beginnen. $`X_t`$ enthält die zuletzt freigegebenen Eingangsbits und die übrige interne Aktivität. Für den lebenden Bestand $`Z_t=W_tX_t+B_t`$ bilden.
2. **Reaktion ziehen.** Für alle $`N_t`$ Neuronen die Wahrscheinlichkeiten aus $`Z_t`$ berechnen und bedingt unabhängig $`X_{t+1}^{\mathrm{int}}`$ ziehen. Neu eintreffende Daten bleiben im Adapterpuffer.
3. **Hebb-Beiträge bestimmen.** In jedem Startmuster sämtliche gleichzeitig aktiven Paare erfassen. Für den gerichteten Beitrag den Sender am Start mit dem Empfänger in der Reaktion paaren. Zusätzlich alle gemeinsam aktiven Paare der unveränderten Reaktion erfassen. Die Diagonale auslassen. Für vorhandene Kanten die Lernimpulse zusammenführen und für fehlende Kanten die Bildungskandidaten gemäß Abschnitt 4.3 bestimmen. Nur im Experiment nach Abschnitt 4.5 kann dafür eine zeitliche Folge allein genügen.
4. **Gewichte, Aktivitätsmittel und Bias aktualisieren.** Bei fälliger Hemmungsprüfung $`a_t`$ aus $`X_t`$ bestimmen und die gemeinsame Ziehung anwenden. Je vorhandener Kante alle Hebb-Beiträge und den globalen Abzug in einer Summe verrechnen und genau einmal begrenzen. Aktivitätsmittel und Bias jedes Neurons mit seinem internen Reaktionsbit fortschreiben.
5. **Kontakte und Population aktualisieren.** Wenn eine Löschprüfung ansteht, zu Taktbeginn vorhandene Kanten anhand der neuen Gewichte prüfen. In jedem Takt unter den zu Beginn fehlenden Kontakten jeden zulässigen Kandidaten höchstens einmal bilden. Neue Kontakte erhalten nur ihr Anfangsgewicht und unterliegen frühestens in einem späteren Takt der Kantenlöschung. Bei fälliger Populationsprüfung anschließend Dichte und Vernetzung auf demselben Bestand bestimmen. Geburten und Verluste gemeinsam anwenden. Mit einem Neuron entfallen auch seine gerade gebildeten Kontakte. Matrizen, Vektoren und Kanaladressen nach lebenden Identitäten ausrichten.
6. **Bei fälliger Ausgabe auslesen.** Von überlebenden, zugeordneten Neuronen liest der Adapter das gerade integrierte Reaktionsbit. Stirbt ein adressiertes Neuron in Schritt 5, gilt die technische Ausfallregel. Der Anfangswert eines Neugeborenen ist keine im vorangegangenen Übergang gezogene Reaktion.
7. **Neue Eingabe einbringen.** Gültige Nutzbits an die adressierten lebenden Neuronen schreiben. Die übrigen Überlebenden behalten ihr Reaktionsbit, die übrigen Neugeborenen ihren Anfangswert. So entsteht $`X_{t+1}`$ für den nächsten Übergang. Der Schreibzugriff löst keine Gewichtsaktualisierung aus.
8. **Erneut verarbeiten.** Mit $`Z_{t+1}=W_{t+1}X_{t+1}+B_{t+1}`$ beginnt der folgende Übergang. Alle wirksamen Bits zählen zur Rekombination, zur netzweiten Aktivität und als mögliche Sender für das gerichtete Lernen. Alle zu Beginn gemeinsam aktiven Paare stehen für den nächsten gleichzeitigen Lernbeitrag zur Verfügung.

Die Referenz erfasst die Lerngelegenheiten jeder neu gezogenen Reaktion vor dem nächsten externen Schreiben. Die konkreten Lernraten, die Intervalle der Lösch-, Populations- und Hemmungsprüfungen, die Ausleseraten und eine mögliche asynchrone Umsetzung bleiben offen. Auch bei anderer zeitlicher Organisation muss die intern gezogene Reaktion vor dem nächsten externen Schreiben vollständig in die Integration eingehen.

<a name="rueckkopplung"></a>

## 6. Selektive Rückkopplung und autonomer Betrieb

### 6.1 Erneute Verarbeitung eines Inhalts

Starke positive Kanten auf einem Rückweg erhöhen bei passenden aktiven Sendern die Wahrscheinlichkeit, dass eine Reaktion erneut aufgegriffen wird. Wiederholte Umläufe können diesen Weg stärken, solange der Hebb-Impuls überwiegt. Negative Beiträge, die individuelle Erregbarkeit und gleichzeitig aktive Muster können den Umlauf unterbrechen. Relevanz ist in diesem Sinn eine Wirkung der entwickelten Struktur in der aktuellen Situation. Häufig wieder aufgegriffene Zusammenhänge können dadurch häufiger verstärkt werden. Bei anderen kann die globale Hemmung überwiegen und mit sinkendem Gewicht der strukturelle Abbau wahrscheinlicher werden. Welche Teile erneut wirksam werden, ergibt sich aus der neuronalen Dynamik selbst. Eine explizite Relevanzbewertung ist dafür entbehrlich.

**Bei laufender Einspeisung.** Auch ein fortlaufender Datenstrom lässt jede gezogene Reaktion zuerst in die Integration eingehen. An der anschließenden Schreibgrenze können eintreffende Bits Teile der Startaktivität für die nächste Rechnung ersetzen. Ein innerer Gedankengang kann über die übrigen Positionen fortbestehen oder nach Ende der Einspeisung aus erhaltenen Beziehungen rekonstruiert werden. Ebenso kann der neue Reiz stärker wirksame Pfade anregen. Integration erhält die Lerngelegenheit, garantiert aber keine spätere Wiederkehr eines Inhalts.

Die Wahrscheinlichkeit eines einzelnen internen Reaktionsbits ist mathematisch definiert. Für einen Inhalt muss zunächst beobachtbar festgelegt werden, wann *derselbe Gegenstand* wieder aufgegriffen wurde. Dass jede Aktivität die nächste Rechnung beeinflusst, genügt dafür nicht.

**Kriterium für die Auswertung.** Vor dem Versuch werden Inhalt, Zeitfenster und ein beobachtbares Merkmal festgelegt. Beispielsweise könnte sich an einer späteren internen Reaktion ablesen lassen, welcher von zwei vertrauten Wortklängen zuvor intern entstanden ist. An unabhängigen Beispielen muss das Merkmal die Inhalte auch bei verändertem Muster unterscheiden. Eine unveränderte Übernahme als Startbit, eine zufällige Neuziehung desselben Musters oder eine allgemeine Erhöhung der Aktivität reichen als Nachweis nicht aus.

**Kausaler Vergleich.** Von demselben integrierten Zustand aus zwei Läufe mit gleichen äußeren Daten und gekoppelten Zufallszahlen fortsetzen. Den fraglichen Inhalt nicht erneut einspeisen. Nur in einem Lauf kurz den vermuteten Rückweg unterbrechen. Eine gleich starke Störung abseits dieses Wegs kontrolliert allgemeine Aktivitätsverluste. Zeitlich gemischte Zuordnungen und eine unabhängig wiederholte äußere Darbietung dienen als weitere Kontrollen. Fällt das passende Merkmal in einer später gezogenen Reaktion bei der gezielten Unterbrechung spezifisch häufiger aus, spricht dies für eine kausale Wiederverarbeitung. Unmittelbare Fortsetzung über erhaltene Aktivität und späterer Abruf über eine Lernspur werden getrennt geprüft. Eine Gewichtsänderung allein zeigt noch keinen Abruf.

Das Verfahren liefert statistische Evidenz über viele Läufe. Es entscheidet weder über das Erleben eines Einzelfalls noch über die philosophische Identitätsthese. Die Auswertung fügt dem neuronalen Kern keine Schwelle und keinen Mechanismus zur Auswahl bewusster Inhalte hinzu.

**Messbeispiel.** Für ein wiedererkennbares Teilmuster ein Zeitfenster festlegen und Wiederkehr, Dauer und Veränderung über mehrere Durchläufe erfassen. Zeitlich gemischte Muster, kontrollierte äußere Wiederholungen und ein kurz unterbrochener Rückweg helfen, Zufall, erneute Einspeisung und intern verursachte Wiederkehr zu unterscheiden. Unter der vereinfachenden Annahme einer konstanten bedingten Fortsetzungswahrscheinlichkeit $`0\le q<1`$ gilt für die Zahl weiterer Umläufe $`K`$ die Beziehung $`P(K\ge k)=q^k`$ und $`\mathbb E[K]=q/(1-q)`$. Dies ist ein Vergleich für die Auswertung. Im lernenden Netz verändert sich die Wahrscheinlichkeit mit dem Verlauf.

### 6.2 Unmittelbare und verzögerte Rückkopplung

```mermaid
flowchart TD
    R["Eigene Reaktion wird integriert"] --> A["Muster ist noch aktiv"]
    A -->|tragfähiger Rückweg| J["Erneute Verarbeitung im nächsten Schritt"]
    A -->|konkurrierender Reiz| C["Ein anderer Inhalt setzt sich durch oder verbindet sich mit dem ersten"]
    R --> S["Muster erlischt, erlernte Beziehungen bleiben"]
    S --> T["Ein anderer Gedanke oder ein äußerer Hinweis"]
    T --> P["Teilpfad reaktiviert früher sensorisch geprägte Neuronen"]
    P --> L["Rekonstruktion im heutigen Kontext wird integriert"]
    L --> F["Erneute Verarbeitung eines Bildes, Klangs oder Ablaufs"]
    P --> V["Überlappende Wege können verschiedene Episoden vermischen"]
```

Eine leise Stimme kann zunächst wenig Aufmerksamkeit finden und trotzdem Beziehungen verändern. Erkennt das Netzwerk später den Sprecher in einem anderen Zusammenhang, kann es die frühere Klangfolge teilweise rekonstruieren. Jetzt gelten die inzwischen erworbenen Assoziationen. Deshalb kann eine seinerzeit kaum rückgekoppelte Erfahrung später hohe Relevanz erhalten. Überdauert kein hinreichender Pfad, bleibt dieser Abruf aus.

### 6.3 Verarbeitung ohne äußeren Reiz

Bleiben neue Eingangsimpulse aus, gehen die Reaktionsbits der überlebenden Neuronen unverändert in die nächste Rekombination ein. Der Kern führt $`Z_t=W_tX_t+B_t`$ und die gewöhnlichen Ziehungen weiter aus. Selbst bei $`X_t=0`$ ist $`p_i=\sigma(\beta b_i)>0`$ für endlichen Bias. Dadurch kann spontan ein Muster beginnen. Über erhaltene Verbindungen kann es frühere sensorische oder handlungswirksame Muster aufgreifen. Auch solche intern erzeugten Übergänge werden integriert. Ob dabei strukturierte Gedankenfolgen, zufällige Aktivität oder starre Schleifen entstehen, lässt sich an ihrem Verlauf und ihren Folgen untersuchen.

<a name="umgebung"></a>

## 7. Adapter, Handlung und Entwicklungsumgebung

### 7.1 Anfangsbedingungen und Erfahrung

**Festgelegt** sind eine entwicklungsfähige Grundstruktur, ein bidirektionaler Adapter für technische Lese- und Schreibzugriffe, die rekurrente Verarbeitung und die Regeln für Lernen und Regulation. Die individuelle Persönlichkeit, das erworbene Wissen, eine Sprache und komplexe Wünsche sollen sich während des Betriebs ausbilden. Die Entwicklungsbedingungen umfassen die Anfangsstruktur, das sensorische und soziale Umfeld sowie die interne Rekombination. Die Bedeutung der inneren Rekombination zeigt sich daran, dass selbst zwei Netze mit ähnlicher Umwelt durch unterschiedliche intern aufgegriffene Reaktionen auseinanderlaufen können.

**Beispiel für die Initialisierung.** Ein mögliches Netzwerk startet mit $`N_0=1\,000`$ Neuronen, einer Verbindungsdichte von $`1\,\%`$, schwachen zufälligen Gewichten zwischen $`0{,}01`$ und $`0{,}1`$ auf vorhandenen Kanten und leicht negativen Biaswerten. Für eine erste Simulation mit einzeln nachvollziehbaren Aktivierungswegen kommen auch 100 Neuronen infrage. Die erforderliche Größe hängt von der Aufgabe ab und ist empirisch offen. Die binären stochastischen Neuronen übernehmen Prinzipien von gewichteter Summierung, Rekurrenz und intrinsischer Plastizität. Ihre diskreten Schritte bilden keine detaillierte biologische Zellphysiologie ab.

Der Entwurf sieht lebenslanges lokales Lernen vor. Die von außen gestaltbaren Größen sind Reize, Interaktionspartner und die Konsequenzen von Handlungen. Ein klassischer Trainingslauf mit festem Datensatz, vorgegebener Fehlerfunktion, Backpropagation oder direkter Vorgabe erwünschter Gewichte gehört nicht zum Entwicklungsprinzip. Dass ein Entwickler Gewichte technisch verändern kann, ist für kontrollierte Vergleichsversuche nützlich. Solch ein Eingriff ist von einer durch das Netzwerk erworbenen Erfahrung zu unterscheiden.

Ein äußerer Kreis entsteht, wenn ausgelesene Aktivität eine Handlung auslöst und deren Folgen wieder als Erfahrung in das Netz gelangen. Eine Bewegung verändert etwa das nächste Kamerabild. Innere Rückkopplung ist auch bei unbewegter Kamera, ruhendem Körper und fortlaufender Auslesung möglich.

Die frühe Umgebung kann wiederkehrende Licht- und Tonmuster anbieten, dann Handlungen mit beobachtbaren Folgen ermöglichen und schließlich einen Partner einbeziehen. Neugier, Stabilitätssuche, die Hinwendung zu Reizen, die Auflösung von Widersprüchen oder soziale Präferenzen sind mögliche Verhaltensweisen. Der Kern setzt dafür weder eine Belohnungsfunktion noch Zielzustände oder Motivationseinheiten voraus. Er lässt offen, ob die Beziehungen zwischen Wahrnehmungen, Handlungen und ihren Folgen ausreichen, damit sich solche Präferenzen entwickeln.

### 7.2 Universeller bidirektionaler Adapter

**Der Adapter standardisiert die Kommunikation mit der Umwelt. Die interne Informationsverarbeitung kann eigene Repräsentationen entwickeln.** Ein Kanalvertrag verbindet technisch festgelegte Neuronenadressen mit Geräten, Dateien, simulierten Umwelten und anderen Netzwerken. Auf dem Eingangsweg erfasst er beispielsweise Kamerabilder, Audioblöcke, Text, Berührungen, Position, Bewegung, Temperatur oder digitale Ereignisse. Technische Kodierer können Bilder rastern, Werte quantisieren, Zeichen in einer festen Zeichenkodierung übertragen und Zeitserien in Blöcke gliedern. Der Adapter ordnet die binären Nutzfelder den konfigurierten lebenden Neuronen zu. Das Rahmenformat ist in beiden Übertragungsrichtungen dasselbe. Das Netz muss weder Dateiformat noch Herkunft kennen, um seine Regeln anzuwenden. Eine stabile Kanalbelegung kann Unterschiede der Modalitäten trotzdem erlernbar machen.

Auf dem Ausgangsweg liest der Adapter nach der Integration die zugeordneten Reaktionsbits, füllt Nutzfelder, ergänzt Header und Abschluss und setzt die Codes in Signale, Laute, Bewegungen oder Nachrichten um. Eingangsseitig erfasst, kodiert, prüft und puffert er Daten bis zur Schreibphase. Damit sind zeitliche Organisation, binäre Kodierung und Dekodierung sowie die Zuordnung in beiden Richtungen technische Aufgaben.

Der Adapter verändert weder Gewichte noch Kanten. Er bewertet keine Bedeutung oder Relevanz, setzt keine Ziele, wählt keine zweckmäßige Handlung und liefert weder Belohnungen noch Trainingssignale. Bei Sprache kann er Artikulationsparameter in Schall umsetzen. Welche Lautfolge entsteht, bestimmen die ausgelesenen Bits. Sprachliche Inhalte erzeugen oder vervollständigen und andere kognitive Leistungen vorwegnehmen gehört nicht zur Schnittstelle. Lernen erfolgt durch die neuronalen Regeln an Erfahrungen aus interner Verarbeitung und Umweltinteraktion.

**Unabhängigkeit des Kerns.** Kamera, Mikrofon, Textdatei, Roboter und Simulation unterscheiden sich in Erfassung und Umsetzung. Die neuronalen Regeln arbeiten für jede Modalität mit derselben binären Aktivität und sind unabhängig von Betriebssystem, Programmiersprache, Datenformat und Prozessor. Ob erworbenes Verhalten einen Gerätewechsel überdauert, hängt von der Zuordnung, zeitlichen Auflösung und den neuen Handlungsfolgen ab.

| Externe Schnittstelle | Interne neuronale Verarbeitung |
|---|---|
| Standardisiertes binäres Rahmenformat | Frei entwickelbare, verteilte Aktivierungsmuster |
| Definierte Nutzdatenfelder | Individuell erlernte Repräsentationen |
| Feste Lese- und Schreibzuordnungen je Kanalvertrag | Veränderliche funktionale Beziehungen, auch an den adressierten Neuronen |
| Vereinbarte Ein- und Ausgabebreite je Konfiguration | Dynamische Anzahl von Neuronen und Verbindungen |
| Technisch dekodierbare Signale und Befehle | Inhalt einer inneren Aktivitätsfolge kann für Außenstehende unbestimmt sein |

Nur die vereinbarten Positionen haben eine technische Bedeutung als Nutzbits. Andere Neuronen können etwa zur Erinnerung an eine Person beitragen, ohne ein bestimmtes Pixel oder Zeichen darzustellen. Auch ein festes Mikrofonbit kann zusätzlich Teil eines inneren Rückwegs werden. Ein solcher interner Zusammenhang wird über die Schnittstelle erst dann als Wort oder Handlung zugänglich, wenn er passende Aktivität an den dafür ausgelesenen Positionen hervorbringt.

<a name="rahmen"></a>

### 7.3 Datenrahmen und handlungsfreie Ausgaben

**Festgelegt** ist, dass das gemeinsame binäre Format auch dann einen gültigen Zustand ohne externe Handlung darstellen kann, wenn jeder Takt ausgelesen wird. **Vorgeschlagen** ist der folgende Rahmen. Innerhalb einer Version regelt der Kanalvertrag die Felder und die technische Wirkung ihrer Werte.

```text
[Header mit Version] [Kanalbeschreibungen] [Nutzdaten A] [Nutzdaten B] […] [Rahmenende]
```

| Bestandteil | Verantwortung des Adapters | Bezug zu den Neuronen |
|---|---|---|
| Header und Kanalbeschreibung | Version erkennen, Kanäle und Felder zuordnen, bei Bedarf Längen und Zeitbezug prüfen | Dienen dem Parsen und der zeitlichen Zuordnung. |
| Binäre Nutzfelder | Bits in vereinbarter Reihenfolge kodieren bzw. auslesen | Nur hierfür vereinbarte Bits werden in $`X`$ geschrieben oder aus $`X`$ gelesen. |
| Rahmenende und Abgrenzung | Ein vollständiges Paket erkennen, unvollständige Felder nach Protokoll behandeln | Leere, fehlende oder ungültige Daten rechtfertigen kein Nullsetzen eines ganzen Musters. |

Feste Feldlängen erlauben eine eindeutige Zerlegung. Variable Felder brauchen etwa vorangestellte Längen oder eindeutig maskierte Trenner. Meldet ein gültiger Eingangsrahmen die drei Nutzbits `101`, setzt der Adapter in der Schreibphase die drei vereinbarten Neuronen auf 1, 0 und 1. Für ein fehlendes Eingabefeld erfolgt kein Schreibzugriff. Beim Senden erzeugt der Adapter die Rahmeninformationen selbst.

**Beispiel für einen Bewegungskanal.** Zwei ausgelesene Bits bilden in jedem Takt ein vollständiges Nutzfeld. Die Tabelle zeigt eine mögliche Belegung.

| Gelesene Bits | Vereinbarte Wirkung |
|---|---|
| `00` | Kein neuer Bewegungsbefehl. |
| `01` | Einen Schritt nach links auslösen. |
| `10` | Einen Schritt nach rechts auslösen. |
| `11` | Eine laufende Bewegung ausdrücklich anhalten. |

Liefert der Kanal dreimal `00` und dann `01`, hat der Adapter vier gültige Rahmen übertragen. Erst der vierte löst einen Schritt aus. In den ersten drei Takten können wechselnde interne Muster eine Handlung vorbereiten und Verbindungen verändern. Ein neutraler Wert lässt eine frühere Bewegung gemäß Gerätevertrag auslaufen oder fortbestehen. Ein ausdrücklicher Stopp ist selbst ein Befehl. Bei mehreren Kanälen kann ein Kanal neutral bleiben, während ein anderer wirkt. Fehlende Übertragung, Geräteausfall und eine gültig übertragene neutrale Belegung sind technisch unterscheidbar.

**Zufallshäufigkeit des neutralen Codes.** Seien $`p_1,p_2`$ die Wahrscheinlichkeiten der beiden internen Reaktionsbits bei einem festgehaltenen Startzustand. Für zwei unverändert zugeordnete, ausgelesene Neuronen ohne Populationsumbau in diesem Beispiel folgt aus der bedingten Unabhängigkeit

```math
P(00)=(1-p_1)(1-p_2).
```

Alle Wahrscheinlichkeiten in diesem Beispiel gelten bedingt auf denselben Zustand. Bei $`p_1=p_2=0{,}5`$ hat jedes der vier Muster 25 % Wahrscheinlichkeit. Schon ohne Lernen beträgt die Wahrscheinlichkeit für einen Befehl also 75 %. Auf einen Schritt entfallen 50 % aller Ziehungen, auf einen Stopp 25 %. Ein Stopp beendet nur dann eine Bewegung, wenn das Gerät sich gerade bewegt. Über wechselnde Zustände hinweg muss der Mittelwert des bedingten Produkts bestimmt werden. Ein Produkt zweier zeitlich gemittelter Einzelraten kann ein anderes Ergebnis liefern.

**Auslesung nach einer Populationsprüfung.** Bezeichne $`V`$ das Ereignis, dass beide ursprünglichen Neuronen überleben und ihre eigenen Reaktionsbits gültig ausgelesen werden. Bei festem Startzustand und $`P(V)>0`$ gilt für diese Auslesungen

```math
P(00\mid V)=\frac{P(00\cap V)}{P(V)}.
```

Die Reaktion kann über die Kontaktbildung die Überlebenschancen beeinflussen. Dann kann sich der Neutralanteil unter den gültigen Auslesungen vom Anteil unter allen Ziehungen unterscheiden. Bei sicherem Auslesen beider ursprünglichen Bits stimmen die Anteile im Erwartungswert überein.

**Zahlenbeispiel.** Zwei isolierte Neuronen starten mit $`00`$, Bias null und damit je $`p_i=1/2`$. Es gibt keine Geburten oder Neuzuordnungen. Nur bei der Reaktion $`11`$ entstehen in Variante B beide zulässigen Kontakte sicher. Anschließend erfolgt die Gesamtgradprüfung mit $`p_{\max}^{L}=1/2`$ und $`k_L=\ln 2`$. Die Todesziehungen seien bei gegebener Maske unabhängig, die Ausgabe beider Überlebenden sei sicher. Bei $`11`$ hat jedes Neuron Grad zwei und Todesrisiko $`1/8`$. Beide überleben mit Wahrscheinlichkeit $`49/64`$. Bei jedem anderen Muster haben beide Grad null und überleben gemeinsam mit Wahrscheinlichkeit $`1/4=16/64`$. Damit ergeben sich

```math
P(V)=\frac{49+3\cdot16}{256}=\frac{97}{256},\qquad
P(00\cap V)=\frac{16}{256},\qquad
P(00\mid V)=\frac{16}{97}\approx16{,}49\,\%.
```

Vor der Auswahl beträgt die Neutralwahrscheinlichkeit weiterhin 25 %. Ausfälle und Neuzuordnungen werden getrennt erfasst. Sie dürfen nicht als neutrale Ausgabe des ursprünglichen Paars gezählt werden.

Die Zahl aktiver Neuronen allein bestimmt die Handlungsrate nicht. So kann beim Wechsel von vielen intern aktiven Neuronen und einem neutralen Kanal zu wenigen aktiven Neuronen und dem Code `01` gerade ein neuer Befehl entstehen. Eine negative Kante senkt bei aktivem Sender die Wahrscheinlichkeit einer Eins an ihrem Empfänger. Ob dies einen Befehl unterdrückt oder eine für ihn nötige Null begünstigt, hängt von der vollständigen Kanalbelegung ab.

| Ebene | Woran sie im Beispiel zu erkennen wäre |
|---|---|
| Technisch mögliches Ausbleiben | Ein gültig übertragenes `00` lässt den Aktor ohne neuen Befehl. |
| Zufälliges Ausbleiben | Bei gleichen Ziehbedingungen tritt `00` mit der berechneten Grundwahrscheinlichkeit auf. |
| Strukturell bedingtes Ausbleiben | Gewichte und Bias begünstigen im vorliegenden Zustand die neutrale Belegung. Das kann schon an der Anfangsstruktur liegen. |
| Erlernte situationsabhängige Impulskontrolle | Nach Erfahrung kann dasselbe Netz bei ähnlichem Handlungsanreiz je nach Kontext zurückhalten oder ausführen. |
| Bewusstes Unterlassen gemäß Identitätsthese | Das Netz verarbeitet den eigenen, bereits integrierten Handlungsimpuls tatsächlich erneut. Die neutrale Ausgabe allein gibt darüber keinen Aufschluss. |

Die konkrete Belegung, der Lesetakt und die Wirkung wiederholter Befehle bleiben **offen**. Kontinuierliche Stellgrößen brauchen ebenfalls eine festgelegte Darstellung für ausbleibende Anregung. Im Netz selbst können gelernte Verbindungen bewirken, dass gerade ein handlungsfreies oder ein handlungswirksames Muster anliegt. Der Adapter führt den Vertrag bei beiden aus.

<a name="datenstroeme"></a>

### 7.4 Eingangsimpulse und kontinuierlicher Betrieb

Der Adapter hält eintreffende Daten samt Zeitbezug bis zur Schreibphase bereit. Dann genügen gültige Paare aus Neuronenadresse und Bit. Eine Gültigkeitsmaske ist technische Buchhaltung des Adapters.

| Nach Integration und fälliger Auslesung | Wirkung auf die nächste Startaktivität |
|---|---|
| Gültiges Bit 1 | Das adressierte Neuron ist zu Beginn der Rekombination aktiv. Alle vorhandenen ausgehenden Kanten tragen gemäß ihrem Gewicht bei. |
| Gültiges Bit 0 | Das Neuron ist zu Beginn inaktiv. Seine ausgehenden Beiträge sind in dieser Rechnung null. |
| Keine neuen Daten | Ein überlebendes Neuron behält sein internes Reaktionsbit. Ein fehlendes Feld erzeugt weder eine Null noch eine Wiederholung des letzten Sensorwerts. |

**Beispiel mit überlappender Kanaladresse.** Ohne Populationsumbau werde $`X_{t+1}^{\mathrm{int}}=(1,1,0,1)^\top`$ gezogen. War Neuron 1 in $`X_t`$ aktiv, ergibt sich für eine vorhandene Kante von 1 nach 2 ein gerichteter Hebb-Treffer, für eine Kante von 1 nach 3 keiner. In die eigenen Aktivitätsmittel von 2 und 3 gehen entsprechend eine Eins und eine Null ein. Beim Auslesen der Positionen 2 und 3 überträgt der Adapter `10`. Erst jetzt setzt ein gültiger Eingangsrahmen Position 2 auf 0 und Position 3 auf 1. Damit ist $`X_{t+1}=(1,0,1,1)^\top`$. Am nächsten Start zählt die Referenz die Paare 1 mit 3, 3 mit 4 und 1 mit 4, jeweils in beiden Richtungen. Die ersten beiden sind durch den Schreibzugriff hinzugekommen, das dritte war bereits in der internen Reaktion aktiv. In der nächsten Rekombination trägt der dritte Sender bei, der zweite bleibt inaktiv. Beide ziehen ihre *nächste interne Reaktion* wieder probabilistisch. Ein länger anliegender Sensorwert erfordert wiederholte Schreibzugriffe nach den jeweiligen Integrationen.

```mermaid
flowchart TD
    E["Kamera, Mikrofon, Berührung oder Partner"] --> Q["Rahmen prüfen und bis zur Schreibphase puffern"]
    X["Startaktivität einschließlich der zuletzt gesetzten Bits"] --> K["Interne Wege rekombinieren und neue Reaktion ziehen"]
    K --> L["Übergang und Paare der Reaktion integrieren, fälligen Umbau abschließen"]
    L --> A["Lesephase für feste Ausgabefelder"]
    A --> S["Anschließende Schreibphase für feste Eingabefelder"]
    Q -->|fällige gültige Bits| S
    S --> X
    A -->|bei fälliger Ausgabe| F["Reaktionsbits gemäß Kanalvertrag dekodieren"]
    F -->|neutrale Belegung| H["Kein neuer Befehl"]
    F -->|passendes Muster| B["Sprache, Bewegung oder digitales Signal"]
    B -->|beobachtbare Folge| E
    L -.->|Wachstum bei gleicher Feldbreite| N["Neue interne Neuronen können sich mit adressierten und übrigen Neuronen verbinden"]
    N -.->|erlernte Wege im nächsten Takt| K
```

Ein Kamerabild kann mehrere neuronale Schritte überspannen, während das Mikrofon bereits mehrere neue Blöcke liefert. Zeitmarken und Puffer können Beobachtungen einem gemeinsamen Fenster zuordnen. Ihre Auflösung beeinflusst, ob Bild und Laut als gleichzeitig oder aufeinanderfolgend gelernt werden. Ohne neue Daten bleibt der autonome Takt aktiv. Während eines Datenstroms können intern andere Erinnerungen reaktiviert, Kanten gebildet und verändert und Ausgaben erzeugt werden. Lernen läuft im selben Betrieb wie die Anwendung. Pulsdauer, Abtastraten, Haltezeit, Puffergrenzen, Überlastpolitik, Behandlung verspäteter Rahmen sowie Ausgabezeitpunkte bleiben offen. Treffen mehrere Quellen gleichzeitig auf dieselbe Adresse, muss der technische Kanalvertrag den Konflikt eindeutig auflösen.

**Kontinuierlich und echtzeitfähig.** Ein dauerhaft laufender diskreter Takt gewährleistet fortlaufende Verarbeitung. Ob ein bestimmter Bild-, Audio- oder Aktorkanal seine Frist einhält, ist eine messbare Eigenschaft der gesamten Kette aus Erfassung, Pufferung, Berechnung, Lernen und Ausgabe. Dichte, Aktivität, Zahl gleichzeitig aktiver Paare, Populationsumbau und Hardware können die Dauer einzelner Schritte stark schwanken lassen.

### 7.5 Kanaladressen bei dynamischer Größe

**Feste Datenbreite, veränderlicher Bestand.** Ein Netz kann beispielsweise von 10.000 auf 100.000 Neuronen wachsen, während dieselben Eingabe- und Ausgabefelder dieselbe Breite behalten. Neue Neuronen brauchen keine Kanaladresse. Über ihre Kanten können sie an bestehenden Erinnerungen, inneren Folgen oder Handlungen mitwirken. Zusätzliche Kapazität und neue Fähigkeiten sind mögliche Entwicklungsfolgen. Ein weiterer Sensor oder Aktor erfordert passende Zuordnungen und bei geändertem Rahmen gegebenenfalls eine neue Protokollversion. Die neuronalen Regeln gelten in beiden Konfigurationen weiter.

**Implementierungsvariante.** Ein Kanal kann dauerhafte Neuronen-IDs adressieren. Eine Tabelle übersetzt lebende IDs in die aktuellen Zeilen und Spalten von $`M`$ und $`W`$ und in die Positionen von $`X`$, $`B`$ und $`\bar X`$. Werden nach dem Tod eines Neurons Einträge verdichtet, folgen die Zuordnungen der Identität. Eine neue Zelle erhält eine neue ID. Sonst könnte etwa ein bisheriges Mikrofonbit nach dem Entfernen einer Zeile unbemerkt einen ganz anderen Pfad anregen. Für einen verlorenen Endpunkt braucht der Adapter eine dokumentierte Regel, etwa Freilassen des Feldes mit Gültigkeitsangabe oder bewusste Neuzuordnung an einer Taktgrenze. Was im Ausgabeformat einen ausgefallenen Kanal kennzeichnet und wie sich eine Neuzuordnung auf erworbenes Verhalten auswirkt, ist zu prüfen. Ausgelesene und beschriebene Neuronen bleiben Teil der normalen Struktur- und Populationsdynamik.

### 7.6 Speicherbedarf und laufende Kosten

Mit $`N`$ Neuronen besitzt eine dichte Matrix $`N^2`$ Speicherplätze. Bei $`10^6`$ Neuronen wären das allein für eine Float32-Gewichtsmatrix etwa 4 TB in dezimaler Zählung. Bei durchschnittlich 100 Eingängen pro Neuron existierten dagegen $`10^8`$ Kanten. Eine dünn besetzte Darstellung oder dynamische Nachbarschaftslisten können mit $`O(N+C)`$ Zustand auskommen. Neben Gewichten kosten Ziel- oder Quellindizes, Neuronenidentitäten und die Verwaltung des Umbaus Speicher.

Für die reine Signalübertragung genügt es, die ausgehenden Kanten gerade aktiver Sender zu summieren. Auch ein Neuron ohne gerade eintreffendes Signal muss seine biasabhängige Chance auf spontane Aktivierung behalten. Biaspflege und stochastische Ausgänge kosten in einer einfachen synchronen Fassung $`O(N)`$ pro Schritt. Ein globales Hemmungsereignis kann $`O(C)`$ Kanten betreffen. Pro Momentaufnahme kann die Suche unter $`m`$ gleichzeitig aktiven Neuronen bis zu $`m(m-1)`$ gerichtete Paare prüfen, bei 1.000 aktiven Neuronen also 999.000. Eine schnellere Repräsentation muss gegen die unoptimierte Dynamik geprüft werden. Der Dauerbetrieb kann Einsparungen pro Schritt aufzehren.

**Mögliche Implementierung.** Ein kleiner Referenzkern lässt sich mit Python und NumPy aufbauen. SciPy bietet Datenstrukturen für dünn besetzte Matrizen, NetworkX kann die Verschaltung darstellen und Matplotlib die Aktivitätsverläufe. Für größere, parallelisierbare Berechnungen kommt PyTorch infrage. Zur Beurteilung einer Implementierung zählen Rechenzeit, Speicherbedarf, Kantenzahl und erworbene Leistung auf derselben Aufgabe.

<a name="emergenz"></a>

## 8. Potenziell emergente Eigenschaften

Frühere Erfahrungen prägen die Verschaltung des Netzes und beeinflussen so, wie es auf seine Umwelt reagiert. Durch sein Handeln kann das Netz wiederum verändern, was es als Nächstes wahrnimmt und lernt. Welche Fähigkeiten könnten sich aus diesem Zusammenspiel im Laufe seiner Entwicklung ergeben?

Die folgenden Eigenschaften sind **empirisch unbestätigte Hypothesen für dieses Netzwerk**. Bei jeder geht es um den Übergang von einer definierten Regel zu einer möglichen Leistung. Eine veränderte Verbindung ist messbar. Ob sie eine Erinnerung trägt, zeigt sich etwa daran, dass ein Teilreiz die frühere Erfahrung in einem neuen Zusammenhang wieder nutzbar macht. Bei subjektivem Erleben kommt eine philosophische Deutung hinzu.

[Wahrnehmung und Gedächtnis](#wahrnehmung) · [Persönlichkeit und Aufmerksamkeit](#persoenlichkeit) · [Bewusstsein und Selbstbezug](#bewusstsein) · [Wille und Handlung](#wille) · [Wissen und Zeit](#wissen) · [Sprache und Kultur](#kultur) · [Eigenschaften des Gesamtsystems](#gesamtsystem) · [Informationskompression](#informationskompression) · [Sensorische Substitution und Reorganisation](#sensorische-substitution)

<a name="wahrnehmung"></a>

### 8.1 Wahrnehmung, Bedeutung und Gedächtnis

Beim Betrachten eines Bildes können Erinnerungen wach werden. Umgekehrt könnten frühere Erfahrungen schon mitbestimmen, wohin der Blick zuerst fällt.

**Wahrnehmung.** Wenn ein Beobachter zuerst die Fassade und ein anderer zuerst den Hund im selben Bild aufgreift, sind die geschriebenen Bildbits zunächst identisch. Erst die unterschiedlichen Rückwege, Gewichte und Biaswerte verändern, wohin sich die Aktivität ausbreitet. Frühere Erfahrungen mit Gebäuden oder Tieren könnten so eine individuelle Wahrnehmung prägen. Prüfbar wäre der Unterschied an Blick- oder Handlungsfolgen, wenn Auslesezuordnung, Bilddaten und momentaner Kontext vergleichbar sind.

**Mustererkennung.** Eine bekannte Stimme wiederzuerkennen bedeutet, auf verschiedene Aufnahmen derselben Person ähnlich zu reagieren. Überlappende Bitpositionen können dieselben Kanten ansprechen und beim Lernen andere, variierende Teilmuster an einen gemeinsamen Pfad binden. Mit wachsender Erfahrung könnte ein unvollständiges Signal für den Abruf genügen. Erkennung muss an neuen Aufnahmen gelingen und bei einer anderen Stimme differenzieren. Ein reines Wiederholen exakt derselben Bits prüft lediglich Reproduzierbarkeit.

**Multimodales Verständnis.** Ein gehörtes Geräusch kann eine Erwartung darüber wecken, *was zu sehen sein wird*. Stabile Kanalzuordnungen und überlappende Zeitfenster erlauben Hebb-Verbindungen zwischen den an Klang und Bild beteiligten Mustern. Bleibt bei zeitversetztem Eingang eine interne Spur des ersten Reizes aktiv, kann die Reaktion auf die Kombination zusätzliche gerichtete Beziehungen festigen. Eine stärkere Prüfung als simultane Koaktivierung ist der Transfer von einer Modalität zur anderen bei zurückgehaltenem Kanal. Gemeinsamer Hintergrund oder feste Paketfolge können einen scheinbaren Transfer erklären.

**Assoziation.** Eine bisher unbekannte Assoziation kann auch ohne äußere Paarung entstehen. Werden zwei Erinnerungsteile erstmals in einer internen Reaktion gleichzeitig aktiv, können Kontakte zwischen ihnen schon vor dem nächsten Reiz entstehen. Wiederkehrende zeitliche Folgen stärken gerichtete Wege. Ist die Verknüpfung tragfähig, reicht später ein Teilreiz, um die Wahrscheinlichkeit eines passenden Folgemusters zu erhöhen. Ob eine solche Assoziation die Außenwelt zuverlässig beschreibt, hängt auch davon ab, welche Gegenbeispiele das Netzwerk erlebt.

**Bedeutung.** Was „Apfel“ für ein Netz bedeutet, könnte sich aus Beziehungen zu Form, Farbe, Geschmack, Greifen und sozialem Gebrauch des Wortes ergeben. Ein Wort hätte funktionale Bedeutung, wenn es in einem anderen Kontext passende Erwartungen und Handlungen anregt. Neue Erfahrungen oder ein anderer aktueller Kontext können verändern, welche dieser Beziehungen überwiegen. Das Beispiel beschreibt verteilte Repräsentationen, bei denen ein Begriff viele Neuronen beanspruchen kann.

**Gedächtnis.** Die erhaltene Verschaltung und ihre Gewichte tragen die Annahme, dass frühere Ereignisse später wieder wirksam werden können. Wiederholt gemeinsam oder nacheinander aktive Gruppen erhalten bei ausreichender Verstärkung belastbarere Verbindungswege. So kann auch nach einer längeren Pause ein Teilreiz eine gelernte Folge auslösen. Der Bias bewahrt zusätzlich eine Spur vergangener Aktivitätsraten. Die Zuverlässigkeit eines inhaltlichen Erinnerns lässt sich erst durch Abruf nach zwischenzeitlich anderen Erfahrungen beurteilen.

**Erfahrung.** Eine Erfahrung ist die verbleibende Veränderung durch einen konkret erlebten Übergang. Führen Stimme und Gesicht zunächst zu einer internen Reaktion und folgt darauf eine Antwort des Vaters, kann jeder dieser Übergänge andere Beziehungen prägen. Zwei Netze integrieren denselben Reiz in unterschiedliche Vorgeschichten. Die Anwendung der Lernregel garantiert weder eine dauerhaft abrufbare Spur noch eine richtige Deutung des Ereignisses.

**Lernen.** Ein vergleichbarer Anlass hat nach der Entwicklung eine andere funktionale Wirkung. Koaktivität kann dabei einen Kontakt bilden, eine zeitliche Folge seine Richtung festigen und die Integration der eigenen Reaktion die nächste Verarbeitung verändern. Aussagekräftig ist eine wiederholbare Veränderung von Vorhersage, Abruf oder Verhalten über die einzelne Episode hinaus. In diesem funktionalen Sinn könnte das Netz aus eigenen Gedanken lernen. Ein späterer Abruf müsste zeigen, dass der innere Übergang wirklich eine neue nutzbare Beziehung hinterlassen hat. Auch ungeeignete Assoziationen können so erlernt werden.

**Assoziatives Erinnern.** Ein Teilreiz kann weitere Komponenten einer früheren Reaktion aktivieren, etwa die Gestalt einer Person beim Hören ihrer Stimme. Hinreichend starke und erhaltene Pfade machen die Mustervervollständigung mit zunehmender gemeinsamer Erfahrung wahrscheinlicher. Das Netz rekonstruiert im aktuellen Kontext. Wie gut die Rekonstruktion zur früheren Episode passt, lässt sich an ausgelassenen Merkmalen prüfen.

**Spontane Erinnerung.** Eine intern entstandene Teilaktivierung kann dieselben Beziehungen ansprechen wie ein äußerer Hinweis. Ohne neue Schreibimpulse könnte das Netz deshalb auf eine frühere Szene zurückkommen und deren heutige Bedeutung anders einordnen. Ein Nachweis braucht die Entwicklungsgeschichte des Netzes und einen Vergleich mit zufälliger Musterähnlichkeit.

**Festigung.** Wird eine Spur wiederholt abgerufen, kann der dabei tatsächlich durchlaufene Pfad neue Hebb-Verstärkung erhalten und bei späteren Reizen leichter erreichbar werden. Eine intern entwickelte Repräsentation kann sich so festigen, wenn ihre Teilmuster in neuen Reaktionen wiederholt gemeinsam aktiv werden. Voraussetzung ist, dass die Verstärkung über die Zeit gegenüber Hemmung und Abbau trägt. Vergleichbare Erfahrungen mit und ohne Wiederabruf würden zeigen, ob die Erinnerung länger bestehen bleibt.

**Veränderung von Erinnerungen.** Beim Wiedererinnern wird die aktuelle Rekonstruktion integriert. Ein anfangs unbedeutendes Geräusch könnte dadurch nach einem späteren Erlebnis Teil der erinnerten Szene werden. Veränderte Gewichte erklären die mögliche Verschiebung zwischen ursprünglichem und erneut erzeugtem Muster. Ob das Ergebnis eine Ergänzung oder eine Verfälschung ist, hängt vom ursprünglichen Ereignis ab.

**Neubewertung.** Eine alte Szene kann nach weiteren Erfahrungen eine andere Handlung nahelegen. Werden ursprüngliche Reaktion, neue Kontextmerkmale und spätere Folgen gemeinsam wirksam, entstehen alternative Beziehungen für denselben Hinweisreiz. Das verbindet Erinnern mit Selbstkorrektur. Eine Verhaltensänderung durch bloßen Verlust der alten Spur würde für diese Deutung nicht genügen.

**Vergessen.** Eine früher abrufbare Beziehung kann allmählich oder nach einem strukturellen Eingriff unwirksam werden. Überwiegt die globale Absenkung gegenüber erneuter Verstärkung, können Gewichte negativ und Kanten gelöscht werden. Auch konkurrierende Pfade oder ein anderer aktueller Kontext können einen Abruf verhindern. Echten strukturellen Verlust kann man im Modell durch Prüfung von $`M`$ und verbleibenden Umwegen von vorübergehender Unzugänglichkeit unterscheiden.

**Wissenserhalt trotz Vergessens.** Eine Kante zu verlieren, eine Episode nicht mehr rekonstruieren zu können und einen gesamten Zusammenhang zu verlieren sind drei verschiedene Ereignisse. Eine konkrete Berührung der heißen Herdplatte kann vergessen oder nie erlebt worden sein. Das Wissen um die Gefahr kann dennoch aus Kochen, heißem Wasser und anderen Schmerzerfahrungen hervorgehen. Fällt der direkte Pfad Herdplatte → Schmerz weg, kann Herdplatte → Hitze → Schmerz weiterwirken. Im linearen Gedankenbeispiel ergibt $`0{,}8\cdot0{,}9=0{,}72`$ den Zweischrittbeitrag in $`W^2`$. Für die Aktivierungswahrscheinlichkeit im stochastischen, lernenden Netz müssen zusätzlich Bias, Sigmoid, Ziehungen und die zwischenzeitlichen Änderungen einbezogen werden.

**Sensorische Erinnerungen.** Eine ehemals vom Mikrofon adressierte Gruppe kann später über interne Kanten wieder aktiv werden. So könnte der Anblick einer Person eine klangähnliche Repräsentation erzeugen, obwohl kein Audiobit geschrieben wurde. Das setzt voraus, dass erlernte Rückwege erhalten sind und der erneute Klang nicht lediglich durch eine wiederholte Eingabe entsteht. Die Ähnlichkeit zum ursprünglichen Klang ist messbar, ein subjektives Hören folgt daraus nur innerhalb der Erlebenshypothese.

**Innere Bilder.** Ein Klang oder ein eigener Gedanke könnte Teile eines früher visuell geprägten Musters vervollständigen. Wiederholte Ansichten derselben Szene können dabei ein gemeinsames Gerüst festigen, das neue Einzelheiten aus dem Kontext aufnimmt. Ein Versuch kann während einer Phase ohne Kameradaten prüfen, welche zurückgehaltenen visuellen Merkmale aus den freien Zuständen rekonstruierbar sind. Einzelne Bildbits belegen noch keine zusammenhängende bildliche Vorstellung.

**Rekonstruktion vergangener Situationen.** Ein Hinweis auf den Vater könnte Person, Raum, Stimme und erwartbare Antwort über mehrere Schritte wieder verbinden. Gleichzeitige Beziehungen tragen die Merkmale zusammen, gerichtete Beziehungen stützen den Ablauf. Das verbindet episodisches Erinnern mit zeitlicher Orientierung. Ähnliche Begegnungen können sich überlagern und eine zeitlich plausible, aber nie genau so erlebte Szene ergeben.

**Interferenz und Vermischung von Erfahrungen.** Wenn zwei Personen häufig im selben Raum auftreten, können Teile ihrer Kontexte auf denselben Kanten lernen. Beim späteren Abruf kann eine Stimme Merkmale beider Personen reaktivieren. Solche neuronale Interferenz kann eine richtige Teilantwort verdrängen, zugleich aber auch Generalisierung ermöglichen. Getrennte Prüfungen gemeinsamer und unterscheidender Merkmale zeigen, welcher Effekt überwiegt.

**Falsche Erinnerungen.** Eine Mischung kann sich durch erneute Integration und Rückkopplung so stabilisieren, dass ein nie vorhandenes Merkmal zuverlässig mit abgerufen wird. Ein passender Kontext macht diesen Abruf unter Umständen subjektiv vertraut. Vergleich mit der protokollierten ursprünglichen Situation trennt eine systematische falsche Rekonstruktion von zufälligem Rauschen. Spätere differenzierende Erfahrungen können die Spur verändern.

**Falsche Assoziationen.** Treffen zwei zuvor unverbundene Erinnerungsteile zufällig in einer internen Reaktion zusammen, kann die Lernregel auch dann eine folgenreiche Beziehung anbahnen, wenn es in der Umwelt keinen entsprechenden Zusammenhang gibt. Wiederholte innere Bestätigung könnte sie festigen, selbst wenn sie schlechte Vorhersagen liefert. Andere Erfahrungen, konkurrierende Pfade, Hemmung und Löschung können ihren Einfluss wieder mindern. Eine automatische Erkennung, welches Muster falsch ist, ergibt sich aus der Lernregel nicht.

<a name="persoenlichkeit"></a>

### 8.2 Persönlichkeit und Auswahl der Gedanken

Beide Betrachter aus [Abschnitt 8.1](#wahrnehmung) könnten sich später an den Hund und die Fassade erinnern. Warum kehren die Gedanken des einen immer wieder zu dem Tier zurück, während den anderen die Architektur beschäftigt?

**Persönlichkeit.** Umwelt, soziale Interaktionen und interne Rekombination prägen $`M`$, $`W`$ und $`B`$. Ein Netz, das gern erkundet, könnte dadurch wiederum andere Situationen aufsuchen und andere Erfahrungen sammeln. Über solche Schleifen könnten aus anfänglich gleichen Grundstrukturen stabile individuelle Präferenzen entstehen. Aussagekräftig wären Unterschiede, die über Wiederholungen und neue Situationen hinweg bestehen und über kurzfristige Zufallsschwankungen hinausgehen.

**Individualität.** Zwei Netze können selbst bei vergleichbarer Umwelt unterschiedliche Verläufe entwickeln. Frühe Zufallsziehungen und kleine Unterschiede im sozialen Feedback werden integriert und beeinflussen, welche Reize beide später selbst aufsuchen. Langfristige Unterschiede bei identischen Prüfbedingungen wären ein Hinweis auf solche Entwicklungspfade. Erst ein Vergleich mehrerer Netze je Umwelt zeigt, wie viel davon über Zufallsvariation hinausgeht.

**Individuelle Gedankenstrukturen.** Zwei Netze mit gleichem Kanalvertrag könnten dieselbe Aufgabe über verschiedene erlernte Zwischenmuster lösen. So könnte das Gesicht des Vaters in einem Netz zunächst seine Stimme, im anderen eine gemeinsam erlebte Handlung reaktivieren. Erhaltene Gewichte, neue Kontakte und wiederholte Integration könnten diese Unterschiede auch nach Ende des Reizes forttragen. Entscheidend wären über mehrere Episoden stabile, verhaltenswirksame Unterschiede bei kontrollierter Vorgeschichte. Eine bloß andere Nummerierung gleich funktionierender Neuronen wäre dafür kein Beleg.

**Relevanz.** Ein Ergebnis ist für das Netz in dem Maß relevant, in dem seine erlernten Beziehungen die weitere Verarbeitung beeinflussen. Im Bild mit Gebäude, Hund und Landschaft mag ein lange mit Architektur beschäftigter Betrachter zuerst die Fassade aufgreifen. Bei einem anderen dominiert der Hund. Die Unterschiede liegen in den aktivierbaren Beziehungen. Ein Bildpunkt trägt von sich aus keine persönliche Wichtigkeit.

**Selektive Aufmerksamkeit.** Während das Netz das Gesicht des Vaters sieht, können gleichzeitig andere Stimmen und die Spur einer eigenen Lautfolge aktiv sein. Die gewichteten Beiträge dieser Signale bestimmen zusammen mit dem Bias, wie wahrscheinlich jeder Empfänger aktiv wird. Ein über viele Schritte erworbener Pfad kann mehr passende Folgemuster anregen und konkurrierende über negative Kanten hemmen. Auswahl wäre nachweisbar, wenn ein Teilreiz Verhalten und spätere Erinnerung stärker beeinflusst als ein gleich intensiver anderer Reiz. Ein eigener Mechanismus, der Wichtigkeit zuteilt, ist dabei entbehrlich.

**Konzentration.** Tragen mehrere miteinander verbundene Gruppen denselben Gegenstand über längere Zeit, kann er auch zwischen neuen Reizen weiterverarbeitet werden. Wiederholte Integration kann die tragenden Wege stärken, während Biasanpassung und globale Hemmung ihre Dominanz begrenzen. Ein geeignetes Kriterium ist fortgesetzte aufgabenbezogene Leistung während einer kontrollierten Störung. Ein unbeweglicher Dauerzustand wäre dafür zu wenig.

**Aufmerksamkeitsbindung.** Ein persönlich vertrauter Laut kann weitere passende Gedächtnisspuren wecken, die wiederum zum ersten Muster zurückführen. Diese aus der Vorgeschichte entstandenen Rückwege könnten die Verweildauer beim Gegenstand erhöhen. Gemessen werden sollte die Zeit *nach* Ende des externen Pulses. Eine lange erzwungene Einspeisung kann sonst eine Bindung vortäuschen.

**Ablenkung.** Ruft ein unerwarteter Reiz bei den Empfängern stärkere oder breiter abgestützte Folgeaktivität hervor, kann ein anderer Gegenstand zum nächsten Bezugspunkt werden. Der ursprüngliche Gedankengang verliert damit Zeit oder bricht ab. Die Verschiebung müsste sich über die direkt geschriebenen Bits hinaus zeigen, etwa in einer veränderten Handlung oder Antwort. Derselbe Reiz kann bei anderer Vorgeschichte wirkungslos bleiben.

**Wechsel zwischen innerer und äußerer Aufmerksamkeit.** Während ein Bild eintrifft, kann eine innere Folge in anderen Teilen des Netzes weiterlaufen. Gewinnt ein erlernter Reizpfad an Einfluss, kann er die Aufgabe des inneren Kreises übernehmen. Sinkt sein Einfluss nach Pulsende, können erhaltene Rückwege den inneren Verlauf erneut anregen. Ob das Netz zwischen beiden tatsächlich flexibel wechselt, hängt von den jeweiligen Gewichten, dem Bias und der Zahl zu Beginn der Rekombination extern belegter Positionen ab.

**Unterdrückung konkurrierender Muster.** Eine aktive Quelle mit negativem Gewicht senkt die Aktivierungswahrscheinlichkeit ihrer Empfänger im internen Reaktionsschritt. Ein gedanklicher oder sensorischer Pfad könnte auf diesem Weg die Fortsetzung eines anderen erschweren. Solche hemmenden Kanten können durch die globale Regel entstehen und wegen ihres erhöhten Löschrisikos wieder verschwinden. Durch selektives Unterbrechen der betreffenden Kante lässt sich der Effekt von fehlender Erregung unterscheiden.

**Verdrängung aus dem Fokus.** Ein Ergebnis kann integriert bleiben, obwohl es gerade kaum zur nächsten Reaktion beiträgt. Ein konkurrierendes Muster, lokale Hemmung oder ein verschobener Bias können seine Rückkopplung zeitweise unwahrscheinlich machen. Seine spätere Reaktivierung durch einen Teilreiz spräche für erhaltene Spuren. Anders als beim strukturellen Vergessen ist dafür keine Kantenlöschung erforderlich.

**Vertiefung in interne Gedankenprozesse.** Ein vollständiger Rückweg kann weitgehend über extern unbelegte Positionen führen, während andere Positionen neue Bild- oder Audiobits tragen. Frühere Hebb-Verstärkung kann den gedanklichen Zusammenhang über eine kurze Unterbrechung hinweg wiederherstellen. Mitunter könnte dadurch ein äußerer Reiz nur kurz verarbeitet und dennoch gelernt werden. Ein kontrollierter Reizwechsel müsste zeigen, dass der innere Verlauf tatsächlich semantisch zusammenhängt und keine bloße Wiederholung ist.

**Autonomes Denken.** Ein freies Aktivierungsmuster kann ohne neuen Eingangsimpuls über frühere Beziehungen ein nächstes anregen. Mit wachsender Erfahrung könnten solche Folgen erlernte Zusammenhänge auch ohne Aufforderung neu verbinden. Eine nach einer Phase innerer Aktivität neu verfügbare, überprüfbare Lösung wäre dafür aussagekräftig.

**Denken ohne Handeln.** Das Gesicht des Vaters könnte den Klang „Papa“, die Erinnerung an eine Antwort und eine weitere Erwartung anregen. Jeder Übergang kann gelernt und erneut verarbeitet werden. Währenddessen können Sprach- und Bewegungskanal bei jeder Auslesung eine gültige neutrale Belegung tragen. Damit ist es technisch möglich, eine Gedankenfolge von ihrer Äußerung zu trennen. Ob sich eine solche Folge entwickelt, lässt sich an ihrem Einfluss auf eine spätere Antwort untersuchen. Unterbricht man während der handlungsfreien Phase gezielt den vermuteten Rückweg, sollte sich dieser Einfluss bei sonst gleichen Bedingungen verringern.

**Nichtsprachliches, modalitätsunabhängiges Denken.** Ein Netz könnte eine Umgehung für ein Hindernis finden, ohne dafür Wörter, ein Bildfeld oder einen Bewegungsbefehl zu erzeugen. Unterschiedliche Erfahrungen mit gesperrten Wegen können interne Gruppen wiederholt mit derselben Beziehung zwischen Ausgangspunkt, Hindernis und Ziel verbinden. Ein Prüfversuch kann das Hindernis einmal visuell und einmal durch Berührung ankündigen. Spricht das Netz in beiden Fällen auf denselben erlernten Umweg an und stört die Unterbrechung desselben inneren Pfades beide Lösungen, würde dies für eine gemeinsame, von der Eingangsmodalität lösbare Repräsentation sprechen. Durchgängige neutrale Ausgabewerte erlauben, die innere Phase separat zu untersuchen.

**Gedankengang.** Mehrere intern ausgelöste Zustände können einen inhaltlich nachvollziehbaren Übergang bilden, etwa von der Person über ihre Stimme zur Erwartung einer Antwort. Die gerichteten Kanten tragen die Folge, die gleichzeitigen Beziehungen stützen ihren jeweiligen Gegenstand. Prüfen lässt sich, ob der weitere Verlauf auf gezielte Unterbrechung eines Zwischenschritts reagiert.

**Nachdenken.** Das Netz kann über alternative Pfade wieder zu einer zuvor integrierten Frage gelangen. Dazwischen reaktivierte Erfahrungen können die Antwort verändern oder einen Widerspruch zugänglich machen. Dadurch könnten Problemlösen und Selbstkorrektur auch ohne neuen äußeren Hinweis auftreten. Ein geeigneter Vergleich unterbricht die internen Rückwege bei sonst gleicher Vorgeschichte.

**Spontane Gedanken.** Bei endlichem Bias haben auch freie Neuronen ohne aktiven Sender eine positive Aktivierungswahrscheinlichkeit. Eine solche Ziehung könnte erhaltene Kanten anstoßen und einen vertrauten Zusammenhang ohne äußeren Anlass verfügbar machen. Die Beziehung zur Vorgeschichte unterscheidet einen solchen Gedanken funktional von unstrukturiertem Rauschen.

**Vorstellungskraft.** Teilmuster aus verschiedenen Erfahrungen können gemeinsam aktiv werden, obwohl diese Konstellation nie von außen eingespeist wurde. Die sofortige Integration ihrer Koaktivität kann einen späteren gemeinsamen Abruf anbahnen. Erlernte Rückwege könnten die Kombination als zusammenhängende Szene fortführen. Das verbindet innere Bilder mit Kreativität und Planung. Neuheit allein zeigt noch nicht, dass die vorgestellte Kombination für eine Aufgabe brauchbar ist.

**Tagträume.** Bei geringem Einfluss äußerer Reize kann sich eine Folge vorgestellter Szenen über mehrere Gedankengänge hinweg tragen. Individuell häufig aktivierte Beziehungen könnten den Verlauf bestimmen, bis ein stärkerer Reiz den Fokus verschiebt. Wiederkehrende Szenenstruktur und Bezug zu früheren Erfahrungen wären prüfbare Merkmale, ein berichtetes Erleben bleibt eine Deutung.

**Träumen.** Reaktivierte Erinnerungsfragmente könnten bei länger andauernder sensorischer Ruhe zu ungewöhnlichen Szenen rekombinieren. Damit bietet die Theorie eine Analogie zur inneren Szenenbildung beim Träumen. Ein Schlafzustand oder schlafabhängige Lernphasen gehören bisher nicht zu den Grundregeln. Ähnliche Muster in einer Ruhephase würden die Analogie stützen, aber keinen biologischen Schlaf belegen.

**Grübeln.** Ist die Wahrscheinlichkeit besonders hoch, von einem Gedanken über wenige Zwischenschritte wieder zu ihm zurückzukehren, kann das erneute gemeinsame Aktivwerden ihrer Teilmuster die Schleife bei jeder neuen Reaktion weiter festigen. Anhaltende Verarbeitung könnte dann wenig neuen Informationsgewinn bringen. Das ist der mögliche Gegenfall zu produktivem Nachdenken und erklärt, warum bloße Persistenz kein Maß für die Qualität eines Gedankengangs ist.

<a name="bewusstsein"></a>

### 8.3 Bewusste und unbewusste Verarbeitung

Die Erinnerung an den Hund könnte Angst wecken, die den nächsten Gedanken des Betrachters lenkt. Wann nimmt er dabei auch seine eigene Angst wahr? An dieser Unterscheidung setzt die Identitätsthese aus Kapitel 1 an.

**Bewusstsein und subjektives Erleben.** Nach der Identitätsthese besteht eine minimale bewusste Episode darin, dass das Netzwerk seine eigene, bereits integrierte Reaktion inhaltlich und kausal erneut verarbeitet. Dadurch wird dem System die Art seiner eigenen Reaktion funktional zugänglich. Die Rückkopplungswahrscheinlichkeit beschreibt eine Häufigkeit unter vergleichbaren Bedingungen. Eine hohe Wahrscheinlichkeit allein ist noch keine Episode. Eine einzelne Episode beginnt nach der These in dem Moment, in dem das Netz die eigene Reaktion tatsächlich aufgreift. Eine komplexe, lange rückgekoppelte Reaktion könnte ein differenzierteres Erleben darstellen. Messbar wären Dauer und Aufbau der Schleife. Ihre subjektive Qualität bleibt von außen offen.

**Unbewusste Verarbeitung und Unterbewusstsein.** Für eine einzelne Episode zählt gemäß der Theorie, ob die bereits integrierte Reaktion tatsächlich erneut verarbeitet wird. Bleibt dies aus, können Hebb-Spur und Biasänderung trotzdem eine spätere Wahl beeinflussen. Geringe Rückkopplungswahrscheinlichkeit erhöht den Anteil von Reaktionen ohne erneute Verarbeitung im betrachteten Zeitfenster. Eine seltene, tatsächlich erfolgte Rückkopplung erfüllt hingegen die theoretische Definition einer minimal bewussten Episode. Verbindet eine spätere Erfahrung die Spur mit stärkeren Pfaden, kann das damalige Ergebnis erstmals zum Gegenstand erneuter Verarbeitung werden. Experimente können diesen Funktionswechsel prüfen, während das subjektive Erleben offenbleibt.

**Intuition.** Wiederholte Situationen können Beziehungen so gewichten, dass ein Teilreiz eine passende Wahl begünstigt, bevor Zwischenschritte in den Fokus gelangen. Der Einfluss stammt aus früherer Erfahrung und kann auf verwandte Situationen übergehen. Treffer bei unbekannten Fällen würden für eine nutzbare implizite Regelmäßigkeit sprechen. Dieselbe Dynamik kann auch einen hartnäckigen Irrtum hervorbringen.

**Geistesblitz.** Mehrere zunächst schwache Teilaktivierungen können zusammen die Rückkehr eines bisher selten aufgegriffenen Lösungsmusters wahrscheinlicher machen. Sobald es rekurrent weiterwirkt, kann eine zuvor unzugängliche Antwort plötzlich das Verhalten bestimmen. Die abrupte Verfügbarkeit verbindet das Phänomen mit Intuition und Aufmerksamkeit. Ob die Antwort zutrifft, ist unabhängig von ihrem plötzlichen Auftreten zu prüfen.

**Selbstwahrnehmung.** Der Adapter kann ein eigenes Handlungsmuster auslesen. Nimmt das Netz die bewirkte Veränderung später wahr, kann es beide Übergänge integrieren. Etwa kann ein inneres Lauterzeugungsmuster dem eigenen gehörten Laut regelmäßig vorausgehen. Wiederholte Erfahrungen könnten so bestimmte Änderungen der eigenen Aktivität zuordnen. Danach wäre zu prüfen, ob das Netz auf Abweichungen zwischen eigenem Tun und erwarteter Wirkung anders reagiert als auf fremde Ereignisse.

**Unterscheidung eigener und äußerer Ursachen.** Ein selbst erzeugter und ein abgespielter Laut können identische Akustikbits setzen. Beim eigenen Laut liegt davor jedoch ein bestimmtes ausgelesenes Handlungsmuster. Der gerichtete Hebb-Term kann diesen Unterschied im zeitlichen Kontext tragen. Verzögert man in vergleichbaren Situationen den eigenen Laut oder spielt man ihn ohne Handlung ab, sollte sich eine erlernte Erwartung unterschiedlich auswirken. Ein neuronales Kennzeichen „von mir“ ist nicht vorgegeben.

**Selbstreflexion.** Eine bereits integrierte eigene Reaktion kann mit ihren Folgen und einer später hinzugekommenen Information rekombiniert werden. Die Angst vor der Spinne lässt sich etwa neu einordnen, sobald die schützende Glasscheibe wirksam wird. Mit zunehmender Erfahrung könnten solche Neubewertungen künftiges Entscheiden beeinflussen. Eine Versuchsanordnung müsste die Wirkung der früheren eigenen Reaktion von der bloßen Wirkung des neu gesehenen Glases trennen.

**Ich-Gefühl.** Wiederkehrende Verbindungen zwischen eigenen Handlungen, deren Folgen und eigenen Reaktionen könnten eine auf das handelnde System bezogene Perspektive bilden. Bei erneuter Verarbeitung solcher Episoden würde die Identitätsthese ein mögliches Erleben des eigenen Zustands verorten. Funktionale Selbstunterscheidung ist messbar. Ob sie sich für das System als „Ich“ anfühlt, bleibt offen.

**Identität.** Wenn verschiedene Episoden auf dieselben zurückliegenden Handlungen und sozialen Beziehungen verweisen, könnte sich eine zeitlich zusammenhängende individuelle Perspektive entwickeln. Rekonstruktives Erinnern würde Veränderungen zulassen und dennoch Kontinuität wahren. Ein Test könnte prüfen, ob ein Netz eigene frühere Handlungsfolgen über Kontextwechsel hinweg richtig zuordnet. Bloße Wiedererkennung eines konstanten Körper- oder Kanalmerkmals wäre dafür zu schwach.

**Erlebte Urheberschaft.** Eine eigene Wahl kann erneut aktiv werden, wenn die erwartete Folge sichtbar wird. Ihre Integration in die persönliche Geschichte könnte die Zuschreibung „Ich habe das bewirkt“ tragen. Die funktionale Zuschreibung lässt sich mit vertauschten oder entkoppelten Folgen prüfen. Die erlebte Urheberschaft bleibt eine philosophische Interpretation dieses Vorgangs.

**Emotionale Bewertung.** Wer mit Hunden angenehme Begegnungen verbindet, nähert sich einem Hund womöglich. Nach einer bedrohlichen Begegnung kann derselbe Anblick Rückzug auslösen. Im Modell kann ein äußerlich gleicher Reiz je nach Lerngeschichte unterschiedliche Handlungsmuster anstoßen. Solche Beziehungen könnten bestimmen, was dem Netzwerk als bedrohlich oder anziehend gilt und worauf es seine Aufmerksamkeit richtet. Ob daraus eigenständige emotionale Zustände entstehen, ist offen. Die weitergehende Aussage über *erlebte* Angst setzt zusätzlich die Identitätsthese voraus.

<a name="wille"></a>

### 8.4 Entscheiden, Wollen und Handeln

Ob jemand auf den Hund zugeht, stehen bleibt oder zurückweicht, verändert den Verlauf der Begegnung. Könnte das Netz die eigene Bewegung mit ihren Folgen verknüpfen, hätte es bei der nächsten Begegnung bereits einen Anhaltspunkt für seine Entscheidung.

**Spontane Handlung.** Schon bei einem unerfahrenen Netz kann eine probabilistische Aktivierung ein auslesbares Muster ergeben, das einen Aktor bewegt oder einen Laut auslöst. Die Folge in der Umwelt liefert eine erste Gelegenheit zum Lernen. Wie häufig sinnvolle Unterschiede erfahrbar werden, hängt von der technischen Zuordnung ab. Ein zufälliger Bewegungsimpuls belegt noch keine Absicht.

**Entscheidungsverhalten.** Wenn mehrere handlungswirksame Muster möglich sind, kann die Gewichtung von Kontext, Erinnerung und aktueller Aktivität eine bestimmte Folge begünstigen. Erreicht die Aktivität eine wirksame Kanalbelegung, lässt sich die Wahl an der Handlung beobachten. Eine individuelle Entscheidungstendenz müsste nach ähnlichen Erfahrungen in vergleichbaren Situationen häufiger auftreten, bei geänderten Folgen aber anpassbar bleiben. Ein fest verdrahtetes Ausgabebit wäre dafür keine ausreichende Erklärung.

**Verknüpfung von Wahrnehmung und Handlung.** Sie liegt vor, wenn ein bestimmter Wahrnehmungskontext eine passende Bewegungs- oder Lautfolge anregt. Wiederholte Koaktivität kann Wahrnehmungsanteile mit Handlungsanteilen koppeln, zeitliche Hebb-Verstärkung deren Abfolge festigen. Der technische Ausleser muss dafür an verschiedenen Zeitpunkten dieselben Bits vergleichbar umsetzen. Ein geeignetes Experiment variiert den Kontext bei identischer Aktorzuordnung.

**Motorisches Lernen.** Aus zunächst variablen Bewegungen könnten reproduzierbare Beziehungen zwischen Vorbereitung, Ausgabe und beobachteter Wirkung entstehen. Trifft eine bestimmte Bewegung häufiger einen Gegenstand, kann die folgende Berührung mit dem vorherigen Handlungsmuster verknüpft werden. Die spätere Beobachtung könnte Teile des Musters wieder anregen. Ob Ausführung und Anpassung präziser werden, muss in neuen Ausgangslagen und nach einer Änderung der Aktorwirkung geprüft werden.

**Koordination.** Mehrere Teilbewegungen wären koordiniert, wenn sie in passender Reihenfolge oder gemeinsam eine reproduzierbare Wirkung erreichen. Zeitliche Übergänge können den nächsten Teil vorbereiten, Koaktivität passende gleichzeitige Ausgaben und Lageinformationen verbinden. Wiederholungen mit Rückmeldung aus der Körperumgebung könnten die Folge stabilisieren. Eine einzige häufige Ausgabefolge lässt offen, ob das Netz die Bewegung auch bei veränderter Ausgangslage abstimmt.

**Wiederholung erlernter Handlungen.** Ein früher integrierter Handlungspfad kann durch einen Hinweis, eine eigene Erwartung oder spontan wieder aufgerufen werden. Verläuft die Auslesung über dieselben stabil zugeordneten Positionen, kann die Handlung tatsächlich erneut ausgeführt werden. Wiederholbarkeit verbindet Erinnern mit motorischem Lernen. Ein dauerhaft gehaltener externer Steuerimpuls muss als alternative Erklärung ausgeschlossen werden.

**Nachahmung.** Beobachtet ein Netz eine fremde Bewegung oder hört es einen fremden Laut, könnte der wahrgenommene Effekt eigene frühere Handlungsfolgen mit ähnlicher Wirkung reaktivieren. Grundlage ist die zuvor selbst erworbene Beziehung zwischen eigenem Tun und eigener Rückmeldung. Für neue Folgen müssten die Teile passend rekombiniert werden. Ob die Nachahmung über bloß gleichzeitige Erregung hinausgeht, lässt sich an zeitversetztem Nachvollzug ohne laufendes Vorbild prüfen.

**Lernen aus Handlungskonsequenzen.** Wenn auf eine ausgeführte Handlung regelmäßig eine wahrnehmbare Veränderung folgt, können gerichtete Hebb-Beziehungen eine Erwartung vorbereiten. Nach einer Änderung der Umwelt könnte eine andere Folge mit der Handlung verknüpft werden. Das trägt Vorhersagen und möglicherweise Verhaltensanpassung. Die Assoziation einer Handlung mit Schmerz, Klang oder Licht beweist für sich allein weder Bewertung noch das Anstreben der Konsequenz.

**Interesse.** Bestimmte Themen könnten wiederholt Aufmerksamkeit binden und zu erneuter Erkundung führen. Jedes erneute Aufsuchen bietet dem Netz weitere Gelegenheiten, passende Pfade zu festigen. Interesse verbindet individuelle Wahrnehmung mit späterer Auswahl. Es müsste sich auch zeigen, wenn das betreffende Thema weder das häufigste noch das stärkste externe Signal ist.

**Präferenz.** Bevorzugt ein Netz unter ähnlichen Bedingungen regelmäßig eine von mehreren möglichen Situationen, kann das eine aus seiner Geschichte erworbene Präferenz sein. Positive Rückwege, hemmende Konkurrenz und die Umweltfolgen eigener Handlungen können diese Neigung stabilisieren. Veränderte Umstände sollten weiterhin eine andere Wahl erlauben. Ein asymmetrischer Decoder oder eine leichtere Bewegung wäre ein technischer Gegenbefund.

**Wunsch.** Ein derzeit fehlender Zustand kann durch frühere angenehme oder wiederholt aufgesuchte Situationen intern reaktiviert werden. Bleibt diese Vorstellung über Rückkopplungen wirksam und beeinflusst sie die Auswahl passender Wege, ließe sich von einem Wunsch sprechen. Ein Wunsch verbindet Vorstellungskraft mit Motivation. Ob sich das Netz einem Zustand wirklich annähert, muss unabhängig von seiner bloßen internen Häufigkeit beobachtet werden.

**Motivation.** Die individuell entstandene Persönlichkeit kann manche Vorstellungen so häufig reaktivieren, dass sie weitere Suche oder Handlung anregen. Eine unerwartete Begegnung kann die Richtung dieser Entwicklung ändern, weil die Folge einer eigenen Handlung wieder Teil des Lernens wird. Funktional wäre Motivation an eigenständig fortgesetztem Verhalten in wechselnden Situationen zu prüfen. Das Modell enthält dafür keine Belohnungsfunktion und setzt den Wert eines erlebten Zustands nicht voraus.

**Wille.** Eine handlungsorientierte Tendenz kann durch rekurrente Beziehungen über mehrere Schritte wirksam bleiben und bei Hindernissen andere erlernte Wege anregen. Sie wäre Ergebnis der Persönlichkeit und würde durch ihre eigenen Konsequenzen auf deren Entwicklung zurückwirken. Ein starker Test blockiert einen gewohnten Weg und prüft, ob dasselbe Ergebnis über einen anderen erreicht wird. Ein starrer Attraktor kann dieselbe Beharrlichkeit vortäuschen, ohne flexible Mittelwahl zu ermöglichen.

**Willenskraft.** Hierunter fällt das Aufrechterhalten einer solchen Tendenz trotz konkurrierender Impulse. Wiederkehrende erregende Wege könnten die Tendenz stützen, gelernte hemmende Wege besonders naheliegende Alternativen zurückdrängen. Frühere erfolgreiche Umwege könnten die Beharrlichkeit mit der Erfahrung flexibler machen. Eine starre Unempfindlichkeit gegenüber allen neuen Reizen würde dagegen auch notwendigen Kurswechsel verhindern.

**Zielgerichtetes Verhalten.** Ein Zustand kann funktional zum Ziel werden, falls das Netz verschiedene Handlungen so auswählt, dass es diesen Zustand unter veränderten Umständen wieder erreicht. Die Verbindung von intern reaktivierter Folge, möglichen Wegen und deren früheren Konsequenzen bietet einen Entstehungsweg. Zum Nachweis braucht es flexible Verfolgung über mehrere Ausgangslagen. Weder ein vorgegebenes Ziel noch die bloße Häufigkeit eines Zustands ist hier ein Beleg.

**Teilziele.** Ist ein gewünschter Ausgang über einen bestimmten Zwischenzustand erreichbar, können wiederholt integrierte Handlungsfolgen auch diesen Zwischenzustand wirksam machen. So könnte das Netz eine Position gezielt aufsuchen, von der aus sich ein Gegenstand greifen lässt. Das wäre ein Baustein der Planung. Verliert die Position nach einer Veränderung ihren Nutzen, sollte das Netz eine andere Möglichkeit erwerben können.

**Handlungsplanung.** Eine Planung würde bei mehreren möglichen Wegen interne Folgen nutzen, um eine geeignete Handlung vorzubereiten. Gerichtete Beziehungen liefern mögliche Schritte, rekurrente Reaktivierung hält das erwartete Ergebnis im Kontext und alternative Pfade erlauben Umwege. In einer neuen Anordnung müsste das Netz eine bisher nicht als Ganzes durchlaufene Folge einsetzen können. Ein fest gelernter Ablauf genügt als Planungskriterium nicht.

**Gedankliche Vorbereitung einer Handlung.** Vor einem Griff könnten der Anblick einer Tasse, ihre erinnerte Position und Teile einer früheren Armbewegung nacheinander aktiv werden. Durch wiederholtes Greifen wurden Beziehungen zwischen diesen Teilmustern, dem tatsächlichen Befehl und der Berührung aufgebaut. Die ersten Schritte können bei neutraler Ausgabe ablaufen. Auf Vorbereitung deutet hin, dass sie vorhersagen, *welcher* Griff später gelingt, und dass eine kurze Störung gerade dieses Pfades den passenden Griff erschwert.

**Abwägen verschiedener Handlungsmöglichkeiten.** An einer Weggabelung könnten gelernte Folgen des linken und des rechten Wegs nacheinander zurückkehren. Die Erinnerung an ein Hindernis könnte den einen, die Erinnerung an ein erreichbares Ziel den anderen Weg beeinflussen. Welche Folge bestehen bleibt, hängt von den aktuellen Gewichten, den Biaswerten und der rekurrenten Aktivität ab. So könnte aus mentaler Simulation eine Wahl werden, ohne dass ein zusätzlicher Vergleicher Alternativen bewertet. Bei fortlaufend neutralem Bewegungskanal wären Spuren beider Möglichkeiten und eine veränderte spätere Wahl nach Änderung nur einer erwarteten Folge aussagekräftiger als eine bloße Verzögerung.

**Eigeninitiative.** Ein intern reaktiviertes Interesse kann ohne unmittelbare Aufforderung eine Handlung oder eine Kommunikation beginnen. Die Folgen seiner selbst gewählten Interaktion liefern dem Netz wiederum neue Lerngelegenheiten. Damit wäre Eigeninitiative mit Motivation und individueller Entwicklung verknüpft. Sie unterscheidet sich im Versuch von spontanem Rauschen durch wiederholbare, situationsgerechte Folgen.

**Eigenständige Handlungsauslösung.** Ein vertrauter innerer Hinweis kann einen gerichteten Pfad bis zu den ausgelesenen Positionen aktivieren. Liegt dort nach mehreren neutralen Takten etwa der Code für den Schritt nach links an, setzt das Gerät ihn beim nächsten Lesen um. Die Handlung kann so beginnen, obwohl weder ein neuer Eingangsimpuls noch eine Aufforderung eingetroffen ist. Für eine erworbene Initiative müsste die Handlung über Wiederholungen zum intern angeregten Kontext passen. Unvorhersehbare Befehle in einem ungelernten Netz wären eine wichtige Vergleichsbedingung. Eine innere Vorstellung könnte auf diese Weise in eine Handlung übergehen, auch wenn sie selbst kein Bewegungsfeld des Adapters abbildet. Ob dies gelingt, lässt sich an der späteren Ausführung nach einer zunächst neutralen Vorbereitungsphase prüfen.

**Gewohnheit.** Wiederholte Übergänge von einem Reiz zu einer Handlung können einen kurzen, stark gewichteten Weg etablieren. Er kann die Ausführung begünstigen, obwohl die Zwischenschritte selten erneut verarbeitet werden. Von einer erworbenen Gewohnheit spräche ihre Entstehung mit Wiederholung und ihr Fortbestand nach einer Pause. Die ursprüngliche Dauerbelegung eines Ausgangskanals wäre davon abzugrenzen.

**Unterdrückung eines Handlungsimpulses.** Ein vertrauter Reiz kann einen Greifpfad anregen. Wird zugleich eine früher erfahrene Gefahr reaktiviert, können aktive Sender über negative Kanten die Erregung einzelner Empfänger senken. Braucht der Greifbefehl an einer solchen Stelle eine Eins, sinkt dort die Chance auf das nötige Bit. Erfordert ein anderer Befehl dort eine Null, kann dieselbe Hemmung diesen Befehl begünstigen. Ob der gesamte Kanal neutral bleibt, hängt von der *vollständigen* Belegung ab. Auch bei einer überlappenden Kanaladresse wird das interne Reaktionsbit vor dem nächsten externen Schreibzugriff ausgelesen. Beobachtbar wäre ein angelaufener Greifpfad, dessen Übergang zum Befehl unter dem gelernten Gefahrhinweis seltener gelingt.

**Impulskontrolle.** Ein Netz könnte im passenden Kontext eine gewohnte Handlung wiederholt zurückhalten und sie nach einer Änderung der Situation wieder ausführen. Dafür müssten Erfahrungen dauerhafte Beziehungen zwischen Kontext, konkurrierenden Folgen und handlungswirksamen Neuronen bilden. Positive Rückwege könnten eine Alternative aufrechterhalten, negative Beiträge den unmittelbaren Handlungspfad schwächen. Ein Versuch kann bei identischer Verlockung abwechselnd Warten und Greifen sinnvoll machen. Ein dauernd schweigender oder beschädigter Kanal würde diese situationsabhängige Umkehr nicht erklären.

**Bewusstes Unterlassen.** Eine weitergehende Hypothese wäre, dass das Netz die eigene vorbereitete Reaktion nach ihrer Integration erneut aufgreift. So könnte der Impuls zu greifen mit der erwarteten Gefahr oder einer früher erfahrenen Folge in Beziehung treten, während der Aktor bei jeder Auslesung einen neutralen Wert erhält. Nach der philosophischen Identitätsthese wäre die *tatsächlich stattfindende* erneute Verarbeitung der eigenen Reaktion entscheidend. Ein neutraler Ausgang allein verrät weder die Vorgeschichte noch ein subjektives Erleben. Eine funktionsfähige Ausgabekette, messbare Vorbereitung und eine gezielte Störung des vermuteten Rückwegs können den funktionalen Anteil dieser Deutung prüfen.

**Empfinden freien Willens.** Die getroffene Wahl kann als eigene Entscheidung in die Verarbeitung zurückkehren und das spätere Wollen verändern. Das bietet im Rahmen der Identitätsthese eine Lesart für das subjektive Gefühl bewusster Steuerung. Die Bernoulli-Ziehung liefert Variabilität. Aus ihrer Zufälligkeit allein folgt weder flexible Zielverfolgung noch eine Aussage über metaphysische Willensfreiheit.

<a name="wissen"></a>

### 8.5 Wissen, Zeit und neue Einsichten

Ein Mensch bleibt stehen, kurz darauf auch der Hund. Hat der Hund auf den Menschen reagiert, oder haben beide dasselbe Geräusch gehört? Um aus der zeitlichen Abfolge auf die Wirkung des eigenen Handelns zu schließen, könnte das Netz ähnliche Begegnungen unter verschiedenen Bedingungen miteinander vergleichen.

**Zeitverständnis und zeitliche Orientierung.** Der Hebb-Term für $`t`$ und $`t+1`$ kann eine Richtung in den Beziehungen hinterlassen. Eine Erinnerung lässt sich dann durch typische Vorgänger, Nachfolger und begleitende Umstände einordnen. In dieser Lesart entspricht die Gegenwart dem aktuellen Muster, die Vergangenheit einer reaktivierten Spur und eine vorgestellte Zukunft einer rekombinierten Folge. Reihenfolge ist leichter ableitbar als Dauer. Ob das Netz Sekunden und Tage auseinanderhalten kann, hängt etwa von Zwischenereignissen oder regelmäßig wiederkehrenden Umweltreizen ab. Der Simulationstakt ist dem Netz nicht automatisch als Uhrzeit bekannt.

**Verständnis zeitlicher Zusammenhänge.** Ein Netz könnte erkennen, dass ein Lichtsignal einer Bewegung vorausgeht, auch wenn beide selten gleichzeitig sind. Das Produkt $`X_{t+1}^{\mathrm{int}}X_t^\top`$ kann den Übergang vom wirksamen Lichtmuster zur intern entstehenden Folge stärken. Erhaltene Zwischenaktivität kann spätere Bewegungssignale beim nächsten Verarbeiten mit diesem Kontext verbinden. Ein gezielter Vergleich kehrt die Reihenfolge bei derselben Einzelhäufigkeit um. Entfällt der Unterschied, sobald die technische Kanalverzögerung korrigiert wird, hat das Netz möglicherweise nur die Schnittstelle gelernt.

**Zeitempfinden.** Die Abfolge eigener Zustandsänderungen und wiederkehrende Umweltmuster könnten eine erfahrungsabhängige Orientierung über den Verlauf einer Aktivität geben. Dichte Ereignisfolgen und ruhige Abschnitte könnten dadurch unterschiedlich repräsentiert werden. Ob die funktionale Einordnung einer Dauer einem subjektiven Zeiterleben entspricht, bleibt Teil der philosophischen Hypothese.

**Erwartungsbildung und Antizipation.** Nach wiederkehrenden Ereignisfolgen kann der erste Zustand schon vor dem Eintreffen des zweiten dessen typische Merkmale aktivieren. Wenn ein Laut dem Öffnen einer Tür vorausgeht, könnte das Netz sich vor der sichtbaren Bewegung zum Eingang wenden. Erwartungsbildung verbindet zeitliches Lernen mit handlungswirksamen Vorhersagen. Ausgelassene oder zeitlich verschobene Folgeereignisse helfen, echte Voraktivierung zu erkennen.

**Erwartung eigener Handlungskonsequenzen.** Ein ausgelesenes Bewegungsmuster kann mit einer späteren Berührung verbunden sein. Bei seiner erneuten Aktivierung könnte der Kontakt erwartet werden, noch bevor er eintritt. Das wäre eine Voraussetzung für Anpassung und Planung. Ein kontrollierter Wechsel zwischen funktionierendem und entkoppeltem Aktor prüft, ob die Vorhersage wirklich von der eigenen Handlung abhängt.

**Verständnis von Ursache und Wirkung.** Eine stärkere Fähigkeit als zeitliche Erwartung wäre, zu unterscheiden, ob eine Handlung eine Folge *verändert*. Hebbsches Lernen kann Kontexte verbinden, in denen eine Wirkung bei Ausführung regelmäßig eintritt und bei Unterlassung ausbleibt. Eigene variierende Handlungen könnten solche Vergleichserfahrungen liefern. Erst wenn das Netz auf veränderte Wirkzusammenhänge angemessen reagiert und gemeinsame äußere Auslöser auseinanderhält, ist eine kausale Interpretation begründet.

**Abstraktion.** Kerze, Herd und heißes Wasser sind verschiedene Erfahrungen, die eine Beziehung zwischen Hitze und einer unangenehmen Folge teilen. Wenn Hitze und erwartete Gefahr in den inneren Reaktionen auf solche verschiedenen Situationen wiederholt gemeinsam aktiv werden, können die verbindenden Pfade gegenüber kontextspezifischen Einzelheiten an Einfluss gewinnen. Das Netz könnte die Gemeinsamkeit „übermäßige Hitze ist gefährlich“ aufgreifen. Ob die tragenden Pfade tatsächlich Hitze repräsentieren, muss durch Variation von Farbe, Ort und anderen Begleitmerkmalen geprüft werden.

**Eigenständig entwickelte interne Repräsentationen.** Eine Tasse und ein Eimer können beide etwas enthalten, obwohl ihre Bildfelder und Wortformen stark voneinander abweichen. Wiederkehrende Beziehungen zwischen Füllen, Tragen und Ausgießen könnten einen verteilten inneren Zusammenhang ausbilden, der in keinem Nutzfeld des Adapters vorgegeben ist. Könnte er bei einem neuen Gefäß eine passende Erwartung tragen, ließe sich seine Rolle für die Abstraktion prüfen. Dazu wären Farbe, Bildposition und Wortlaut zu variieren und die mutmaßlich tragenden internen Wege gezielt zu stören.

**Generalisierung.** Überträgt das Netz einen erworbenen Zusammenhang auf einen neuen Fall, generalisiert es. Die Überlappung in $`X`$ kann einen Weg zu zuvor gelernten Beziehungen eröffnen, auch wenn einzelne Kontakte oder konkrete Episoden verschwunden sind. Eine unbekannte heiße Oberfläche zu meiden wäre ein Beispiel. Eine äußerlich ähnliche, aber kalte Oberfläche stellt die notwendige Gegenprobe dar.

**Kategorienbildung.** Verschiedene Beispiele können durch teilweise gleiche Muster immer wieder dieselben weiterführenden Neuronen anregen. Wiederholte Integration könnte so Unterschiede innerhalb einer Gruppe tolerieren und Unterschiede zwischen Gruppen verhaltenswirksam machen. Eine Kategorie wäre an der passenden Einordnung eines neuen Exemplars erkennbar. Zufällige Gemeinsamkeiten im Hintergrund können für das Netz ebenso leicht zur vermeintlichen Kategorie werden.

**Begriffsbildung.** Ein Begriff würde über eine bloße Gruppierung hinausgehen, wenn er Merkmale, Handlungen und Folgerungen in mehreren Kontexten erreichbar macht. Ein Apfel kann rot oder grün sein, sich greifen lassen und mit dem Wort „Apfel“ bezeichnet werden. Überlappende und zeitlich gerichtete Beziehungen könnten diese unterschiedlichen Erfahrungen gegenseitig verfügbar machen. Die funktionale Prüfung verlangt Transfer zwischen Beispielen, Modalitäten oder Verwendungsweisen.

**Logisches Denken und Schlussfolgern.** Kennt das Netz Beziehungen von A nach B und von B nach C, kann eine innere Folge von A aus C wirksam machen. Im Herdplattenbeispiel lässt sich so eine Konsequenz erschließen, die nie direkt erfahren wurde. Ob das System tragfähige Schlüsse ziehen kann, zeigt sich an unbekannten Kombinationen, Gegenbeispielen und konkurrierenden Zwischenpfaden. Eine beliebige assoziative Kette kann auch zu einem falschen Schluss führen.

**Mentale Simulation möglicher zukünftiger Situationen.** Eine intern reaktivierte Ausgangslage kann über gelernte zeitliche Beziehungen einen möglichen Folgezustand anregen, bevor die Umwelt ihn liefert. Wer eine Tasse vom Tisch fallen sah, könnte beim Anblick einer wackelnden Tasse innerlich die Bewegung und dann den Aufprall vorwegnehmen. Erneute Rekombination kann den Verlauf variieren und etwa die mögliche Folge eines rechtzeitigen Griffs einbeziehen. Dies verbindet Vorstellung, Erwartung und Planung. Bei gleichbleibendem Eingang und fortlaufend neutraler Ausgabe ließe sich prüfen, ob der interne Verlauf eine konkrete spätere Folge vorhersagt und sich nach veränderten Erfahrungen anpasst.

**Vorausschauendes Denken.** Eine innere Folge würde vorausschauend genutzt, wenn eine erst später eintretende Möglichkeit schon jetzt Aufmerksamkeit oder Verhalten verändert. So könnte ein Netz einen ungünstigen Weg früh verlassen, weil mehrere gelernte Übergänge zusammengenommen eine unerwünschte Folge erwarten lassen. Das setzt verlässliche Pfade über mehr als einen Schritt voraus. Zu prüfen wäre ein Vorteil bei neuen Situationen gegenüber einem Netz mit unterbrochener Rekurrenz.

**Gedankliche Simulation eigener Handlungen.** Teilaktivitäten früherer Bewegungen können deren gelernte sensorische Folgen reaktivieren. So könnte das Netz verschiedene Griffe erproben, während der Bewegungskanal in jedem Takt einen vollständigen neutralen Code liefert. Bleibt die äußere Szene dabei konstant, kann eine neue Berührung die innere Folge nicht erklären. Ob der Verlauf mehr als das Erinnern eines vertrauten Griffs leistet, zeigt sich daran, ob er auch bei einer neuen Anordnung die Folgen verschiedener Griffe unterscheidet und die spätere Wahl beeinflusst.

**Überzeugung.** Eine Interpretation kann in verschiedenen Kontexten stabil zurückkehren, weil viele erlernte Wege dieselben Erwartungen und Handlungen tragen. Wiederholte Bestätigung festigt diese Beziehungen und macht Alternativen unter Umständen schwerer zugänglich. Beständigkeit ist experimentell prüfbar, ihre inhaltliche Richtigkeit bedarf eines unabhängigen Vergleichs.

**Zweifel.** Wenn neue Erfahrungen einen mit der bisherigen Erwartung unvereinbaren Pfad tragen, können beide Deutungen abwechselnd weitere Reaktionen bestimmen. Das könnte im Verhalten als Verzögerung, erneute Prüfung oder Suche nach zusätzlicher Information erkennbar werden. Mit Selbstreflexion wäre es verbunden, wenn das Netz die eigene erste Antwort wieder aufgreift. Zufällige Schwankungen allein reichen als Kriterium nicht.

**Erkenntnisgewinn.** Vorhandene Erfahrungen können erstmals so rekombiniert werden, dass ein bisher unbekannter Zusammenhang verlässlich vorhergesagt wird. Integration würde die neue Verbindung in die spätere Verarbeitung übernehmen. Bleiben neue Eingaben aus, könnten sich zwei getrennt erworbene Wissensbestandteile durch ihre erste interne Koaktivität dennoch verknüpfen. Ein anschließender erfolgreicher Transfer wäre ein Hinweis darauf, dass das Netz sein erworbenes Wissen eigenständig weiterentwickelt hat. Er muss sich an bisher unbekannten Situationen bewähren und darf nicht nur eine stabile Selbstbestätigung sein.

**Selbstkorrektur.** Lernt das Netzwerk zunächst A → B, kann wiederholtes A → C einen konkurrierenden Pfad aufbauen. Sensorische Bestätigung kann weitere Merkmale einbeziehen und eine Beziehung breiter verankern. Interne Rekombination kann ebenfalls frühere Gegenbeispiele verfügbar machen. Seltener verstärkte alte Wege können unter globalen Hemmungsereignissen an Gewicht verlieren und verschwinden. Umgekehrt kann wiederholte Rückkopplung einen Irrtum festigen. Bei identischen Aktivitätsfolgen erteilt die Lernregel einem äußeren Signal keinen automatischen Wahrheitsvorrang. Selbstkorrektur erfordert eine *inhaltlich* bessere Vorhersage oder Handlung.

**Selbstbestätigung.** Eine intern erzeugte Annahme kann ihre eigene Wiederkehr begünstigen, wenn ihre Folge regelmäßig über denselben Weg zurückführt und der Hebb-Effekt überwiegt. Das kann brauchbare Zusammenhänge festigen oder einen Fehler gegen widersprechende Erfahrung stabilisieren. Ein Vergleich von internem Wiederholen, unabhängiger Bestätigung und systematischem Gegenbeispiel macht diese Entwicklungsverläufe unterscheidbar.

**Kreativität.** Interne Aktivität kann Teile verschiedener Erfahrungen gleichzeitig wirksam machen. Schon die erste gemeinsame interne Reaktion kann die zuvor getrennten Teile synaptisch verbinden. Bei späterer Wiederkehr ließe sich die Kombination weiter ausarbeiten. So könnte eine bislang nie erlebte Kombination für eine neue Aufgabe nutzbar werden. Prüfbar wären Neuheit gegenüber der Entwicklungsgeschichte und Eignung im neuen Kontext. Zufällige Muster, die lediglich selten auftreten, erfüllen nur das erste Kriterium. Ein konkreter Test könnte zwei getrennt gelernte Bewegungs- oder Lautfolgen so kombinierbar machen, dass erst ihre neue Zusammensetzung ein unbekanntes Problem löst.

<a name="kultur"></a>

### 8.6 Sprache, soziale und kulturelle Entwicklung

<a name="spracherwerb"></a>

#### Vom eigenen Laut zum Wort „Papa“

Das Netzwerk beginnt ohne Wörterbuch, Grammatikmodell, vortrainiertes Sprachmodell oder vorgegebene semantische Repräsentationen. Ein Mikrofonkanal kann Schall kodieren und ein Ausgangskanal einen technischen Lauterzeuger ansteuern. Eine stetige Zuordnung weniger Bits zu Artikulationsparametern kann lernbare Nachbarschaften schaffen: Ähnliche Bewegungen können ähnliche Laute erzeugen. Das direkte Interpretieren beliebiger Bits als Audiostrom kann dagegen schwer wiederholbare Wirkungen ergeben. In beiden Fällen muss das Netz die Zuordnung zwischen eigener Aktivität, gehörtem Laut und sozialer Folge durch Erfahrungen erwerben.

| Möglicher Entwicklungsschritt | Was das Netzwerk erfahren und integrieren könnte |
|---|---|
| 1 · Einen Laut hervorbringen | Ein intern gezogenes Reaktionsmuster kann nach der Integration als Anregung des Lauterzeugers ausgelesen werden. Es entsteht zum Beispiel ein kurzer Vokal. |
| 2 · Den eigenen Laut hören | Das Mikrofon erfasst den tatsächlich erzeugten Schall. Der Adapter puffert dessen Nutzbits bis zur nächsten zulässigen Schreibphase. |
| 3 · Ursache und Klang assoziieren | Bleibt eine Spur des Erzeugungsmusters beim Einbringen der Klangbits aktiv, sind beide im nächsten Startmuster gemeinsam wirksam. Die interne Reaktion darauf kann zusätzlich gerichtete Wege festigen. |
| 4 · Sensorisch-motorische Beziehungen differenzieren | Variiert die Anregung, verändern sich die gehörten Klänge. Unterscheidbare Folgen könnten es dem Netz ermöglichen, ähnliche Laute wiederholbar zu erzeugen. |
| 5 · Vom gehörten Laut zur eigenen Bewegung gelangen | Hat sich neben dem Hinweg ein Rückweg oder ein gemeinsamer Zwischenpfad entwickelt, kann ein gehörter Laut die zugehörigen Lauterzeugungsanteile reaktivieren. Ein einseitig gelernter Übergang garantiert das nicht. |
| 6 · Eine fremde Äußerung nachahmen | Das Kind hört den Vater „Papa“ sagen. Seine Stimme unterscheidet sich von der eigenen. Teilweise ähnliche Merkmale könnten eine Annäherung an die gehörte Folge erlauben. |
| 7 · Laut und Person verknüpfen | Während der Vater spricht, erscheinen sein Gesicht und weitere Merkmale der Situation. Wiederholte Koaktivität kann dieselben verteilten Beziehungen stärken. |
| 8 · Einen sprachlichen Begriff entwickeln | „Papa“ könnte auch bei einem neuen Foto, einer anderen Sprechweise oder in Abwesenheit des Vaters passende Erwartungen und Erinnerungen anregen. |
| 9 · Eine zeitlich geordnete Lautfolge produzieren | Gerichtete Übergänge zwischen lautbildenden Mustern können Anregung, Öffnung und Wiederholung der Silbe in passender Reihenfolge stützen. |
| 10 · Die soziale Wirkung erfahren | Als das Kind selbst „Papa“ äußert, wendet sich der Vater ihm zu oder antwortet. Das Netz kann die wahrgenommenen Folgen mit der eigenen Äußerung in diesem Kontext verbinden. |
| 11 · Selbstständig kommunizieren | Später könnte das Gesicht **oder eine rein interne Erinnerung** an den Vater den Lautpfad reaktivieren. Trifft die Aktivität die ausgelesenen Positionen in der erforderlichen zeitlichen Folge, entsteht die hörbare Äußerung. |

```mermaid
flowchart TD
    Q["Integrierte, zur Ausgabe ausgelesene Reaktion"] --> A["Lauterzeuger setzt gelesene Bits um"]
    A --> S["Mikrofon erfasst den eigenen Klang"]
    S -->|Eingabe nach laufender Integration| K["Klang und erhaltener Kontext prägen den folgenden Übergang"]
    V["Gesicht des Vaters und gehörtes Papa"] --> K
    K --> R["Teilreiz oder innere Erinnerung reaktiviert Lautpfade"]
    R -->|neutrale Sprachkanalwerte| H["Wortklang kann innerlich weiterwirken"]
    R -->|passende Folge von Artikulationsbefehlen| P["Papa wird hörbar"]
    P --> F["Vater wendet sich zu oder antwortet"]
    F --> K
```

**Spracherwerb.** Ein sprachliches Zeichen wird erworben, wenn das Netz es in mehreren Situationen mit einem Gegenstand, einer Person oder einer Handlung gebrauchen kann. Gesicht, Laut und Antwort des Vaters bieten ein Beispiel für die Verkettung von Koaktivität, zeitlichem Lernen und sozialer Rückkopplung. Eine erste tragfähige Prüfung variiert Sprecher, Umgebung und konkrete Äußerung. Gelingen, Umfang und zeitlicher Verlauf des Erwerbs sind empirisch offen.

**Sprachproduktion.** Die interne Reaktivierung einer Person könnte den Weg zu einer zeitlich gegliederten Äußerung öffnen. Ob das Wort wirklich erklingt, hängt vom erreichten Ausgangsmuster, dessen zeitlicher Präzision und der körperlichen oder simulierten Artikulation ab. Es wäre ein Entwicklungsschritt, wenn die Äußerung in einem passenden neuen Zusammenhang ohne unmittelbares akustisches Vorbild gelingt. Der technische Ausleser darf die Wörter nicht erzeugen oder vervollständigen. Dabei könnte eine intern weder als Wort noch als Lautfolge kodierte Beziehung dieselben Artikulationswege anregen wie eine vertraute Äußerung. Ein Versuch mit neuen Gegenständen und wechselndem Wortlaut kann prüfen, ob der sprachliche Ausdruck auf den gemeinten Zusammenhang überträgt.

**Innere Sprache.** Beim eigenen Sprechen können sich die zeitliche Lautfolge, der gehörte Klang und seine Bedeutung miteinander verbinden. Eine spätere Erinnerung an den Vater könnte deshalb zunächst „Pa“, dann „pa“ intern anregen. Die zugehörigen Klang- und Bedeutungsanteile können fortwirken, während der Lauterzeuger bei laufender Auslesung ausschließlich gültige Werte ohne Stimmanregung erhält. Negative Beiträge zu den für die Anregung nötigen Neuronen wären ein möglicher Weg zur Trennung von Wortvorstellung und Aussprache. Um inneres Sprechen von einem kurzen akustischen Nachhall zu unterscheiden, ließen sich neu kombinierte, kontextgerechte Wortfolgen und ihr Einfluss auf spätere Antworten bei nachweislich stummem, funktionsfähigem Lauterzeuger untersuchen.

**Grammatikentwicklung.** In wechselnden Äußerungen können bestimmte Reihenfolgen mit unterschiedlichen Personen, Gegenständen oder Handlungen wiederkehren. Gemeinsam genutzte Teilpfade und gerichtete Übergänge könnten veränderliche und konstante Anteile solcher Folgen erfassen. Grammatische Produktivität würde sich zeigen, wenn das Netz passende neue Kombinationen versteht oder selbst verwendet. Das Wiederholen auswendig gelernter Lautketten lässt diesen Schluss nicht zu. Ob sich aus den Lernregeln eine produktive Grammatik entwickelt, bleibt offen.

**Eigenständige Kommunikation.** Eine Äußerung wird funktional kommunikativ, wenn das Gegenüber sie im Kontext differenziert aufgreift und das Netz deren Folgen in späteren Situationen selbstständig nutzen kann. Die Antwort des Vaters könnte „Papa“ zu einem sozialen Handlungsmittel machen. Ein Versuch prüft, ob der Einsatz mit dem Kontext, dem Partner und seiner Antwort variiert. Verständliche Kommunikation ist ebenso wie Spracherwerb und Sprachproduktion eine unbestätigte Emergenzhypothese.

#### Entwicklung mit anderen Netzwerken

Zwei autonom arbeitende Netze können denselben Rahmenvertrag verwenden. Das eine sendet seine ausgelesenen Nutzdaten, das andere ordnet sie gemäß seiner eigenen Zuordnung lebenden Neuronen zu. Die Netze können unterschiedliche Größen, Bitzuordnungen und Entwicklungsgeschichten haben. Lediglich die gemeinsam genutzten Kanäle brauchen einen passenden technischen Vertrag. Jeder Empfänger verarbeitet die zu seiner Schreibphase eingebrachten Bits im nachfolgenden Übergang mit seinen eigenen Gewichten, Verbindungen und Biaswerten.

```mermaid
flowchart LR
    A["Netz A mit eigener Lerngeschichte"] -->|Ausgabe von A bis zur Schreibphase in B puffern| B["Netz B integriert die Erfahrung"]
    B -->|Antwort bis zur Schreibphase in A puffern| A
```

**Gegenseitige Wahrnehmung.** Wenn ein Partner auf unterschiedliche eigene Signale verschieden reagiert, können bei beiden Netzen Pfade für die entstehenden Folgen wachsen. Der andere wird dadurch als Teil einer veränderlichen Umwelt erlernbar. Ein Wechsel zu einem unabhängigen Wiedergabestrom mit denselben Signalhäufigkeiten prüft, ob die wechselseitige Abhängigkeit tatsächlich erkannt wird.

**Sozialverhalten.** Folgen einer Handlung hängen bei einem sozialen Partner auch von dessen Vorgeschichte und Reaktion ab. Ein Netz könnte durch wiederholte Interaktion partnerbezogene Erwartungen entwickeln und sein Verhalten an einen antwortenden oder abgewandten Partner anpassen. Prüfbar ist eine verlässliche Anpassung an wechselnde Partner bei denselben physischen Möglichkeiten. Vergleichbare Änderungen allein durch einen periodischen Takt wären kein Hinweis auf soziales Lernen.

**Soziales Lernen.** Ein Partner kann Wahrnehmungs- und Handlungsfolgen vormachen oder auf eigene Versuche reagieren. Das empfangende Netz integriert dies mit seinen normalen Lernregeln und könnte später eine neue Bewegung, einen Begriff oder ein Zeichen selbst verwenden. Ein kontrollierter Vergleich mit derselben Umwelt ohne Vorbild trennt sozialen Erwerb von unabhängiger Entdeckung.

**Freundschaft.** Über wiederkehrende, individuell verschieden verlaufende Interaktionen könnten partnerbezogene Präferenzen entstehen. Funktional wäre eine Bindung erkennbar, wenn das Netz über Situationen hinweg einen bestimmten Partner wieder aufsucht. Ein bloßer Kanalunterschied reicht dafür nicht aus. Ob eine solche Bindung als Zuneigung erlebt wird, bleibt offen.

**Gemeinsame Begriffsbildung.** Durch wiederholtes Zeigen, Antworten und eigenes Ausprobieren könnten unterschiedliche neuronale Repräsentationen dieselben praktisch brauchbaren Unterscheidungen tragen. Zwei Netze könnten ein Zeichen für dieselbe Objektgruppe benutzen, obwohl ihre Gewichte verschieden sind. Ein Test überträgt das Zeichen auf neue Exemplare und vertauscht die Rollen von Sender und Empfänger. Ein gemeinsamer Übertragungsstandard gewährleistet zunächst nur lesbare Nachrichten.

**Kooperation.** Wenn jedes Netz einen Teil einer benötigten Handlungsfolge ausführen kann, kann der Beitrag des einen den erlernten nächsten Schritt des anderen auslösen. Über viele Interaktionen könnten wechselseitige Erwartungen und Korrekturen bei Verzögerungen entstehen. Kooperation wäre erkennbar, wenn beide gemeinsam eine Aufgabe bewältigen und ihre Beiträge bei geänderter Rollenverteilung abstimmen. Zufällig gleichgerichtetes Parallelverhalten wäre damit noch nicht erklärt.

**Erziehung.** Ein entwickeltes Netz kann einem jungen Netz Situationen erschließen, Objekte zeigen, Laute vormachen und auf seine ersten Handlungen reagieren. Es gestaltet damit dessen Entwicklungsmilieu. Das junge Netz beginnt mit eigener schwacher Verschaltung. Weder direkte Gewichtsmanipulation noch Strukturkopien sind Teil dieses interaktiven Aufziehens. Ob es auf die Hinweise eingeht, hängt von seiner Entwicklung und den gemeinsamen Kanälen ab.

**Wissensvermittlung und Bildung.** Ein Netz könnte einem anderen durch Beispiele eine Beziehung vermitteln, die der Empfänger zuvor nicht kannte. Bildet dieser eigene Verbindungen aus, könnte er das Erworbene ohne Lehrpartner auf neue Fälle anwenden und seinerseits weitergeben. Ein Versuch vergleicht neue Netze in menschlicher, rein digitaler und gemischter sozialer Umgebung. Ein nachgesprochenes Zeichen ohne erfolgreichen Transfer wäre noch kein Nachweis erworbener Bildung.

**Kulturelle Entwicklung.** Geben unabhängig lernende Netze brauchbare Zeichen und Praktiken an weitere Generationen weiter, könnten verschiedene Gruppen bei identischen Grundgesetzen unterschiedliche Konventionen entwickeln. Wissen wäre über die Lebensgeschichte eines Individuums hinaus verfügbar. Nachzuweisen wären anhaltende Unterschiede nach Austausch der ersten Lehrenden und bei gemeinsamen Testbedingungen.

**Tradition.** Eine einzelne Form der Handlung oder Kommunikation könnte in einer Gruppe durch Vorbild, Wiederholung und soziale Antworten über mehrere Generationen erhalten bleiben. Das verknüpft motorisches und soziales Lernen mit kulturellem Gedächtnis. Ein guter Test lässt mehrere gleich brauchbare Varianten zu. So wird sichtbar, ob das Verhalten kulturell übertragen wurde oder durch die technische Umgebung erzwungen ist.

**Missverständnisse.** Ein gültiger Rahmen kann beim Empfänger eine andere gelernte Beziehung aufgreifen als beim Sender. Eine unpassende Antwort und ihre Folgen könnten beiden neue Gelegenheiten geben, ihre Zuordnungen zu verändern. Um ein semantisches Missverständnis zu zeigen, sollten Übertragungsfehler, falsch zugewiesene Kanäle und fehlende Daten zuvor gesondert geprüft werden.

**Vorurteile.** Eine zufällige oder sachlich falsche Beziehung kann durch soziale Bestätigung über viele Individuen hinweg stabilisiert werden. Hebbsches Lernen und Weitergabe bewahren hier dieselbe Art von Spuren wie bei zutreffendem Wissen. Unabhängige Gegenbeispiele und veränderte soziale Bedingungen könnten alternative Pfade stärken. Die bloße Verbreitung einer Beziehung ist kein Kriterium für ihre Richtigkeit.

<a name="gesamtsystem"></a>

### 8.7 Entwicklung des Systems als Ganzes

**Intelligenz.** Die übergreifende Hypothese verbindet Erinnern, Rekombinieren und Handeln. Ein Netz könnte erworbenes Wissen trotz Verlust einzelner Episoden rekonstruieren, auf eine unbekannte Situation übertragen und sein Verhalten an einer unerwarteten Folge korrigieren. Gerade die Verbindung dieser Leistungen wäre aussagekräftig. Ein System kann etwa eine gelernte Kette gut reproduzieren und trotzdem an jeder kleinen Abweichung scheitern. Wie weit eine solche Intelligenz über einzelne Versuchsaufgaben hinausreicht, bleibt offen.

**Selbstorganisation.** Lokale Verstärkung, globale Hemmung und die Regeln für Kanten und Population verändern die Architektur im laufenden Betrieb. Verschiedene Entwicklungsgeschichten könnten unterschiedliche, funktional nutzbare Strukturen erzeugen. Dass Dichte oder Anzahl der Neuronen sich ändern, folgt aus den Regeln. Ob dabei geordnete und für neue Aufgaben tragfähige Strukturen entstehen, ist eine empirische Frage.

**Anpassung.** Ändern sich Umwelt oder Körper, trifft vorhandenes Wissen auf neue Folgen. Wiederholte Integration kann frühere Handlungspfade relativieren und andere Nutzungen derselben Neuronen festigen. Eine erfolgreiche Anpassung würde sich in zurückgewonnener oder verbesserter Leistung unter veränderten Bedingungen zeigen. Sie ist vom schlichten Vergessen des bisherigen Verhaltens zu unterscheiden.

**Regeneration.** Gehen Kanten oder Neuronen verloren, können alternative Wege fortbestehen oder neue Kontakte bei späterer Koaktivität entstehen. Wiederholte Erfahrung könnte den Zugriff auf eine vorübergehend verlorene Leistung wiederherstellen. Eine Zunahme von $`N`$ oder eine Neuzuordnung im Adapter allein zeigt das nicht. Die Leistung ist vor dem Verlust, unmittelbar danach und nach erneuter Entwicklung zu vergleichen.

<a name="spezialisierung"></a>

**Funktionale neuronale Spezialisierung.** Alle Neuronen folgen denselben Regeln. Dennoch können Gruppen, die während der Entwicklung wiederholt an ähnlichen Vorgängen beteiligt sind, stärkere Beziehungen untereinander oder zu bestimmten Folgemustern erwerben. Rekurrenz kann diese Zusammenarbeit erhalten. Hemmung, Kantenlöschung und Wachstum können ihre Grenzen verändern. Die Gruppen dürfen sich überlappen und ihre Funktion wechseln. Selbst ein besonders häufig adressierter Knoten ist erst dann ein Hinweis auf *erworbene* Spezialisierung, wenn sein spezifischer Beitrag über die technische Kanalzuordnung hinausgeht. So könnte ein auf ein Lautfeld adressiertes Neuron auch für die Erinnerung an einen Weg wichtig werden. Fällt nach einer kurzen Störung dieses Neurons der Wegabruf bei einem stummen, funktionsfähigen Lautausgang ab, wäre das ein Hinweis auf eine zusätzliche interne Funktion.

| Mögliche Spezialisierung | Welche Erfahrung würde die Beziehungen prägen? | Woran könnte man ihre Funktion erkennen? |
|---|---|---|
| Wahrnehmungsarten | Benachbarte Bildanteile oder aufeinanderfolgende Frequenzmuster treten innerhalb eines Kanals regelmäßig gemeinsam auf. | Nach Freigabe des Kanals ergänzt die Gruppe modalitätstypische Teilmuster. |
| Multimodale Verarbeitung | Visuelle und akustische Merkmale einer gemeinsamen Quelle treffen wiederholt zeitnah zusammen. | Ein Kanal kann fehlende Teile des anderen über erlernte Zwischenwege anregen. |
| Erinnerungen | Verschiedene Hinweise führen zu einer früher integrierten Situation zurück. | Störung bestimmter Wege beeinträchtigt den Abruf, obwohl das Rohsignal weiterhin zugänglich ist. |
| Sprache und Lauterzeugung | Wortfolgen, eigene Artikulation und soziale Antworten sind wiederholt zeitlich gekoppelt. | Manche Gruppen tragen stärker zum Verstehen, andere zur geordneten Lautfolge bei. |
| Handlung und Koordination | Auslesemuster und Empfindungen über die resultierende Lage ändern sich gemeinsam. | Das Stören eines Teilpfades verschlechtert die Abstimmung bestimmter Bewegungen. |
| Aufmerksamkeit | Bestimmte Kontexte halten einzelne Muster trotz wechselnder Konkurrenz im Fokus. | Eine Störung verändert die Auswahl oder deren Dauer stärker als die bloße sensorische Reaktion. |
| Abstrakte Zusammenhänge, Kategorien und Begriffe | Verschiedene Episoden teilen Merkmale, Konsequenzen oder erlernte Zeichen. | Dieselben Wege tragen passende Antworten in neuen Kontexten und bei neuen Exemplaren. |

**Ressourceneffizienz.** Gelingt die Verallgemeinerung über viele Episoden, kann das Netz einzelne Spuren abbauen und den brauchbaren Zusammenhang behalten. Damit könnte dieselbe Leistung mit weniger Verbindungen erreichbar werden. Die Rechenkosten für kontinuierliche Aktivität, globale Prüfungen und Kontaktbildung gehen in diese Bilanz ein. Der Effekt ist nur bei vergleichbarer Leistung und Betriebsdauer aussagekräftig. Verändert sich der Kodier- oder Adapteraufwand mit, gehört auch er in die Messung der gesamten Betriebskosten.

**Autonomie.** Ohne laufende menschliche Anforderung kann das Netzwerk seine Aktivität rekombinieren, Reaktionen integrieren und durch wirksame, aus $`X`$ ausgelesene Befehle neue Erfahrungen veranlassen. Was es als Nächstes lernt, hängt dann auch vom eigenen Verlauf ab. Die mathematische Fähigkeit zum Weiterlaufen ist klar definiert. Eigenständiges sinnvolles Handeln muss sich in einer interaktiven Umwelt erst zeigen.

**Selbstüberwachung.** Ein Netz könnte frühere eigene Ausgaben und ihre Folgen so verknüpfen, dass ein fehlgeschlagener Ablauf eine neue Reaktion auslöst. Die Bias- und Strukturregeln überwachen Aktivität und Vernetzung im eng definierten Sinn. Eine verallgemeinerbare Selbsteinschätzung würde darüber hinaus Verhalten erfordern, das spezifisch auf eigene Fehler reagiert und auch in einem neuen Kontext brauchbar bleibt.

**Selbstoptimierung.** Durch wiederholte Rekombination und Integration könnte ein Netz seine eigenen unzuverlässigen Verarbeitungswege teilweise korrigieren. Von einer funktionalen Verbesserung wäre zu sprechen, wenn es mit ähnlichen Mitteln verlässlichere Ergebnisse erzielt oder eine Fähigkeit mit geringerem Ressourcenaufwand erhält. Ein solches Resultat kann ausbleiben, weil dieselben Regeln auch Irrtümer und ineffiziente Schleifen festigen. Selbstmodifikation betrifft im Kern die neuronale Struktur. Eine Änderung des Programmcodes ist kein Bestandteil der Lernregel.

**Lebenslange individuelle Entwicklung.** Jede interne und externe Erfahrung kann die Bedingungen verändern, unter denen die nächste Erfahrung verarbeitet wird. Auch die vom Netzwerk selbst gewählten oder zufällig ausgelösten Handlungen verändern, welchen Reizen es später begegnet. Die Regeln gelten während der gesamten Betriebsdauer. Ob dabei zugleich neues Lernen und langfristiger Wissenserhalt gelingen, ist mit längerfristigen, wechselnden Aufgaben zu prüfen.

<a name="informationskompression"></a>

### 8.8 Informationskompression

Das Kind im [Herdplattenbeispiel aus Kapitel 1](#intuition) hat vielleicht vergessen, welche Farbe der Topf hatte oder wann das Badewasser zu heiß war. Trotzdem kann es einschätzen, ob die Platte nach dem Kochen noch zu heiß zum Anfassen ist. Erfahrungen mit Herdplatten, heißem Wasser und anderen Wärmequellen könnten sich in einer gemeinsamen Erwartung verdichten.

**Übermäßige Hitze → Schmerz und Verletzung**

Der Pfeil bezeichnet eine mögliche Folge. Das Risiko hängt unter anderem von der Temperatur und der Dauer der Berührung ab.

**Wie sich Erfahrungen verdichten könnten.** Unterschiedliche Erlebnisse können überlappende neuronale Aktivierungsmuster auslösen. Werden Hitze und erwarteter Schmerz wiederholt gemeinsam aktiv, kann die Hebbsche Lernregel bei der Integration dieselben Verbindungen stärken. So könnte ein Pfad in vielen Situationen dieselbe Erwartung wecken.

Bei globaler Hemmung gilt für alle zu Taktbeginn vorhandenen Kanten derselbe Gewichtsabzug. Häufig genutzte Verbindungen können ihn durch wiederholte Verstärkung eher ausgleichen. Selten reaktivierte Kanten können an erregender Wirkung verlieren und bei negativem Gewicht hemmend wirken. Je negativer das Gewicht, desto wahrscheinlicher ist die Löschung bei einer Abbauprüfung. Auch zufällige Begleitmerkmale können sich festigen, denn die Regeln bewerten deren Bedeutung für die Aufgabe nicht.

Nach der Grundhypothese von UHC ist **die neuronale Struktur selbst das Gedächtnis des Netzwerks**. Erfahrungen könnten sich verdichten, indem sich die Verschaltung $`M`$ und ihre Gewichte $`W`$ fortlaufend verändern. Dieselbe Struktur verarbeitet neue Eindrücke und eigene, bereits integrierte Reaktionen. Das Modell sieht dafür weder einen eigenen Kompressionsalgorithmus noch ein zusätzliches Modul oder einen separaten Speicher vor.

**Funktionale Informationskompression** läge vor, wenn das Netz weniger Details rekonstruieren kann, aber den entscheidenden Zusammenhang weiterhin nutzt. Das Kind könnte heiße von abgekühlten Platten unterscheiden, ohne sich an die ursprünglichen Erlebnisse zu erinnern. Dieser [Wissenserhalt trotz Vergessens](#wahrnehmung) veranschaulicht *semantisches Gedächtnis*. Geht auch die Unterscheidung verloren, spricht das zunächst für bloßen Informationsverlust.

**Abstraktion und Übertragung.** Ein gemeinsames Muster könnte mehrere Leistungen aus [Abschnitt 8.5](#wissen) unterstützen. *Abstraktion* hieße hier, den Zusammenhang zwischen Hitze und Schmerz an verschiedenen Gegenständen zu erkennen. Gruppiert das Kind diese Gegenstände nach der Gefahr bei Berührung, wäre das *Kategorienbildung*. Die Verbindung mit dem Wort „heiß“ und mit Handlungen wie dem Erwärmen oder Abkühlen von Speisen könnte die *Begriffsbildung* unterstützen. Erkennt es auch bei einem unbekannten Bügeleisen, wann eine Berührung gefährlich wäre, spräche das für *Generalisierung*.

**Rekombination von Wissen.** Das Netz könnte abstrahierte Beziehungen neu verknüpfen, ohne ganze Erlebnisse zu rekonstruieren. Weiß das Kind, dass Metall Wärme gut leitet, könnte es daraus schließen, dass auch der Metallgriff eines heißen Topfs zu heiß zum Anfassen sein kann. Das wäre ein Beispiel für *logisches Schlussfolgern*. *Kreativität* könnte sich im ersten eigenen Entwurf eines doppelwandigen Bechers zeigen, dessen Luftschicht die Hände vor Hitze schützt. Die Tragfähigkeit des Schlusses, die Neuheit des Entwurfs und seine Eignung wären getrennt zu prüfen.

Informationskompression bleibt eine **empirisch unbestätigte Emergenzhypothese**. Die mathematischen Regeln garantieren weder den Erhalt aufgabenrelevanter Beziehungen noch ihre Übertragung auf neue Situationen.

<a name="sensorische-substitution"></a>

### 8.9 Räumliche Orientierung nach Ausfall der visuellen Schnittstelle

Ein Netz hat gelernt, mit einem Roboterarm nach einem klingelnden Wecker zu greifen. Steht ein Brett im Weg, zeigt das Kamerabild, auf welcher Seite die Hand vorbeikommt. Nun fällt die Kamera aus. Das Klingeln verrät weiterhin die Richtung zum Wecker. Doch wie findet das Netz die Kante des Bretts?

Fehlen gültige Bilddaten, schreibt der Adapter weder Nullen noch das letzte Bild an die Kameraadressen. Sofern kein anderer Kanal dort schreibt, behält jedes überlebende Neuron an diesen Adressen sein internes Reaktionsbit für den nächsten Takt. Bei einem gültigen Bit `0` ist das adressierte Neuron zu Beginn dieses Takts inaktiv ([Abschnitt 7.4](#datenstroeme)).

**Aktive sensorisch-motorische Erkundung.** Ist die Lage der Kante unklar, könnte das Netz die Hand am Brett entlanggleiten lassen, bis der Kontakt abbricht. Aus propriozeptiven Rückmeldungen über Gelenkstellungen und Armbewegungen könnte es dann die Position der Hand erschließen und die nächste Bewegung daran ausrichten.

**Sensorische Substitution.** Verknüpft das Netz die Richtung des Klingelns mit der ertasteten Lage der Kante, könnte eine alternative räumliche Repräsentation entstehen. Das Netz könnte die Hand zurückziehen und sie von einer anderen Ausgangsposition aus um die Kante führen, ohne das Brett erneut vollständig abzutasten. Gehör, Tastsinn und Propriozeption hätten damit gemeinsam einen Teil der visuellen Aufgabe übernommen.

**Kompensatorisches Lernen.** Anfangs müsste das Netz die Kante vielleicht jedes Mal neu suchen. Sind bei ähnlichen Tastbewegungen wiederholt dieselben Neuronen gemeinsam aktiv, kann die Hebbsche Lernregel ihre Verbindungen stärken. Mit der Zeit könnte eine kurze Berührung genügen, um den Griff an die Lage des Bretts anzupassen. Für kompensatorisches Lernen spräche, wenn das Netz dem Brett mit zunehmender Erfahrung besser ausweicht als unmittelbar nach dem Ausfall.

**Funktionale neuronale Reorganisation.** Das Modell kennt nur einen Neuronentyp und bindet kein Neuron dauerhaft an eine Sinnesmodalität. Durch synaptische und strukturelle Plastizität können neue Kontakte entstehen, sich Gewichte ändern und alte Verbindungen wegfallen. So könnte sich die [erworbene Spezialisierung](#spezialisierung) einer Gruppe verschieben. Neuronen, die bisher vor allem Bildkonturen verarbeiteten, könnten nun helfen, beim Tasten die Position der Hand zu bestimmen. Die Zuordnung externer Daten durch den Adapter bleibt dabei unverändert. Tastsignale könnten die Gruppe über interne Verbindungen erreichen, ohne dass dafür eine automatische Neuzuweisung der Kameraadressen nötig wäre.

**Funktionale Fehlertoleranz bei Ausfall sensorischer Schnittstellen.** Ein Teil der räumlichen Fähigkeiten könnte über bestehende Wege erhalten bleiben, ein weiterer durch Lernen zurückkehren. Das Netz könnte den Wecker wieder zuverlässig greifen und so den Sehverlust bei dieser Aufgabe kompensieren, ohne das Sehvermögen wiederzuerlangen. Da die Kamera weiterhin kein Bild liefert, bliebe ein bloßer Farbwechsel des Weckers unbemerkt.

Alle fünf Fähigkeiten bleiben **empirisch unbestätigte Emergenzhypothesen**. Der [Vergleichsversuch in Abschnitt 9.2](#kameraausfall) könnte zeigen, ob sie unter den bestehenden Regeln entstehen.

<a name="pruefung"></a>

## 9. Offene Entscheidungen und experimentelle Prüfung

### 9.1 Entscheidungen vor einer konkreten Simulation

| Bereich | Was noch zu bestimmen ist | Warum es das Ergebnis beeinflusst |
|---|---|---|
| Anfangszustand und Schnittstellen | $`N_0`$, anfängliche Aktivität und Biaswerte, zulässige Kontakte, sensorische Kodierung, motorische Auslese und Umwelt | Sie legen fest, welche Erfahrungen, Reaktionen und Kreise überhaupt erreichbar sind. |
| Zeitliche Organisation | Dauer des Aktivierungstakts, mögliche Asynchronität unter Einhaltung der Integrationsgrenze und Intervalle für Hemmung, Löschung und Populationsumbau. Die Referenz prüft die Kontaktbildung in jedem Takt. | Die gleiche Wahrscheinlichkeit *pro Prüfung* kann je nach Takt sehr unterschiedliche Änderungen pro Lebenszeit auslösen. |
| Größen und Begrenzungen | $`\eta_{\mathrm{gl}},\eta_{\mathrm{seq}},\beta,\alpha,\gamma`$, $`0<\rho_i<1`$, Hemmungsamplituden und -exponenten, Löschraten, Wachstums- und Todesparameter, mögliche Biasgrenzen | Ihre Verhältnisse können eine arbeitsfähige Dynamik, Sättigung, dominierende Schleifen oder Zerfall begünstigen. |
| Kontakt- und Populationspflege | Freie, begrenzte oder lokale Kandidatenwahl, Initialgewicht, Reifung, Grad oder gewichtete Vernetzung, Bezugsgröße der Dichte, Nullkapazität und Mindestbestand, Umgang mit ausgefallenen Schnittstellen | Selten genutzte Kontakte können wichtig sein. Neue Neuronen sind anfangs besonders löschgefährdet. |
| Ungleiche Zahl von Prüfungen | Global höchstens eine Geburt pro Prüfung oder mehrere Geburtsgelegenheiten, gegenüber eigenen Abbauprüfungen für viele Neuronen | Bei einer globalen Geburtsgelegenheit ist $`\mathbb E[G]=p^{\mathrm{neu}}`$, während $`\mathbb E[L]=\sum_i p_i^{\mathrm{Tod}}`$ für die geprüften Neuronen gilt. Die Summe kann das Wachstum übertreffen. |
| Selektivität und Inhalt | Inhaltsmerkmal, Zeitfenster, Eingriff in den vermuteten Rückweg und Vergleichsbedingungen nach Abschnitt 6.1 | Dieselbe mittlere Aktivität ist mit vielen verschiedenen Inhalten und Rückwegen vereinbar. |
| Schutz und Wachstum | Möglicher Schutz starker positiver Kanten, zeitlich begrenzte Reifung oder lokale Wachstumsbedingungen | Jede Ergänzung ändert die untersuchte Hypothese. Ein Nutzen lässt sich gegen den einfacheren Kern prüfen. |
| Motivation und soziale Umwelt | Umgebungen mit nachvollziehbaren Handlungsfolgen, hinreichende gemeinsame Signale für Lehren und Lernen, Beobachtung selbst entstehender Ziele | Ohne geeignete Handlungsfolgen bleibt auch komplexe interne Aktivität möglicherweise ohne erkennbaren Außenbezug. |
| Protokoll und Kodierung | Version, Nutzfelder, Kanalzuordnung, Feldgrenzen, technische Kodierung neutraler und wirksamer Werte, Erkennung ausgefallener Kanäle | Vergleichbare Erfahrungen sollten trotz Gerätewechsel oder Datenkompression auf vergleichbare Aktivierungsmuster treffen. |
| Betrieb und Fristen | Pulsdauer, Zeitfenster und Synchronisierung, Schreibkonflikte, Pufferung, Lesetakte, Zuordnung beim Tod, Laufzeit- und Speichergrenzen | Derselbe Datenstrom kann je nach Takt andere Hebb-Paare und andere Rückkopplungen erzeugen. |
| Entwicklungsumgebung | Digitale Aufgabe oder physischer Körper, Rückmeldungen von Sensoren und Partnern, Verzögerungen und Störungen | Nur beobachtbare und hinreichend zeitlich verbundene Handlungskonsequenzen können verlässlich in die Entwicklung eingehen. |

### 9.2 Versuche und Vergleichsbedingungen

Alle folgenden Versuche sind Vorschläge. Vergleichbare Anfangszustände, mehrere Zufallsstarts und getrennte Lern- und Prüfepisoden helfen, die Wirkungen einzugrenzen. Sofern ein Eingriff nicht ausdrücklich als Kontrolle gekennzeichnet ist, bleibt das Lernen auch während der Prüfung aktiv. Vor Beginn ist festzulegen, woran ein erinnerter Inhalt, eine Handlung oder ein mutmaßliches Ziel erkennbar sein soll. Die Messung selbst darf dem Netz die Lösung nicht vorgeben.

#### Vergleich der drei Hebb-Varianten

| Variante | Gleichzeitiger Hebb-Beitrag und Kandidaten für Neubildung | Gerichteter Beitrag |
|---|---|---|
| **A · Koaktivität nur am Start** | Alle aktiven Paare des Startmusters. Eine interne Paarung kann am folgenden Start zählen, soweit sie dort noch vorliegt. | Sender am Start, Empfänger in der internen Reaktion. |
| **B · Koaktivität am Start und in der Reaktion (Referenz)** | Alle aktiven Paare des Starts und der internen Reaktion. Eine unverändert übernommene Paarung zählt am nächsten Start erneut. | Wie A. |
| **C · Gefilterte Startkoaktivität (optional)** | Im ersten Startmuster alle Paare, danach am Start nur neu hinzugekommene Paare. Die interne Reaktion zählt vollständig. Die Zuordnung folgt auch bei Populationsänderungen den Neuronen-IDs. [Filtergleichung und Lernregel](#koaktivitaetsfilter) | Wie A. |

Für Variante A gilt der Hebb-Impuls $`\Delta^+_{ij}(t)=\eta_{\mathrm{gl}}x_i(t)x_j(t)+\eta_{\mathrm{seq}}x_i^{\mathrm{int}}(t+1)x_j(t)`$.

Alle drei Varianten beginnen mit denselben sechs Zustandsgrößen, Kanalbelegungen und technischen Parametern. Pro Versuchsbedingung erhalten sie dieselben zeitlich festgelegten Eingaben und dieselben Zufallszahlen je Takt, Neuronen-ID bzw. Kantenpaar und Prüfart. Die zusätzliche Kontaktbildung nach Abschnitt 4.5 bleibt in diesem Vergleich ausgeschaltet. Die drei Varianten unterscheiden sich in der zeitlichen Auswertung der Koaktivität. Für alle gilt dieselbe globale Hemmungsregel aus Abschnitt 4.1. Kurze Wiederholungen aufgezeichneter Übergänge isolieren Rechenunterschiede. In freien Läufen dürfen Aktivitäten und Struktur bei gleichen Zufallszahlen auseinanderlaufen, sobald sich die Wahrscheinlichkeiten ändern.

1. **Identische Lernraten.** In A, B und C dieselben $`\eta_{\mathrm{gl}}`$ und $`\eta_{\mathrm{seq}}`$ einsetzen. Positive Impulse vor Begrenzung sowie Gewichtsänderungen nach Hemmung und Begrenzung getrennt erfassen. Diese Bedingung zeigt die Gesamtwirkung der Regelwahl einschließlich der veränderten Verstärkungsmenge.
2. **Vergleichbar kalibrierte effektive Verstärkung.** Auf einer gemeinsamen, getrennten Kalibrierfolge denselben Satz bestehender Kanten auswerten. Als Zielgröße den mittleren positiven Hebb-Impuls je beobachteter bestehender Kante und Takt vor Hemmung und Begrenzung verwenden. $`\eta_{\mathrm{seq}}`$ festhalten, da alle drei Regeln auf dieser Folge denselben gerichteten Beitrag liefern. $`\eta_{\mathrm{gl}}`$ je Variante so wählen, dass der mittlere gleichzeitige Beitrag denselben vorab gewählten Zielwert erreicht. Dazu muss jede Variante auf der Kalibrierfolge gleichzeitige Treffer haben. Die so bestimmten Raten für die Prüfläufe einfrieren. Dort die tatsächlich erreichte Verstärkung erneut berichten, da sie sich mit der Aktivitätsverteilung ändern kann.

**Nachgerechneter Kurzvergleich.** Für eine bestehende Kante sind in der folgenden Tabelle jeweils die beiden Bits ihrer Endpunkte angegeben. Die vier Takte beider Folgen haben dieselben internen Reaktionen. In der zweiten Folge setzt der Adapter vor Takt 2 beide Bits auf null und vor Takt 4 beide auf eins.

| Folge | Startmuster in den vier Takten | Interne Reaktionen |
|---|---|---|
| Kalibrierfolge, ohne Schreibzugriff | 11, 11, 11, 00 | 11, 11, 00, 11 |
| Separate Prüffolge, mit Schreibzugriffen | 11, 00, 11, 11 | 11, 11, 00, 11 |

Jede Folge beginnt mit einem initialen Startmuster. Auf beiden Folgen gibt es zwei gerichtete Treffer. Auf der Kalibrierfolge zählt A drei gleichzeitige Treffer, B sechs und C vier. Auf der Prüffolge bleiben die Anzahlen für A und B gleich. In C kommt am vierten Start ein neues Paar hinzu, sodass fünf gleichzeitige Treffer zählen. Bei $`\eta_{\mathrm{seq}}=0{,}01`$ ergeben sich folgende **Summen der positiven Lernimpulse** vor Hemmung und Begrenzung.

| Variante | Kalibrierfolge bei identischem $`\eta_{\mathrm{gl}}=0{,}02`$ | Prüffolge bei identischer Rate | Kalibriertes $`\eta_{\mathrm{gl}}`$ | Kalibrierfolge bei kalibrierter Rate | Prüffolge bei kalibrierter Rate |
|---|---:|---:|---:|---:|---:|
| A | 0,08 | 0,08 | 0,04 | 0,14 | 0,14 |
| B | 0,14 | 0,14 | 0,02 | 0,14 | 0,14 |
| C | 0,10 | 0,12 | 0,03 | 0,14 | 0,17 |

Die Kalibrierung gleicht hier den mittleren Gesamtimpuls auf 0,035 pro Takt an. Auf der Prüffolge erhält C mit den eingefrorenen Raten einen höheren Gesamtimpuls als B. Das am vierten Start neu entstandene Paar zählt in C mit der kalibrierten Rate 0,03, während C auf der Kalibrierfolge an diesem Start keinen Treffer hatte. Das Beispiel zeigt, wie die zeitliche Verteilung der Treffer das Ergebnis bei gleicher mittlerer Kalibrierstärke verändert. Ob eine solche Verteilung das Erinnern oder die Anpassung verbessert, ist Gegenstand der Netzwerkversuche.

**Messgrößen für beide Vergleichsbedingungen**

| Bereich | Messung |
|---|---|
| Gedächtnis und autonome Assoziation | Teilmusterabruf nach festen Verzögerungen, falsch-positive Abrufe, Neubildung interner Kontakte ohne gepaarte Eingabe sowie Festigung bei wiederholter Reaktivierung erfassen. |
| Selektivität und Schleifen | Nach einem Teilreiz die Rückkehr des passenden Inhalts gegenüber konkurrierenden Inhalten messen. Dauer, Vielfalt und Unterbrechbarkeit der Schleifen sowie den Anteil der Zeit in einem dominanten Muster auswerten. |
| Regulation und langfristige Stabilität | Verteilung der Gewichte, Anteil an beiden Begrenzungen, Aktivitäts- und Biasverläufe, Häufigkeit und Betrag der globalen Hemmung, Kantenlöschung, Verbindungsdichte, Geburten und Neuronentode über gleich lange Läufe aufzeichnen. |
| Anpassungsfähigkeit | Nach einem Wechsel der Handlungsfolgen messen, wie rasch die neue Beziehung nutzbar wird und wie viel zuvor erworbenes Wissen abrufbar bleibt. |
| Rechen- und Speicheraufwand | Bei gleichem Ausgangsbestand und Lastprofil Laufzeit pro Takt, erreichten Durchsatz und Spitzenspeicher vergleichen. Bei C auch Identitätsabgleich und temporäre Daten messen. Bei abweichender Netzdichte zusätzlich die jeweilige Zahl aktiver Neuronen und existierender Kanten berichten. |

Ein möglicher Nutzen der Filterung zeigt sich im Vergleich B gegen C bei gleichen Raten und bei angeglichener mittlerer Verstärkung. A gegen B prüft den Beitrag der unmittelbaren Reaktionskoaktivität bei vollständiger Startzählung. Erst reproduzierbare Vorteile auf unabhängigen Prüfaufgaben könnten die zusätzliche Komplexität von C begründen.

**Zusätzliche Kontrolle zur Kontaktbildung.** Um den Beitrag der Koaktivität zur Bildung und zur Verstärkung von Kontakten getrennt zu prüfen, lässt sich in einem eigenen Versuch $`\eta_{\mathrm{gl}}=0`$ setzen. Die Koaktivität am Start und in der Reaktion bestimmt dabei wie in B, welche fehlenden Kontakte für eine Neubildung infrage kommen. Bestehende Kontakte erhalten Hebb-Verstärkung ausschließlich durch die zeitlich gerichtete Beziehung.

<a name="zeitfolgetest"></a>

#### Vergleichsversuch zur gerichteten Kontaktbildung

**Rechenprüfung.** Der Versuch vergleicht Variante B ohne und mit der [experimentellen Option](#zeitfolge). Für jeden Fall mit denselben zwei unverbundenen Neuronen beginnen, beide Richtungen zulassen, alle Kandidaten annehmen und Löschung sowie Populationsänderung aussetzen. Die vorgegebenen Übergänge sind Testdaten für die Integration. Die rechte Seite bezeichnet immer die interne Reaktion vor dem Schreiben.

| Start → Reaktion in der Reihenfolge A, B | Neue Kontakte in Variante B | Neue Kontakte mit Option |
|---|---|---|
| 10 → 01 | keine | nur A → B |
| 01 → 10 | keine | nur B → A |
| 10 → 11 | beide Richtungen | beide Richtungen, je einmal |
| 10 → 00, anschließend extern 01 schreiben | keine | keine |

Für eine bereits vorhandene Kante A → B muss der Übergang $`10\to01`$ in beiden Bedingungen denselben gerichteten Lernimpuls liefern. Für $`10\to11\to01`$ zusätzlich die Gewichtsdifferenz aus Abschnitt 4.5 vor der Begrenzung prüfen.

**Funktionsprüfung.** In freien Läufen die Ausgangszustände, zulässigen Kontakte, Eingaben, Zeitpläne und Zufallszahlen wie beim Vergleich A/B/C paaren. Getrennte Episoden mit gerichteter, umgekehrter und zeitlich gemischter Folge bei gleichen Einzelhäufigkeiten verwenden. Zwischen Episoden eine Pause ohne Zielreiz einlegen und die tatsächlich gezogenen Übergänge einschließlich der Pausen protokollieren. Eine lückenlose Wiederholung A, B, A, B enthält auch B → A. Externe Reihenfolge, interne Folgetreffer und gleichzeitige Überlappung getrennt auswerten.

**Entscheidungskriterium.** Vorab festlegen, woran die Reaktion B erkennbar ist, welche Trefferquote erreicht werden soll, welche Fehlalarmrate tolerierbar ist und wie viele Lernepisoden zur Verfügung stehen. In unabhängigen Prüfepisoden nur A vorgeben und B in der unmittelbar folgenden internen Reaktion vor jedem weiteren Schreibzugriff messen. Als Fehlalarm zählt das Auftreten von B nach einem vorab festgelegten unpassenden Hinweis. In der umgekehrten Versuchsbedingung die Rollen von A und B vertauschen. Die Hypothese wird gestützt, wenn die Zusatzregel über mehrere Zufallsstarts verlässlich weniger Lernepisoden bis zur Zielquote bei eingehaltener Fehlalarmgrenze benötigt. Läufe ohne Zielerreichung gesondert ausweisen und in der Auswertung berücksichtigen. Die Unsicherheit der gepaarten Unterschiede und die Trefferquote nach einer Pause berichten. Zusätzlich Zeit bis zur ersten Kante, Gewichtsdifferenz der Richtungen, Fehlassoziationen, Dichte, Kantenverluste und Rechenaufwand erfassen. Eine Kontrolle mit vergleichbarer Zahl zufällig gewählter zulässiger Neukontakte prüft, wie viel allein die höhere Dichte erklärt. Ein früherer Kontakt ohne verlässlich bessere Vorhersage bei tolerierbarer Fehlalarmrate stützt die Nutzenhypothese nicht.

<a name="kameraausfall"></a>

#### Räumliche Orientierung nach Kameraausfall

**Ausgangslage und Ausfall.** Während das Netz die [Greifaufgabe aus Abschnitt 8.9](#sensorische-substitution) erlernt, wechseln Brett und Wecker unabhängig voneinander die Position. Bei gleichem Klingeln die freie Seite wechseln. Steuert die Hand schon vor dem ersten Kontakt auf die sichtbare Öffnung zu?

Anfangs identische Kopien vor dem Ausfall, unmittelbar danach und nach gleich langer Erkundung prüfen. Wie weit bewegt sich die Hand und wie oft erreicht sie den Wecker innerhalb einer festen Frist? Auch unbekannte Anordnungen einbeziehen. Harte Stöße gegen das Brett und leichte Tastkontakte getrennt zählen. In einzelnen Versuchen die Hand nach dem Ertasten der Kante versetzen. Gelingt der Umweg ohne erneute Suche?

**Vergleichsbedingungen.** In einem Lauf bleibt die Kamera aktiv. Für den Ausfall nur die Bilddaten weglassen und alle Adapteradressen beibehalten. Verluste adressierter Neuronen gesondert erfassen. Gültige Nullrahmen dienen als eigene technische Kontrolle. Nach dem Ausfall drei Kopien vergleichen.

- Die erste erkundet selbst. Ihre Bewegungen beeinflussen die nächsten Tast-, Schall- und Lagesignale.
- Die zweite erhält dieselben Signale als Aufzeichnung, unabhängig von ihren Bewegungen.
- Die dritte erkundet ebenfalls selbst. Nur bei ihr bleiben während der Erkundung Gewichte, Verschaltung, Bias, gleitende Aktivitätsmittel der einzelnen Neuronen und Neuronenbestand konstant. Die neuronale Aktivität selbst entwickelt sich weiter.

**Auswertung.** Danach steuern alle drei Kopien den Arm ohne Bilddaten und erhalten Rückmeldungen zu ihren eigenen Bewegungen. Die Leistung direkt nach dem Ausfall getrennt vom späteren Zugewinn ausweisen. Für kompensatorisches Lernen durch aktive Erkundung spräche, wenn die erste Kopie auch bei neuen Anordnungen verlässlich einen Teil des Verlusts aufholt und sich stärker verbessert als beide Kontrollen. Wie viel vom Zugewinn geht verloren, wenn in getrennten Tests Tast-, Schall- oder Lagesignale kurz ausbleiben?

**Ergänzende Kontrollprüfung.** Zu jedem Messzeitpunkt alle drei Kopien zusätzlich in kurzen, getrennten Prüfläufen mit ausgesetzter Plastizität testen. Dazu vom jeweiligen Zustand aus dieselben Größen konstant halten wie bei der dritten Kopie während der Erkundung. Aktivität und Rückmeldungen laufen weiter. So lässt sich die bis dahin erworbene Leistung ohne weiteres Lernen messen. In den regulären Prüfläufen bleibt das Lernen aktiv.

**Interne Reorganisation.** Vor dem Ausfall eine Gruppe suchen, deren kurze Störung die Orientierung an sichtbaren Kanten beeinträchtigt. Vom Adapter ausgelesene oder beschriebene Neuronen ausschließen. Schon vor dem dauerhaften Ausfall in einem getrennten Lauf die Bilddaten kurz aussetzen. Beim Ertasten der Kante den Griff mit und ohne kurze Störung derselben Gruppe vergleichen. Diesen Test unmittelbar nach dem Ausfall und nach der Erkundung mit denselben überlebenden Neuronen wiederholen. Nimmt der Einfluss der Störung auf den Griff stärker zu als bei einer gleich großen, ähnlich vernetzten Vergleichsgruppe, spräche das für einen veränderten funktionalen Beitrag. Ein schon vor dem Ausfall messbarer Beitrag zur taktilen Orientierung spräche für eine bestehende multimodale Funktion. Nimmt dieser Beitrag zu, könnte sich die Funktion verstärkt haben. Ein erst nach der Erkundung nachweisbarer Beitrag wäre ein Hinweis auf eine neu erworbene Beteiligung. Änderungen der Kontakte und Gewichte allein belegen keinen Funktionswandel.

#### Versuchsfragen

| Fragestellung | Versuch und aussagekräftige Beobachtung |
|---|---|
| Wie wirkt der Regulationskreis? | Vollständigen Kern mit Durchläufen vergleichen, in denen jeweils nur der globale Hemmungsimpuls, die Biasregel oder die Kantenlöschung ausgesetzt wird. Aktivität, Biasverteilung, Anteil negativer Kanten, Löschungen, Geburten und Verluste über die Zeit erfassen. Prüfen, ob Hemmungsereignisse zeitlich tatsächlich vor Gewichtsabnahme, Gradverlust und verändertem Todesrisiko liegen. |
| Lernt das Netz dauerhafte und selektive Assoziationen? | Bild und Laut wiederholt paaren, später nur eines darbieten. Trefferquote bei vollständigen, unvollständigen und neu kombinierten Reizen gegen ungepaarte Kontrollen vergleichen. Die Abrufleistung nach Ablenkung und nach einem längeren Intervall getrennt messen. |
| Wirkt Integration vor der Rückkopplung? | Identisch initialisierte Durchläufe vergleichen, einmal mit der festgelegten Reihenfolge und einmal mit absichtlich verzögertem Update. Den Einfluss des soeben integrierten Übergangs auf die nächste Verarbeitung und die längerfristige Musterpersistenz messen. |
| Gibt es strukturiertes Denken ohne äußeren Input? | Nach einer Lernphase alle externen Schreibimpulse aussetzen und den neuronalen Takt fortführen. Prüfen, ob bekannte Pfade gezielt reaktiviert und neue verwertbare Folgen gebildet werden. Zufallsnetze mit ähnlichen Aktivitätsraten sowie unterbrochene Rückwege als Vergleich heranziehen. |
| Kann das Netz bei kontinuierlicher Auslesung handeln und innehalten? | Bei eingeschaltetem Aktor jeden Takt samt Rahmeninhalt, Zeitpunkt und tatsächlichem Geräteereignis protokollieren. Erzwungene neutrale Werte, gültige Befehle, fehlende Rahmen und unterbrochene Aktorverbindung getrennt prüfen. Danach frei gelernte Folgen untersuchen. Bleibt ein handlungsfähiges Netz bei gültiger neutraler Ausgabe intern aktiv und kann es anschließend selbst in eine wirksame Ausgabe wechseln? |
| Gelingt gelernte Impulskontrolle? | Den gleichen auslösenden Reiz in zwei zuvor erfahrenen Kontexten darbieten. Auftreten des vorbereiteten Musters, Übergang zur neutralen bzw. wirksamen Ausgabe und spätere Ausführung vergleichen. Den vermuteten Rückweg oder hemmenden Einfluss kurz stören und eine gleich starke Störung außerhalb des Pfades als Kontrolle verwenden. Das prüft einen funktionalen Beitrag zur Unterlassung. Das subjektive Erleben bleibt offen. |
| Unterstützt handlungsfreie Vorbereitung die spätere Wahl? | Bei gleichem Eingang und kontinuierlicher Auslesung prüfen, ob während neutraler Takte verschiedene erlernte Handlungsfolgen, erwartete Konsequenzen oder Wortfolgen intern erkennbar sind. In Vergleichsläufen einen dieser Pfade nur während der Vorbereitung unterbrechen. Eine spezifische Veränderung der späteren Wahl oder Äußerung wäre aussagekräftiger als längeres Schweigen. |
| Kann sich ein Irrtum lösen? | Erst A → B, später verlässlich A → C erleben lassen. Vorhersagen und Verhalten auf zurückgehaltenen Beispielen prüfen. Eine Bedingung mit rein interner Wiederholung zeigt, wann Wiederverarbeitung Selbstbestätigung begünstigt. |
| Überlebt Wissen den Verlust der Episode? | Die direkte Herdplatte-Schmerz-Verbindung in einem kontrollierten Vergleich entfernen. Danach auf bekannte und neue Wärmequellen testen. Einen Vergleich mit ebenfalls unterbrochenem Umweg über Hitze hinzufügen. So lässt sich lokaler Kantenverlust von funktionalem Wissensverlust trennen. |
| Verdichtet das Netz Erfahrungen zu nutzbarem Wissen? | In einer Simulation viele Wärmequellen in heißem und abgekühltem Zustand zeigen. Farben und Orte unabhängig von der Temperatur variieren. Zunächst den Abruf einzelner Szenendetails und die Gefahrenerkennung prüfen. Nach weiteren Erfahrungen prüfen, welche episodenspezifischen Verbindungen verschwunden und welche Details noch abrufbar sind. An vertrauten und neuen Gegenständen Treffer bei Hitze und Fehlalarme nach dem Abkühlen getrennt messen. Für [Informationskompression](#informationskompression) spräche nachlassender Detailabruf bei erhaltener Unterscheidung. Den Transfer auf neue Gegenstände gesondert auswerten. Prüfen, ob eine kurze Störung desselben Pfades diese Leistung bei mehreren Wärmequellen stärker beeinträchtigt als eine gleich starke Störung außerhalb des Pfades. |
| Entstehen Zeitverständnis, Schlussfolgern und Kreativität? | Neue Kombinationen bekannter Ereignisse, umgekehrte Reihenfolgen und veränderte Abstände anbieten. Anschließend bisher ungesehene Folgen vorhersagen oder Aufgaben mit neu kombinierten Lösungen bearbeiten lassen. Neuheit, Trefferrate und Eignung getrennt erfassen. |
| Entstehen Persönlichkeit, Wille und Planung? | Kopien desselben Anfangsnetzes in verschiedenen Umwelten entwickeln lassen. In einer gemeinsamen Testsituation stabile Präferenzen prüfen. Einen gewohnten Weg blockieren und beobachten, ob das Netz alternative Handlungen zum selben Ziel findet. |
| Können Netze Wissen sozial weitergeben? | Gleich initialisierte junge Netze in menschlicher, rein digitaler oder gemischter sozialer Umgebung entwickeln lassen. Signale und übertragene Fähigkeiten an neuen Aufgaben prüfen. Eine weitere Generation ohne ursprünglichen Lehrpartner trennt kurzfristige Nachahmung von fortbestehender Tradition. |
| Spart das lernende System Ressourcen? | Dichte und spärliche Implementierung sowie Wachstum mit und ohne Abbau bei vergleichbarer Leistung untersuchen. Spitzen- und Dauerspeicher, Rechenzeit, Kantenänderungen und den Aufwand in Phasen ohne Input mitrechnen. |
| Was lässt sich über Bewusstsein beobachten? | Mit den Kontrollen aus Abschnitt 6.1 prüfen, ob das Netz den Inhalt einer integrierten eigenen Reaktion kausal erneut verarbeitet und ob die spätere Handlung davon abhängt. Ein positives Resultat würde die funktionalen Bedingungen der Identitätsthese stützen. Die subjektive Innenperspektive bleibt durch diesen Versuch unentschieden. |
| Bleiben Aktivität und Größe langfristig arbeitsfähig? | Lange Läufe bei Ruhe und wechselnder Beanspruchung über mehrere Zufallsstarts. Zeitanteile in Stille oder Sättigung, Verteilung der Rückkehrzeiten, Dichte, Geburt und Tod pro Intervall, Größenverlauf und verbleibende Leistung messen. Ein konstantes Aktivitätsmittel kann verdecken, dass sich nur ein einzelner Kreis ständig wiederholt. |
| Unterstützt die Kodierung Generalisierung? | Überlappende Muster A und B sowie Varianten mit neuen Merkmalen verwenden. Teilmusterabruf und Übertragung auf untrainierte Kombinationen gegen zufällig permutierte Zuordnungen mit gleichem Bitanteil prüfen. Feststellen, ob gleiche IDs dieselben Kanten treffen. |
| Bildet sich die zeitliche Richtung ab? | A → B und B → A bei gleicher Häufigkeit und Koaktivität gegen zeitlich gemischte Folgen vergleichen. Vorhersage des Nachfolgers und asymmetrische Gewichtsänderungen messen. Gleichzeitigen und gerichteten Lernanteil einzeln variieren. |
| Konkurrieren innere Muster und äußere Impulse? | Nach dem Anregen eines bekannten inneren Kreises einen unabhängigen Reiz darbieten. Stärke, Anteil adressierter Positionen und Dauer variieren. Persistenz außerhalb überschriebener Bits, Erholung nach Freigabe und Wechsel zum neuen Muster getrennt messen. |
| Kann das Netz den Ausfall der visuellen Schnittstelle teilweise kompensieren? | Im [Versuch zum Kameraausfall](#kameraausfall) prüfen, welche räumlichen Fähigkeiten sofort erhalten bleiben, welche durch eigene Erkundung zurückkehren und ob zuvor überwiegend visuell genutzte Neuronen zur neuen Leistung beitragen. |
| Was bewirken kontinuierliche und multimodale Daten? | Identische Nutzinformation mit synchronen, versetzten, fehlenden und dauernd wiederholten Rahmen einspeisen. Querabruf Bild ↔ Laut, Einfluss der neuen Schreibbits auf den nachfolgenden Übergang und Lernerhalt getrennt nach Modalität messen. Gültige Nullrahmen mit Stummschalten des Kanals vergleichen. |
| Lernt das Netz Folgen eigener Handlungen? | In zwei Umgebungen löst dieselbe Bewegung verschiedene sichtbare Folgen aus. Voraktivierung der jeweiligen Folge, Anpassung nach Änderung der Zuordnung und Verhalten bei technisch blockierter Aktion erfassen. Unabhängig abgespielte identische Folgen kontrollieren reine Korrelation. |
| Entstehen Koordination und Nachahmung? | Eine neue Bewegungs- oder Lautfolge vorführen und nur ihre beobachtbaren Folgen darbieten. Ähnlichkeit, zeitliche Reihenfolge und Wiederholbarkeit im eigenen Ausgang gegen spontane Aktivität und eine Kontrollgruppe ohne Vorführung vergleichen. |
| Entstehen Sprache, produktive Grammatik und verständliche Kommunikation? | Gesicht, Wort und Antworten eines Partners unter kontrollierten Bedingungen kombinieren. Abruf in neuen Situationen, spontane Äußerung in Abwesenheit des Vorbilds, Verständlichkeit bei unabhängigen Hörern und neu kombinierte Äußerungen prüfen. Ein akustisch ähnliches Echo alleine trägt keine semantische Deutung. |
| Stimmen die technischen Zuordnungen? | Gültige 0, gültige 1 und fehlendes Feld für dieselbe ID testen. Bei überlappender Lese- und Schreibadresse lässt sich mit entgegengesetzten Bitwerten prüfen, ob der Ausgang die integrierte Reaktion und der Folgetakt den neuen Eingang erhält. Nach Entfernen einer früheren Matrixzeile und anschließendem Wachstum identische Übertragung auf überlebende IDs prüfen. Beliebige Ausgänge auf strukturell gültige Rahmen testen. |
| Reicht der Takt für den vorgesehenen Einsatz? | Für jeden Kanal vorab Frist, tolerierte Ausfälle und Lastprofil festlegen. Unter Dauer- und Spitzenlast Ende-zu-Ende-Latenz, Streuung, obere Quantile, maximale beobachtete Verzögerung, Fristverletzungen, Speicher und Pufferverluste messen. Eine gemessene Höchstzeit ist noch keine garantierte obere Schranke. |
| Spezialisieren sich gleichartige Neuronen? | Entwicklung mit identischer Kanalbelegung und unterschiedlichen Aufgaben vergleichen. Selektive Störungen im Prüfversuch und Wiederherstellung einzelner Gruppen können erlernte Beiträge zum Abruf, zur Koordination oder zu Kategorien sichtbar machen. Ein direkt adressiertes Neuron in einer Aufgabe ohne seinen Kanalinhalt kurz stören und mit gleich stark vernetzten, unadressierten Neuronen vergleichen. Bleibt ein spezifischer Ausfall auch bei intakter technischer Ein- und Ausgabe nachweisbar? |
| Entstehen geteilte Bedeutung und Kooperation? | Sender und Empfänger an unbekannten Situationen und mit wechselnden Rollen prüfen. Nur die zeitliche Zuordnung der Nachrichten in einer Kontrollbedingung mischen. Aufgabenleistung, erfolgreiche Übertragung an einen neuen Partner und kontextspezifische Antworten vergleichen. |
| Bleibt die interne Lernspur bei widersprechenden externen Bits erhalten? | Identische Startzustände, Daten und Zufallsziehungen verwenden. Nur im Kontrolllauf die Zielbits schon vor dem Lernen ersetzen. Direkt im ersten abweichenden Takt gerichtete und gleichzeitige Lernimpulse, Aktivitätsmittel, Bias und Auslesung mit den berechneten Werten vergleichen. Im Folgetakt den Einfluss der geschriebenen Bits als Sender und auf die in der jeweiligen Variante gezählten Startpaare prüfen. In längeren Läufen die Abrufbarkeit der inneren Folge messen. |
| Bestehen innere Folgen bei laufendem Eingang fort, und wie wirken neue Informationen mit ihnen zusammen? | Einen bekannten inneren Verlauf anregen und bei gleicher Datenrate passende, widersprechende oder zeitlich gemischte Hinweise einspeisen. Auf extern unbelegten Neuronen die Fortsetzung verfolgen. Den Hinweis bei gleichem Start einmal weglassen, in einem weiteren Lauf den inneren Rückweg stören. Verändert erst das Zusammenspiel beider die intern gezogene Antwort und die spätere Lösung? |
| Entsteht eine interne Repräsentation jenseits der Nutzfelder? | Dieselbe Beziehung einmal über Bild, einmal über Berührung erfahren lassen. Auf neue Beispiele übertragen. Prüfen, ob ein Muster abseits der Kanaladressen die Beziehung unabhängig von Rohbits und Modalität vorhersagt. Seine kurzzeitige Störung sollte die Übertragung beeinträchtigen. Als Kontrolle Kanalwerte und gleich große unbeteiligte Gruppen prüfen. |
| Was ermöglicht Wachstum bei gleicher Schnittstelle? | Bei identischer Nutzfeldbreite, Kanalbelegung, Umwelt und Zeitbudget wachsende Netze mit Netzen fester Größe vergleichen. Eine zusätzliche Aufgabe einführen und neue Leistung, Erhalt alter Fähigkeiten und Beiträge neu gebildeter Neuronen messen. Ausfälle und Neuzuordnungen gesondert erfassen. Mehr Neuronen allein belegen keinen Fähigkeitsgewinn. |
| Wie entwickeln sich spontane Befehle und neutrale Zustände? | Vor und während des Lernens die Ziehungen zweier fester IDs vor der Populationsprüfung mit dem Mittel der bedingten Neutralwahrscheinlichkeiten vergleichen. Gültige Auslesungen desselben Paars nach der Prüfung separat mit der auf sein Überleben und Auslesen bedingten Vorhersage vergleichen. Ausfälle und Neuzuordnungen getrennt protokollieren. Sie sind keine neutralen Rahmen. Mit festen Endpunkten kontrollieren. Bei funktionsfähigem Aktor in vertrauten und neuen Kontexten Warten, Ausführung und Anpassung nach geänderten Folgen messen. Dauerhafte Neutralität allein zeigt keine flexible Kontrolle. |
| Wie wirkt eine begrenzte Kontaktkapazität? | Bei identischen zulässigen Kanten, Anfangszuständen und Parametern nur den Nenner der Dichte variieren. Globale Dichte, Anteil belegter zulässiger Kontakte, Geburten, Todesfälle und Leistung über mehrere Läufe messen. Einzelne Überlebende, Nullkapazität und vollständiges Aussterben gezielt als Randfälle prüfen. |
| Wie unterscheiden sich globale Hemmung und konstante multiplikative Abschwächung? | Mit identischen positiven Anfangsgewichten, Masken, Biaswerten, Eingangsdaten, Hebb-Raten und Prüftakten starten. Im Vergleichsarm gilt $`\widetilde w_{ij}=\mathrm{clip}_{[-1,1]}\bigl((1-\lambda)w_{ij}(t)+\Delta^+_{ij}(t)\bigr)`$ mit $`0<\lambda<1`$. Im Referenzarm gilt die gemeinsame Aktualisierung mit dem globalen Abzug $`J_tH_t`$. Die mittlere anfängliche Absenkung beider Bedingungen vergleichbar kalibrieren und getrennte, reproduzierbare Zufallsfolgen für Aktivierung und Strukturprüfungen verwenden. Gewichtsverteilungen, Vorzeichenwechsel, Kanten- und Neuronenverluste, Aktivität sowie Abruf seltener Assoziationen vergleichen. |
| Erfasst die Integration interne Paare vor einem widersprechenden Schreibzugriff? | Den Dreineuronenfall aus Abschnitt 4.1 bei vorhandenen Kanten B ↔ C wiederholen, zuerst ohne, dann mit anschließendem Schreiben von C auf null. Für beide Richtungen in B und C je einen gleichzeitigen Impuls vor dem Schreiben erwarten. In A entsteht im selben Übergang keiner. Den gerichteten Impuls von A aus, die gemeinsame Hemmungsziehung und das fertige Gewicht gesondert protokollieren. |
| Können allein intern aktive Paare neue Kontakte bilden? | Die Neuronen B und C des Dreineuronenbeispiels zunächst unverbunden lassen und beide Kontaktrichtungen zulassen. Eine gemeinsame interne Reaktion auslösen. Kandidaten, neu gesetzte Maskeneinträge und Anfangsgewichte prüfen, auch bei nur einer zulässigen Richtung. Danach in freien Durchläufen ohne neue Eingabe messen, wie oft zuvor getrennte Muster einen dauerhaften Kontakt bilden und ein späterer Teilreiz das jeweils andere Muster reaktiviert. |
| Zählt eine Übernahme anders als eine neue Ziehung? | Ohne Strukturumbau ein integriertes aktives Paar unverändert übernehmen, mit identischen Bits überschreiben oder durch Schreiben erstmals herstellen. Die Startindikatoren müssen für diese drei Fälle in A und B jeweils eins ergeben, in C null, null und eins. Werden die Endpunkte in der neuen Reaktion gemeinsam gezogen, entsteht in B und C in jedem der Fälle ein gleichzeitiger Reaktionsbeitrag. A berücksichtigt diesen Reaktionsterm im aktuellen Takt nicht. Gerichtete und gleichzeitige Beiträge getrennt protokollieren. Den Übernahmetest nach Umnummerierung, Tod sowie mit einem neu hinzugekommenen aktiven Neuron wiederholen. |
| Verändert das Lernen in eingabefreien Phasen Abruf, Kreativität und autonome Verarbeitung? | Zunächst getrennte Bild-, Laut- oder Bewegungsmuster lernen lassen. In einer anschließenden Phase ruhen die Eingangskanäle. Im Vergleich von A, B und C neu gebildete innere Verknüpfungen, spätere Teilmusterabrufe und die Lösung bisher ungesehener Kombinationsaufgaben messen. Neuheit, sachliche Eignung, Fehlassoziationen und die Dauer selbstverstärkender Schleifen getrennt auswerten. |
| Welche Folgen hat die zusätzliche Reaktionskoaktivität für die Regulation? | Für A, B und C unter beiden Lernratenbedingungen über mehrere Zufallsstarts Verbindungsdichte, Aktivität, Zahl und Stärke globaler Hemmungsereignisse, Löschungen, Geburten und Verluste erfassen. Den unmittelbaren Mehrbeitrag zum Gewicht von späteren Rückwirkungen auf Aktivität und Hemmungsrate trennen. Prüfen, wann Vielfalt und Abruf erhalten bleiben und wann Sättigung, starre Kreise oder Populationsverlust auftreten. |

Ein erster Versuch sollte zugleich Gedächtnisbildung, spätere Veränderbarkeit und ausreichende Aktivitätsvielfalt zeigen. Ein System, das alle Gewichte sättigt, kann beständig wirken und dennoch kaum neue Unterschiede lernen. Eines, das ständig neue Muster erzeugt, kann ebenso jede erworbene Beziehung verlieren. Aussagekräftig wäre etwa ein Netz, das eine gelernte Beziehung nach längerer Pause noch nutzen und seine Handlung nach einer veränderten Erfahrung gezielt anpassen kann.

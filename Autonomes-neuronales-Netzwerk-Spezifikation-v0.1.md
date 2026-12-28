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

Dasselbe Netzwerk kann in fünf [Betriebsmodi](#betriebsmodi) arbeiten. In allen fünf erzeugt es eigene Reaktionen und kann sie über den Adapter ausgeben. In den vier **plastischen Modi** lernt es während der Verarbeitung. Ob Neuronen entstehen oder absterben können, lässt sich dabei getrennt einstellen. Im **nichtplastischen Modus** verarbeitet es neue Eindrücke und eigene Reaktionen mit der bereits erworbenen Struktur, ohne sie weiter zu verändern. Sofern nicht anders angegeben, beziehen sich die Regeln und Diagramme auf den vollständig plastischen Modus.

**Inhalt**

- [1 · Intuition und Bewusstseinsthese](#intuition) · [2 · Der mathematische Verarbeitungsschritt](#uebergang) · [3 · Neuron und Verschaltung](#verschaltung)
- [4 · Integration und Plastizität](#plastizitaet) · [5 · Wachstum, Abbau und Regulation](#regulation) · [6 · Selektive Rückkopplung](#rueckkopplung)
- [7 · Adapter, Handlung und Entwicklungsumgebung](#umgebung)

**Zeitlich aufeinanderfolgende Aktivierungen** · [Experimentelle Kontaktbildung](#zeitfolge) · [Vergleich mit der Referenz](Experimenteller-Rahmen-v0.1.md#zeitfolgetest)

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

**Subjektives Erleben und Lernen.** Könnte das Netz seine Angst angesichts der schützenden Glasscheibe auch dann neu bewerten, wenn sich seine Gewichte, seine Verschaltung und seine Erregbarkeit nicht ändern? Nach der Identitätsthese wäre entscheidend, dass es den Inhalt seiner eigenen Reaktion tatsächlich erneut aufgreift und diese Reaktion den weiteren Verlauf kausal mitbestimmt. Das wäre auch im nichtplastischen Modus möglich. Beim Lernen hinterlässt die Verarbeitung eine Spur in der Verschaltung, den Gewichten oder der Erregbarkeit der Neuronen. Eine neue Lernspur wäre für das Erleben dieser Angst weder erforderlich noch hinreichend.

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

**Was nur für die Rechnung benötigt wird.** $`Z_t`$ ist die Gesamterregung, $`P_{t+1}`$ die daraus berechnete Aktivierungswahrscheinlichkeit je Neuron. Auch Lernimpulse, vorläufige Gewichte, der Anteil aktiver Neuronen und die Wahrscheinlichkeiten für strukturelle Änderungen werden aus dem jeweiligen Zustand berechnet. Lernraten und Kurvenparameter bestimmen die Regeln. Kanaladressen, Gültigkeitsmerkmale, Puffer und Datenrahmen verwaltet der Adapter. Der nächste neuronale Schritt benötigt weder eine Kopie der externen Ausgabe noch einen separat gespeicherten Rückkopplungsvektor. Für die Hebb-Rechnung der Referenzvariante B genügen die wirksame Startaktivität und die frisch gezogene Reaktion dieses Takts. Die optionale Variante C berücksichtigt gemäß Abschnitt 4.4 zusätzlich, welche der zu Taktbeginn aktiven Neuronenpaare bereits in der vorangegangenen internen Reaktion gemeinsam aktiv waren.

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

Die in den Kapiteln 4 und 5 beschriebenen Abhängigkeiten gelten, wenn die jeweiligen Höchstwerte für die globale Hemmung, die Kantenlöschung sowie die Entstehung und das Absterben von Neuronen positiv sind. Wo der Wert null zulässig ist, lassen sich einzelne Mechanismen gezielt ausschalten, etwa für Kontrollversuche.

<a name="hebb-regel"></a>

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

[Abschnitt 9.2](Experimenteller-Rahmen-v0.1.md#versuche) vergleicht drei Varianten der Hebb-Regel. Variante A zählt gemeinsam aktive Paare nur zu Taktbeginn, die Referenzvariante B zusätzlich in der internen Reaktion. Die optionale Variante C erfasst die Reaktion wie B, zählt aber zu Beginn des jeweils nächsten Takts nur neu hinzugekommene Paare.

**Vergleichsvariante A.** Für eine zu Taktbeginn bestehende Kante gilt in Variante A der Hebb-Impuls

```math
\Delta^+_{ij}(t)=\eta_{\mathrm{gl}}x_i(t)x_j(t)+\eta_{\mathrm{seq}}x_i^{\mathrm{int}}(t+1)x_j(t),\qquad i\ne j.
```

Ohne die experimentelle Erweiterung aus Abschnitt 4.5 kommt ein fehlender Kontakt in Variante A nur dann für die Neubildung infrage, wenn beide Neuronen zu Taktbeginn aktiv sind. Die gerichtete Verstärkung bestehender Kontakte bleibt unverändert. Die Kandidatenmenge lässt sich unabhängig von der Wahl der Hebb-Variante erweitern.

**Für die Referenzvariante B ist festgelegt**, dass die gleichzeitige Hebb-Regel auch die unveränderte interne Reaktion erfasst, bevor neue Eingabebits geschrieben werden. Dies gilt für die Verstärkung bestehender Kanten und für die Auswahl zulässiger Neubildungen. Die **synchrone Referenzimplementierung (Variante B)** wertet beide Momentaufnahmen vollständig aus. Sie summiert für eine zu Taktbeginn bestehende Kante die folgenden Lernimpulse.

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

Ist in diesem Takt eine Hemmungsprüfung fällig, beträgt die erwartete globale Absenkung bei gegebenem Startzustand vor Begrenzung und Löschung $`p_H(t)H_t=p_{\max}^{H}h_{\max}(1-a_t)^{k_H+\ell_H}`$. Der gleichzeitige Beitrag aus dem Startmuster steht dann mit $`\eta_{\mathrm{gl}}x_i(t)x_j(t)`$ fest. Für $`i\ne j`$ haben in der synchronen Referenzimplementierung die neu gezogenen Reaktionsbits dank bedingter Unabhängigkeit die gemeinsame Aktivierungswahrscheinlichkeit $`p_i(t+1)p_j(t+1)`$. Der mittlere gleichzeitige Hebb-Beitrag **aus der Reaktion** beträgt damit $`\eta_{\mathrm{gl}}p_i(t+1)p_j(t+1)`$, der mittlere gerichtete Beitrag $`\eta_{\mathrm{seq}}x_j(t)p_i(t+1)`$. Häufig erneut aktivierte Kontakte können die Absenkung eher ausgleichen. Ein anschließend geschriebener Eingang ändert erst die Lerngelegenheiten des Folgetakts.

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

**Bei verändertem Bestand** wird für den Vergleich der rechte Produktterm anhand persistenter Neuronen-IDs oder einer gleichwertigen Identitätszuordnung auf den neuen Bestand abgebildet. Für zwei Überlebende verwendet er deren vor dem Umbau gezogene Bits. Zeilen und Spalten verstorbener Neuronen entfallen. Bei Beteiligung eines neu entstandenen Neurons ist der Vergleichseintrag null, weil es im vorangegangenen Übergang noch keine gemeinsame Aktivierung dieses Paares gab. Damit zählt auch ein neu entstandenes Paar mit einem neu entstandenen aktiven Neuron genau einmal, selbst ohne externen Schreibzugriff. Umnummerierte Matrixpositionen müssen ihren Neuronenidentitäten folgen.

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

**Prüfbare Hypothese.** Bei zuverlässig aufeinanderfolgenden, wenig überlappenden Mustern könnte das Netz mit der Zusatzregel schneller lernen, das jeweils nächste Muster vorherzusagen. Zufällige Folgen könnten zugleich mehr Fehlassoziationen erzeugen und freie Kontakte belegen. Zeitliche Folge allein belegt keine Ursache. Der [Vergleichsversuch](Experimenteller-Rahmen-v0.1.md#zeitfolgetest) trennt die korrekte Bildung einer Kante von ihrem möglichen funktionalen Nutzen.

<a name="regulation"></a>

## 5. Wachstum, Abbau und Regulation

<a name="populationsentwicklung"></a>

### 5.1 Wie aus der Verbindungsmaske eine variable Neuronenzahl wird

**Festgelegt.** Die Anfangszahl der Neuronen ist vorgegeben, die anfängliche Verschaltung schwach und spärlich. Hohe Netzdichte begünstigt Wachstum. Geringe Restvernetzung eines einzelnen Neurons begünstigt dessen Absterben.

**Wachstum.** Für die Populationsprüfung im Übergang $`t\to t+1`$ sei $`C_t`$ die Zahl der Kanten *nach* der Kontaktbildung und einer gegebenenfalls fälligen Kantenlöschung und *vor* dem Populationsumbau. Zu diesem Zeitpunkt leben noch $`N_t`$ Neuronen. Sind sämtliche gerichteten Kontakte zwischen verschiedenen Neuronen zulässig und gilt $`N_t>1`$, ergeben sich die Dichte und die vorgeschlagene Wahrscheinlichkeit für die Entstehung eines Neurons pro Prüfung aus

```math
D_t=\frac{C_t}{N_t(N_t-1)},\qquad
p^{\mathrm{neu}}=p_{\max}^{G}\frac{e^{k_GD_t}-1}{e^{k_G}-1},\qquad k_G>0.
```

$`p_{\max}^{G}\in[0,1]`$ ist die maximale Wahrscheinlichkeit, dass bei einer Prüfung ein neues Neuron entsteht. $`k_G`$ bestimmt, wie steil die Kurve bei hoher Dichte ansteigt. Die normierte Exponentialkurve wächst von null bei leerer Maske bis $`p_{\max}^{G}`$ bei voller Maske. $`D_t`$ misst, welcher Anteil möglicher Kantenplätze belegt ist. Selbst bei $`D_t=1`$ können die vorhandenen Gewichte weiter lernen. Ein zunächst spärlich angeschlossenes neues Neuron eröffnet weitere Kantenplätze, wodurch die Dichte sinken kann. Als Varianten können die Dichte in einem Teilnetz oder eine länger anhaltende lokale Überlastung das Wachstum dort auslösen, wo neue Verbindungen benötigt werden.

**Variante bei begrenzter Verschaltung.** Beschränken lokale Erreichbarkeit oder Kontaktobergrenzen die Verschaltung, kann $`D_t=C_t/C_t^{\max}`$ in derselben Wachstumskurve stehen. $`C_t^{\max}`$ bezeichnet die maximale Anzahl *gleichzeitig zulässiger* gerichteter Kanten für den aktuellen Bestand unter allen geltenden Einschränkungen. Bei 100 Neuronen mit höchstens zwei Ausgängen je Neuron und sonst freier Wahl sind 200 Kanten möglich. Bei 180 vorhandenen Kanten sind 90 % dieser Kapazität belegt, gegenüber nur rund 1,82 % der 9.900 theoretischen Kontakte. Der Unterschied betrifft den Bezug der Dichte. Die Wachstumswahrscheinlichkeit steigt in beiden Fällen mit der Ausschöpfung des verfügbaren Raums.

**Randfälle.** Bei $`N_t=1`$ ist die Kapazität ohne Selbstkanten null. Sie kann auch bei größerem Bestand durch Kontaktbeschränkungen null sein. In beiden Fällen ist der Quotient undefiniert. Eine mögliche Referenzbehandlung überspringt die dichteabhängige Prüfung zur Entstehung eines neuen Neurons. Bei einem lebenden Einzelneuron bleiben Bias und Aktivierungsziehung anwendbar. Bei $`N_t=0`$ entfallen Rekombination, Aktivitätsmittelung über die Population und sämtliche neuronalen Prüfungen. Ohne festgelegte Wiederbesiedlung bleibt der Bestand leer. Eine Mindestpopulation oder eine gesonderte Initialisierung für einen Neustart sind offene Betriebsentscheidungen.

**Absterben.** Die folgenden Summen verwenden Maske und Gewichte zum selben Prüfzeitpunkt wie die Dichte. Die gradabhängige Regel berücksichtigt die Eingangskanten $`C_i^{\mathrm{in}}=\sum_jm_{ij}`$ und die Ausgangskanten $`C_i^{\mathrm{out}}=\sum_jm_{ji}`$. Die Referenzform lautet

```math
C_i=C_i^{\mathrm{in}}+C_i^{\mathrm{out}},\qquad
p_i^{\mathrm{Tod}}=p_{\max}^{L}e^{-k_L C_i},\qquad k_L>0.
```

$`p_{\max}^{L}\in[0,1]`$ ist die Todeswahrscheinlichkeit eines isolierten Neurons pro Prüfung. $`k_L`$ bestimmt, wie schnell das Risiko mit zunehmender Vernetzung abfällt. Geht eine Kante verloren, sinkt der Eingangsgrad des Empfängers und der Ausgangsgrad des Senders. Die Regel für den Gesamtgrad erhöht dadurch das Absterberisiko beider Neuronen. **Variante mit Eingangsgrad.** Setzt man $`C_i=C_i^{\mathrm{in}}`$, erhöht derselbe Verlust unmittelbar nur das Risiko des Empfängers. Seine verbleibenden Eingänge stehen in der zugehörigen Zeile von $`M`$.

**Vorgeschlagene gewichtsabhängige Variante.** Zwei starke Kanten können funktional mehr tragen als acht sehr schwache. Eine mögliche Regel ersetzt den Grad durch die gewichtete Vernetzung $`S_i=\sum_j m_{ij}|w_{ij}|+\sum_j m_{ji}|w_{ji}|`$. Damit ergibt sich $`p_i^{\mathrm{Tod}}=p_{\max}^{L}e^{-k_L S_i}`$. Bei zwei Kanten vom Betrag $`0{,}95`$ ergibt sich $`1{,}9`$, bei acht vom Betrag $`0{,}05`$ nur $`0{,}4`$. Negative Gewichte zählen hier mit ihrem Betrag zur Stärke des **Neurons**. Für die Löschung der **Kante** gilt weiterhin das vorzeichenabhängige Risiko aus Abschnitt 4.3. Eine vorhandene Kante mit Gewicht $`-0{,}95`$ trägt an beiden Endpunkten jeweils $`0{,}95`$ zu dieser Summe bei, obwohl ihr eigenes Löschrisiko vergleichsweise hoch ist. Nach ihrer Löschung entfällt der Beitrag. Das erhöht in dieser Variante das Todesrisiko beider Endpunkte. **Offen** bleibt, ob Eingangsgrad, Gesamtgrad oder gewichtete Vernetzung die Neuronentode im Experiment bestimmt.

Ein neues Neuron erhält eigene Zustands-, Bias- und Mittelwerte sowie eine Zeile und eine Spalte in beiden Matrizen. Ein abgestorbenes Neuron verliert alle zugehörigen Einträge und Kontakte. Die Bilanz ist $`N_{t+1}=N_t+G_t-L_t`$, wobei $`G_t`$ die neu entstandenen Neuronen zählt und $`L_t`$ die abgestorbenen. Eine Mindestgröße, die Initialisierung neu entstandener Neuronen, eine Reifungsfrist, Aktivitätsschutz und die Pflege der technischen Lese- und Schreibzuordnungen sind **offen**.

**Entstehung und Verlust von Neuronen.** Bei einer einzigen netzweiten Prüfung kann höchstens ein neues Neuron entstehen. Für den gegebenen Zustand vor dem Populationsumbau gilt dann $`\mathbb E[G_t]=p^{\mathrm{neu}}`$. Das Absterben wird für jedes berücksichtigte Neuron einzeln geprüft. Die erwartete Zahl der Verluste beträgt daher $`\mathbb E[L_t]=\sum_i p_i^{\mathrm{Tod}}`$. Im Mittel können also mehr Neuronen absterben als neu entstehen. **Offen** bleibt, ob bei jeder Populationsprüfung ein einziger oder mehrere Versuche zur Entstehung neuer Neuronen vorgesehen sind.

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
5. **Kontakte und Population aktualisieren.** Wenn eine Löschprüfung ansteht, zu Taktbeginn vorhandene Kanten anhand der neuen Gewichte prüfen. In jedem Takt unter den zu Beginn fehlenden Kontakten jeden zulässigen Kandidaten höchstens einmal bilden. Neue Kontakte erhalten nur ihr Anfangsgewicht und unterliegen frühestens in einem späteren Takt der Kantenlöschung. Bei fälliger Populationsprüfung anschließend Dichte und Vernetzung auf demselben Bestand bestimmen. Die Entstehung neuer Neuronen und den Verlust bestehender Neuronen gemeinsam berücksichtigen. Mit einem Neuron entfallen auch seine gerade gebildeten Kontakte. Matrizen, Vektoren und Kanaladressen nach lebenden Identitäten ausrichten.
6. **Bei fälliger Ausgabe auslesen.** Von überlebenden, zugeordneten Neuronen liest der Adapter das gerade integrierte Reaktionsbit. Stirbt ein adressiertes Neuron in Schritt 5, gilt die technische Ausfallregel. Der Anfangswert eines neu entstandenen Neurons ist keine im vorangegangenen Übergang gezogene Reaktion.
7. **Neue Eingabe einbringen.** Gültige Nutzbits an die adressierten lebenden Neuronen schreiben. Die übrigen Überlebenden behalten ihr Reaktionsbit, die übrigen neu entstandenen Neuronen ihren Anfangswert. So entsteht $`X_{t+1}`$ für den nächsten Übergang. Der Schreibzugriff löst keine Gewichtsaktualisierung aus.
8. **Erneut verarbeiten.** Mit $`Z_{t+1}=W_{t+1}X_{t+1}+B_{t+1}`$ beginnt der folgende Übergang. Alle wirksamen Bits zählen zur Rekombination, zur netzweiten Aktivität und als mögliche Sender für das gerichtete Lernen. Alle zu Beginn gemeinsam aktiven Paare stehen für den nächsten gleichzeitigen Lernbeitrag zur Verfügung.

Die Referenz erfasst die Lerngelegenheiten jeder neu gezogenen Reaktion vor dem nächsten externen Schreiben. Die konkreten Lernraten, die Intervalle der Lösch-, Populations- und Hemmungsprüfungen, die Ausleseraten und eine mögliche asynchrone Umsetzung bleiben offen. Auch bei anderer zeitlicher Organisation muss die intern gezogene Reaktion vor dem nächsten externen Schreiben vollständig in die Integration eingehen.

<a name="betriebsmodi"></a>

### 5.4 Fünf Betriebsmodi desselben Netzwerks

**Festgelegt.** Alle fünf Modi verwenden denselben neuronalen Kern und dieselben sechs Zustandsgrößen. Der Modus ist eine technische Einstellung für das gesamte Netz. Er lässt sich an jeder Taktgrenze vor der nächsten Rekombination wechseln und bleibt während des Takts fest. Er bestimmt ausschließlich, welche plastischen Veränderungen zulässig sind. Im vollständig plastischen Modus gilt der Ablauf aus Abschnitt 5.3 unverändert.

**Verarbeitung in allen fünf Modi.** Alle vorgesehenen Lese- und Schreibzugriffe des Adapters bleiben in jedem Modus möglich. Auch ohne neue Eingangsdaten kann das Netz eigene Reaktionen erzeugen und erhaltene Reaktionsaktivität erneut verarbeiten. Über funktionsfähige Ausgabekanäle kann es Bewegungen auslösen, Sprache ausgeben oder andere Signale senden. Ein Häkchen (✓) kennzeichnet eine freigegebene Funktion, ein Strich (–) eine ausgesetzte. Eine freigegebene Funktion muss nicht in jedem Takt zu einem Ereignis führen.

| Funktion | Vollständig plastisch | Fester Neuronenbestand | Nur Wachstum | Nur Abbau | Nichtplastisch |
|---|---|---|---|---|---|
| Rekombination | ✓ | ✓ | ✓ | ✓ | ✓ |
| Stochastische Reaktionserzeugung | ✓ | ✓ | ✓ | ✓ | ✓ |
| Interne Rückkopplung | ✓ | ✓ | ✓ | ✓ | ✓ |
| Adaptereingabe | ✓ | ✓ | ✓ | ✓ | ✓ |
| Adapterausgabe | ✓ | ✓ | ✓ | ✓ | ✓ |
| Handlungsauslösung | ✓ | ✓ | ✓ | ✓ | ✓ |
| Hebbsches Lernen | ✓ | ✓ | ✓ | ✓ | – |
| Globale Gewichtsabsenkung | ✓ | ✓ | ✓ | ✓ | – |
| Aktivitätsmittel und Bias anpassen | ✓ | ✓ | ✓ | ✓ | – |
| Verbindungen bilden und abbauen | ✓ | ✓ | ✓ | ✓ | – |
| Neurogenese | ✓ | – | ✓ | – | – |
| Absterben von Neuronen | ✓ | – | – | ✓ | – |

**Vier plastische Modi.** Bei aktiver Plastizität lassen sich Neurogenese und Absterben unabhängig voneinander ein- und ausschalten. „Nur Wachstum“ und „Nur Abbau“ beziehen sich allein auf den Neuronenbestand. In allen vier Modi können Verbindungen entstehen, sich verstärken, schwächer werden oder verschwinden. Auch bei festem Bestand kann sich ein isoliertes Neuron durch erneute gemeinsame Aktivität mit anderen Neuronen verbinden, sofern der Kontakt zulässig ist.

In Schritt 5 entfällt jeweils die ausgeschaltete Prüfung. Ohne Neurogenese gilt $`G_t=0`$, ohne Absterben $`L_t=0`$. Wo die Wahrscheinlichkeiten definiert sind, entspricht das für diesen Takt $`p_{\max}^{G}=0`$ bzw. $`p_{\max}^{L}=0`$. Die eingestellten Parameter bleiben für das Wiedereinschalten erhalten. Bei ausgeschalteter Plastizität ruhen beide Prozesse unabhängig von ihrer Einstellung.

**Nichtplastischer Modus.** Von den sechs neuronalen Zustandsgrößen kann sich nur die Aktivität $`X`$ ändern. Für jeden nichtplastischen Takt gilt

```math
\begin{aligned}
W_{t+1}&=W_t, & M_{t+1}&=M_t,\\
B_{t+1}&=B_t, & \bar X_{t+1}&=\bar X_t,\\
N_{t+1}&=N_t.
\end{aligned}
```

Rekombination und stochastische Aktivierung laufen wie in den Schritten 1 und 2 weiter. Vorhandene erregende und hemmende Kanten wirken mit ihren bisherigen Gewichten. Die plastischen Änderungen der Schritte 3 bis 5 entfallen. Die Gewichte werden weder durch Hebb-Beiträge erhöht noch durch globale Hemmung abgesenkt. Aktivitätsmittel und Bias bleiben konstant. Kontaktbildung, Kantenlöschung, Neurogenese und das Absterben von Neuronen sind ausgesetzt.

**Integration und Rückkopplung.** In allen fünf Modi liegt die vollständige interne Reaktion $`X_{t+1}^{\mathrm{int}}`$ vor, bevor der Adapter die Neuronen ausliest oder beschreibt. Die Integration umfasst alle im jeweiligen Modus fälligen Änderungen. Im nichtplastischen Modus ist sie daher mit der vollständigen Ziehung der Reaktionsbits abgeschlossen. Dabei entsteht keine neue Lernspur. Für den Adapter gilt in allen Modi die Reihenfolge der Schritte 6 bis 8. Er liest fällige Ausgaben an den zugeordneten, überlebenden Neuronen aus, bevor er gültige Eingabebits schreibt. Überlebende Neuronen ohne Schreibzugriff behalten ihr Reaktionsbit. Ohne Schreibzugriff gilt im nichtplastischen Modus $`X_{t+1}=X_{t+1}^{\mathrm{int}}`$. Das Netz kann die erhaltene Aktivität erneut verarbeiten und weiterhin handeln.

Eine gültige neutrale Ausgabe löst keinen neuen Befehl aus (Abschnitt 7.3). Fällt ein adressiertes Neuron aus, gilt die Ausfallregel des Adapters (Abschnitt 7.5). Ist der Bestand leer, kann das Netz keine neuronale Reaktion erzeugen (Abschnitt 5.1).

**Moduswechsel.** Beim Umschalten bleiben alle sechs Größen erhalten. Ausgesetzte Lernschritte und Strukturprüfungen werden nicht nachgeholt. Eine noch aktive Vorstellung kann nach dem Wechsel in einen der vier plastischen Modi bereits im ersten plastischen Takt zum Lernen beitragen. In der Referenzvariante B zählen alle am Start gemeinsam aktiven Paare. Für die optionale Variante C gilt weiterhin der [Vergleich aus Abschnitt 4.4](#koaktivitaetsfilter) mit der unmittelbar vorangegangenen internen Reaktion. Der Wechsel ist kein initialer Start. Ein unverändert übernommenes Paar erhält in C daher keinen eigenen Startbeitrag. Eine erneute gemeinsame Aktivierung in der frisch gezogenen Reaktion zählt in beiden Varianten.

<a name="rueckkopplung"></a>

## 6. Selektive Rückkopplung und autonomer Betrieb

<a name="erneute-verarbeitung"></a>

### 6.1 Erneute Verarbeitung eines Inhalts

Starke positive Kanten auf einem Rückweg erhöhen bei passenden aktiven Sendern die Wahrscheinlichkeit, dass eine Reaktion erneut aufgegriffen wird. Wiederholte Umläufe können diesen Weg stärken, solange der Hebb-Impuls überwiegt. Negative Beiträge, die individuelle Erregbarkeit und gleichzeitig aktive Muster können den Umlauf unterbrechen. Relevanz ist in diesem Sinn eine Wirkung der entwickelten Struktur in der aktuellen Situation. Häufig wieder aufgegriffene Zusammenhänge können dadurch häufiger verstärkt werden. Bei anderen kann die globale Hemmung überwiegen und mit sinkendem Gewicht der strukturelle Abbau wahrscheinlicher werden. Welche Teile erneut wirksam werden, ergibt sich aus der neuronalen Dynamik selbst. Eine explizite Relevanzbewertung ist dafür entbehrlich.

**Bei laufender Einspeisung.** Auch ein fortlaufender Datenstrom lässt jede gezogene Reaktion zuerst in die Integration eingehen. An der anschließenden Schreibgrenze können eintreffende Bits Teile der Startaktivität für die nächste Rechnung ersetzen. Ein innerer Gedankengang kann über die übrigen Positionen fortbestehen oder nach Ende der Einspeisung aus erhaltenen Beziehungen rekonstruiert werden. Ebenso kann der neue Reiz stärker wirksame Pfade anregen. Integration erhält die Lerngelegenheit, garantiert aber keine spätere Wiederkehr eines Inhalts.

Die Wahrscheinlichkeit eines einzelnen internen Reaktionsbits ist mathematisch definiert. Für einen Inhalt muss zunächst beobachtbar festgelegt werden, wann *derselbe Gegenstand* wieder aufgegriffen wurde. Der bloße Einfluss neuronaler Aktivität auf die nächste Verarbeitung genügt dafür nicht.

**Kriterium für die Auswertung.** Vor dem Versuch werden Inhalt, Zeitfenster und ein beobachtbares Merkmal festgelegt. Beispielsweise könnte sich an einer späteren internen Reaktion ablesen lassen, welcher von zwei vertrauten Wortklängen zuvor intern entstanden ist. An unabhängigen Beispielen muss das Merkmal die Inhalte auch bei verändertem Muster unterscheiden. Eine unveränderte Übernahme als Startbit, eine zufällige Neuziehung desselben Musters oder eine allgemeine Erhöhung der Aktivität reichen als Nachweis nicht aus.

**Kausaler Vergleich.** Von demselben integrierten Zustand aus zwei Läufe mit gleichen äußeren Daten und gekoppelten Zufallszahlen fortsetzen. Den fraglichen Inhalt nicht erneut einspeisen. Nur in einem Lauf kurz den vermuteten Rückweg unterbrechen. Eine gleich starke Störung abseits dieses Wegs kontrolliert allgemeine Aktivitätsverluste. Zeitlich gemischte Zuordnungen und eine unabhängig wiederholte äußere Darbietung dienen als weitere Kontrollen. Fällt das passende Merkmal in einer später gezogenen Reaktion bei der gezielten Unterbrechung spezifisch häufiger aus, spricht dies für eine kausale Wiederverarbeitung. Unmittelbare Fortsetzung über erhaltene Aktivität und späterer Abruf über eine Lernspur werden getrennt geprüft. Eine Gewichtsänderung allein zeigt noch keinen Abruf.

Das Verfahren liefert statistische Evidenz über viele Läufe. Es entscheidet weder über das Erleben eines Einzelfalls noch über die philosophische Identitätsthese. Die Auswertung fügt dem neuronalen Kern keine Schwelle und keinen Mechanismus zur Auswahl bewusster Inhalte hinzu.

**Messbeispiel.** Für ein wiedererkennbares Teilmuster ein Zeitfenster festlegen und Wiederkehr, Dauer und Veränderung über mehrere Durchläufe erfassen. Zeitlich gemischte Muster, kontrollierte äußere Wiederholungen und ein kurz unterbrochener Rückweg helfen, Zufall, erneute Einspeisung und intern verursachte Wiederkehr zu unterscheiden. Unter der vereinfachenden Annahme einer konstanten bedingten Fortsetzungswahrscheinlichkeit $`0\le q<1`$ gilt für die Zahl weiterer Umläufe $`K`$ die Beziehung $`P(K\ge k)=q^k`$ und $`\mathbb E[K]=q/(1-q)`$. Als theoretischer Vergleich dient der Erwartungswert für eine unbegrenzte Beobachtungsdauer. In einem festen Zeitfenster können spätere Umläufe ungezählt bleiben. Im lernenden Netz verändert sich die Wahrscheinlichkeit mit dem Verlauf.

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

**Zahlenbeispiel.** Zwei isolierte Neuronen starten mit $`00`$, Bias null und damit je $`p_i=1/2`$. Es entstehen keine neuen Neuronen und es gibt keine Neuzuordnungen. Nur bei der Reaktion $`11`$ entstehen in Variante B beide zulässigen Kontakte sicher. Anschließend erfolgt die Gesamtgradprüfung mit $`p_{\max}^{L}=1/2`$ und $`k_L=\ln 2`$. Die Todesziehungen seien bei gegebener Maske unabhängig, die Ausgabe beider Überlebenden sei sicher. Bei $`11`$ hat jedes Neuron Grad zwei und Todesrisiko $`1/8`$. Beide überleben mit Wahrscheinlichkeit $`49/64`$. Bei jedem anderen Muster haben beide Grad null und überleben gemeinsam mit Wahrscheinlichkeit $`1/4=16/64`$. Damit ergeben sich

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

**Ergänzende Dokumente**

[Potenziell emergente Eigenschaften](Potenziell-emergente-Eigenschaften-v0.1.md) · [Experimenteller Rahmen](Experimenteller-Rahmen-v0.1.md)

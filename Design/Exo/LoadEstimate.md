# X01: Lastabschaetzung der Konzeptgeometrie

**Erzeugt von `tools/suit_loads.py`; nicht von Hand aendern.** Eingaben:
[Parameters.scad](Parameters.scad) und [LoadCase.json](LoadCase.json).

Status: `ROUGH_ESTIMATE_NOT_A_STRENGTH_APPROVAL`. Balken- und Schraubenformeln am
Nennquerschnitt mit angenommenen Werkstoffwerten. Kerbwirkung und Ermuedung sind
nur an den gebohrten Querschnitten mit pauschalen Faktoren erfasst, Querlast nur als
ein Grenzfall. Nicht enthalten: Schweiss- und Klebestellen, Knicken und Beulen,
Verdrehung um die Beinachse, Sturz, Fertigungsfehler und jede Messung. Eine
Auslastung unter 1 heisst nur, dass diese eine Rechnung den Querschnitt nicht
ausschliesst.

E-Zeilen: Hueftstufe. K-Zeilen: Kniestufe mit demselben Moment am Knieantrieb.

Lastfall: 22 Nm Spitzenmoment an einem Antrieb, Sicherheitsfaktor 3 gegen
die Streckgrenze, Stossfaktor 2 am Anschlag. Auslastung = Spannung mal
Sicherheitsfaktor durch Streckgrenze (bei Scherung 0,58 davon).

## Querschnitte

| ID | Teil | Nachweis | Spannung MPa | EN AW-6061-T6 | S235 | PETG gedruckt (Annahme, quer zur Schicht) |
| --- | --- | --- | --- | --- | --- | --- |
| E01 | Abtriebsarm | Biegung am Nabenrand | 18.3 | 0.23 | 0.23 | **2.75** |
| E02 | Abtriebsarm | Biegung im Lochquerschnitt | 18.5 | 0.23 | 0.24 | **2.77** |
| E03 | Strebe | Biegung im Lochquerschnitt | 18.5 | 0.23 | 0.24 | **2.77** |
| E04 | Anschlagblock | Scherung am Fuss, mit Stossfaktor | 20.7 | 0.45 | 0.46 | **5.35** |
| E08 | Strebe | Lochleibung an den Strebenschrauben | 17.2 | 0.21 | 0.22 | **2.58** |
| E09 | Motorplatte | Biegung im Hals unter dem Gelenkblock | 29.3 | 0.37 | 0.37 | **4.4** |
| E10 | Gabel am Seitenarm | Lochleibung am Gelenkbolzen | 9.0 | 0.11 | 0.11 | **1.35** |
| E12 | Seitenarm | Biegung hochkant | 7.3 | 0.09 | 0.09 | **1.09** |
| E13 | Rueckenrohr | Torsion, duennwandig | 7.0 | 0.15 | 0.15 | **1.81** |
| E15 | Strebe | Biegung flach durch Querkraft an der Manschette | 51.6 | 0.65 | 0.66 | **7.74** |
| E16 | Abtriebsarm | Biegung flach durch Querkraft an der Manschette | 51.6 | 0.65 | 0.66 | **7.74** |
| K01 | Knieplatte | Biegung im Hals zur Oberschenkelstrebe | 8.6 | 0.11 | 0.11 | **1.29** |
| K02 | Knieplatte | Lochleibung an den Halsschrauben | 8.1 | 0.1 | 0.1 | **1.21** |
| K03 | Unterschenkelstrebe | Biegung im Langlochquerschnitt | 18.5 | 0.23 | 0.24 | **2.77** |
| K04 | Unterschenkelstrebe | Lochleibung der gleitenden Manschettenschrauben | 17.2 | 0.21 | 0.22 | **2.58** |
| K05 | Knieanschlag | Scherung am Fuss, mit Stossfaktor | 20.7 | 0.45 | 0.46 | **5.35** |

## Schrauben (Festigkeitsklasse 8.8)

| ID | Schraube | Nachweis | Spannung MPa | Auslastung |
| --- | --- | --- | --- | --- |
| E05 | Flanschschrauben M4 | Scherung je Schraube | 29.8 | 0.24 |
| E06 | Gehaeuseschrauben M3 | Scherung je Schraube | 12.9 | 0.1 |
| E07 | Strebenschrauben M6 | Scherung je Schraube, Kraeftepaar im Lochraster | 43.8 | 0.35 |
| E11 | Gelenkbolzen M8 | Scherung je Gabelohr | 15.8 | 0.13 |
| E14 | Schrauben Rohreinsatz M6 | Scherung je Schraube | 60.5 | 0.49 |
| K06 | Halsschrauben M6 | Scherung je Schraube | 43.8 | 0.35 |

Fett: Auslastung ueber 1, der Querschnitt reicht in dieser Rechnung nicht.
E15 und E16 gelten fuer 50 N Querkraft an der Manschette bei blockiertem Abspreizgelenk;
im Normalfall weicht das freie Gelenk dieser Kraft aus.

## Ermuedung an den gebohrten Querschnitten

Spannungsamplitude bei 9 Nm Arbeitsmoment mal Kerbfaktor 3, Sicherheitsfaktor 2 gegen
eine angenommene Dauerfestigkeit. Aluminium hat keine echte Dauerfestigkeit; der Wert
ist ein Handbuchwert fuer sehr hohe Lastspielzahlen.

| ID | Teil | Amplitude MPa | EN AW-6061-T6 | S235 | PETG gedruckt (Annahme, quer zur Schicht) |
| --- | --- | --- | --- | --- | --- |
| F02 | Abtriebsarm | 22.7 | 0.48 | 0.28 | **9.08** |
| F03 | Strebe | 22.7 | 0.48 | 0.28 | **9.08** |

## Verformung und Kraefte

| ID | Groesse | Werkstoff | Wert |
| --- | --- | --- | --- |
| I01 | Verdrehung des Rueckenrohrs bei Spitzenmoment, Grad | EN AW-6061-T6 | 0.42 |
| I02 | Zum Vergleich: Flachstab gleicher Hoehe statt Rohr, Grad | EN AW-6061-T6 | 7.37 |
| I03 | Durchbiegung der Strebe an der Manschette in Bewegungsrichtung, mm | EN AW-6061-T6 | 0.64 |
| I04 | Seitliche Auslenkung der Strebe an der Manschette je 10 N Querkraft, mm | EN AW-6061-T6 | 1.4 |
| I01 | Verdrehung des Rueckenrohrs bei Spitzenmoment, Grad | S235 | 0.13 |
| I02 | Zum Vergleich: Flachstab gleicher Hoehe statt Rohr, Grad | S235 | 2.37 |
| I03 | Durchbiegung der Strebe an der Manschette in Bewegungsrichtung, mm | S235 | 0.21 |
| I04 | Seitliche Auslenkung der Strebe an der Manschette je 10 N Querkraft, mm | S235 | 0.4 |
| I01 | Verdrehung des Rueckenrohrs bei Spitzenmoment, Grad | PETG gedruckt (Annahme, quer zur Schicht) | 14.55 |
| I02 | Zum Vergleich: Flachstab gleicher Hoehe statt Rohr, Grad | PETG gedruckt (Annahme, quer zur Schicht) | 255.46 |
| I03 | Durchbiegung der Strebe an der Manschette in Bewegungsrichtung, mm | PETG gedruckt (Annahme, quer zur Schicht) | 22.18 |
| I04 | Seitliche Auslenkung der Strebe an der Manschette je 10 N Querkraft, mm | PETG gedruckt (Annahme, quer zur Schicht) | 46.8 |
| I05 | Kraft der Manschette am Oberschenkel bei Spitzenmoment, N | - | 66.7 |
| I06 | Mittlerer Druck unter der Manschette bei Spitzenmoment, kPa | - | 7.4 |
| I07 | Kraft am Anschlag ohne Stossfaktor, N | - | 786 |

## Einhaengelaschen der Ruestungsmodule

Zug im Restquerschnitt neben dem Gurtschlitz (2 x 6 mm breit, 6 mm dick) mit
angenommener Modulmasse, dynamischem Faktor und angenommener Festigkeit des
Drucks quer zur Schicht. Kriechen, Schlag und Schichtlage sind nicht erfasst.

| Modul | Masse kg | Spannung MPa | Auslastung |
| --- | --- | --- | --- |
| Beinmodul | 3.0 | 1.23 | 0.25 |
| Armmodul | 1.1 | 0.45 | 0.09 |

## Torso: Traegerplatte und T-Schienen

Getragene Masse nach [LoadCase.json](LoadCase.json) mit dynamischem Faktor: 397.2 N, verteilt auf
vier Schienen und zwei Gurtschlitze. Festigkeit des Drucks und der Platte sind Annahmen;
das Abziehen des Fluegels nach hinten, Kippen in der Schiene und Kriechen fehlen.

| ID | Teil | Nachweis | Spannung MPa | Auslastung |
| --- | --- | --- | --- | --- |
| T01 | T-Schiene | Scherung im Steg unter dem Schuh | 0.41 | 0.14 |
| T02 | T-Schiene | Flaechenpressung Schuh auf Schienenkopf | 0.62 | 0.12 |
| T03 | Schienenschrauben | Scherung je Schraube M3 | 9.87 | 0.08 |
| T04 | Traegerplatte | Flaechenpressung im Gurtschlitz | 1.99 | 0.2 |

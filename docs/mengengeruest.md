# Mengengerüst und Business Case

Stand 03.12.2026. Alle Werte sind **fiktiv** und dienen dazu, den Nutzen des Briefing-Bots für die Gletscherbank nachvollziehbar zu beziffern. Die Präsentation (Kapitel 1 und 3) und der AI Canvas (Felder 7 und 12) verwenden diese Zahlen.

## 1. Drei Probleme rund um ein Meeting

Fehlendes Wissen kostet nicht nur nach dem Meeting Zeit, sondern dreimal:

| | Problem | Annahme pro Meeting mit Wissenslücke | Personenstunden |
| --- | --- | --- | --- |
| 1 | **Vorbereitung:** Begriffe und Zusammenhänge suchen, trotzdem unvorbereitet | 2 Personen × 30 Min. | 1,0 Std. |
| 2 | **Im Meeting nicht entscheidungsfähig:** Grundlagen klären statt entscheiden | 6 Personen × 10 Min. | 1,0 Std. |
| 3 | **Nachrecherche:** eine Person recherchiert nach, das Wissen bleibt bei ihr | 1 Person × 1,5 Std. | 1,5 Std. |
| | **Total pro Meeting** | | **3,5 Std.** |

Zusätzlich wird heute etwa **jeder fünfte Entscheid** wegen fehlenden Wissens vertagt. Diese Verzögerung rechnen wir bewusst nicht in Stunden um.

## 2. Hochrechnung auf die Bank

| Grösse | Annahme | Wert |
| --- | --- | --- |
| Mitarbeitende im Scope | Zahlungsverkehr und Projekte | 400 |
| Meetings mit Wissenslücke | je Person 2 pro Woche, 6 Teilnehmende, 45 Wochen | 400 × 2 ÷ 6 × 45 = **6'000 pro Jahr** |
| Zeit pro Jahr (Potenzial) | 6'000 × 3,5 Std. | **21'000 Std.** |
| in Personentagen | 1 PT = 8 Std. | 2'625 PT |
| in Stellen | 1 Stelle ≈ 220 PT | rund 12 Stellen |
| Zeitwert | CHF 100 pro Std. | ≈ CHF 2,1 Mio. |

Das ist **keine Kostenersparnis**. Die Zeit wird frei für Projekte, Kunden und kürzere Durchlaufzeiten.

## 3. Ziel und KPIs

| KPI | Heute | Ziel |
| --- | --- | --- |
| Vorbereitung pro Person | 30 Min. | < 5 Min. |
| Entscheide, die wegen Wissenslücke vertagt werden | 1 von 5 | < 1 von 10 |
| Nachrecherche pro Meeting | 1–2 Std. | < 15 Min. |
| Erste Antwort | – | < 5 Sek. |
| Qualität | – | ≥ 80 % korrekt, ≥ 90 % mit Quelle |
| Nutzung | – | in 3 von 5 Meetings |

Rechnerisch würden damit pro Meeting rund 2,9 der 3,5 Stunden frei (Vorbereitung 2 × 5 Min., Klärung 6 × 2 Min., Nachrecherche 15 Min.).

## 4. Business Case

Vorsichtig gerechnet: Nur **25 % des Potenzials** werden wirksam, also 5'250 Std. ≈ CHF 525'000 pro Jahr. 2027 wirkt der Nutzen erst ab dem Rollout im zweiten Quartal (9 Monate).

| | 2027 | 2028 | 2029 | Total |
| --- | --- | --- | --- | --- |
| Investition (Pilot CHF 41'000, Betrieb CHF 52'500 p. a.) | 93'500 | 52'500 | 52'500 | 198'500 |
| Wert der freigesetzten Zeit | 393'750 | 525'000 | 525'000 | 1'443'750 |
| **Nettowert** | | | | **≈ CHF 1,25 Mio.** (≈ 12'500 Std. netto) |

Die freigesetzte Zeit über drei Jahre beträgt brutto ≈ 14'400 Std. (3'937,5 + 5'250 + 5'250); nach Abzug der Kosten bleiben netto ≈ 12'500 Std. (CHF 1'245'250 ÷ CHF 100).

**Herleitung der Kosten (fiktiv, Variante Briefing-Bot):**

| Pilot 2027, einmalig | CHF | Betrieb pro Jahr ab Rollout | CHF |
| --- | ---: | --- | ---: |
| Teams-App, Anmeldung (SSO) | 18'000 | Betrieb, Support (0,15 Stellen) | 22'500 |
| Projektleitung, Change | 10'000 | Sprachmodell, Hosting, Index | 15'000 |
| DSFA, Berechtigungs-Audit | 8'000 | Pflege Inhalte (0,1 Stellen) | 15'000 |
| Sprachmodell, Hosting, Index | 1'500 | | |
| Reserve 10 % | 3'750 | | |
| **Total** | **≈ 41'000** | **Total** | **52'500** |

2027 sind Pilot und ein volles Betriebsjahr gerechnet (41'000 + 52'500 = 93'500), obwohl der Nutzen erst ab Q2 zählt.

- **Amortisation:** rund 2 Monate nach Rollout-Start (CHF 93'500 ÷ CHF 43'750 pro Monat).
- **Break-even:** 2,5 % des Potenzials decken den Betrieb (CHF 52'500 ÷ CHF 2,1 Mio.).
- **Sensitivität:** Sind nur 10 % wirksam, bleibt ein Plus von CHF 157'500 pro Jahr (CHF 210'000 − CHF 52'500).

Kosten im Detail: [AI-Canvas.md](AI-Canvas.md), Feld 12.

*Frühere Fassung (bis 20.11.2026, Mittag): nur Nachrecherche, 400 MA × 1 Std. pro Woche = 18'000 Std. Ersetzt durch dieses Mengengerüst mit allen drei Problemen.*

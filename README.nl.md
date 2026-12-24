# De waarde van delegeren aan AI

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Kan dezelfde AI-dienst meer waard worden zonder te verbeteren?

Een team stelt klantvoorstellen op. Vergelijk drie AI-diensten met verschillende snelheden en grondigheid terwijl het team zijn prioriteiten verlegt en meer zelf leert doen.

[Open het lab](https://kimphuctran.github.io/ai-delegation-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Adaptive Behavioural Economics: Endogenous Valuation and the Demand for AI Delegation*  
Kim Phuc Tran · **In beoordeling**

[![Waarde van elke dienst na aftrek van de kosten](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/?lang=nl)

### Achtergrond van het onderzoek

Sinds **2019** verbindt het programma over AI en datawetenschap in de mode voorspellingen met zakelijke beslissingen. Hier onderzoeken we hoe ervaring met een assistent de criteria verandert om een volgende taak uit te besteden.

## Een eerste experiment

Vergelijk de scenario’s voor snelheid en grondigheid. Welke dienst behoudt zijn waarde? Hoeveel zelfstandige oefening doet in het eerste scenario het nettovoordeel van de snellere dienst verdwijnen?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Gewicht van snelheid | Hoogste nettowaarde | Voordelige aanbiedingen | Interpretatie |
|---|---:|---:|---:|---|
| Snelheid telt | 82.6% | +6.43 | 1 van 3 | De snellere dienst is het meest waard |
| Grondigheid telt | 17.4% | +6.43 | 1 van 3 | De grondigere dienst is het meest waard |
| Vaardigheden halen in | 82.6% | -7.57 | 0 van 3 | Zelfstandig werken is het meest waard |

In ronde 12 wint het beste aanbod 10.43 credits boven op de oorspronkelijke 20. Trek 3 af voor zelfstandig oefenen en 21 voor de kosten. Het verschil met zelf werken is +6.43 credits.

## Onderzoeksvraag en aannames

Adaptieve gedragseconomie onderzoekt hoe eerdere keuzes de beoordeling van latere hulp veranderen. Eenzelfde prioriteitswijziging kan de vraag naar de ene dienst verhogen en die naar de andere verlagen.

```text
wₜ₊₁ = wₜ + a(q − wₜ)   ·   Net value = wₜs + (1 − wₜ)h − gt/12 − fee
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Streefgewicht voor snelheid | 0–100 % | 85 % |
| Aanpassing per ronde | 0–60 % | 20 % |
| Zelfstandige vooruitgang in ronde 12 | 0–24 credits | 3 credits |
| Kosten per voorstel | 0–40 credits | 21 credits |

Het gewicht w van snelheid begint bij 50% en overbrugt elke ronde een fractie a van het verschil met doel q. De winst in snelheid en grondigheid (s, h) tegenover zelfstandig werken is (36, 4), (4, 36) en (20, 20) credits. Alle drie zijn eerst 20 credits waard vóór kosten.

Oefenen voegt in 12 rondes g credits toe aan zelfstandig werken. Het aanpassingspad is aangenomen en de prestaties blijven vast. Een positieve nettowaarde pleit voor delegeren. Bij gelijkstand blijft de keuze open. De fictieve voorkeuren bewijzen geen welvaartswinst.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Verwante experimenten in deze repository

- [Cognitieve wrijving in de klas](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=nl) · Wat kunnen studenten nog oplossen als de assistent uitstaat? [Broncode en aannames](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab)  
  Bijbehorend manuscript · [*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab#related-manuscript)  
  Kim Phuc Tran en Thi Anh Dao Nguyen
- [Creatieve productie met AI-feedback](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=nl) · Betekenen hogere scores dat het team meer ideeën heeft geproduceerd die aan de eisen voldoen? [Broncode en aannames](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab)  
  Bijbehorend manuscript · [*Evaluating creative output under AI feedback: Participation and rating uncertainty*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab#related-manuscript)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)

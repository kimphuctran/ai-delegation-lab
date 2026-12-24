# Cognitieve wrijving in de klas

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · Thi Anh Dao Nguyen

## Wat kunnen studenten nog oplossen als de assistent uitstaat?

Ingenieursstudenten gebruiken AI om taken op een productielijn in te plannen. Sommigen toetsen de voorgestelde planning aan de randvoorwaarden. Later lossen ze zelfstandig een vergelijkbaar probleem en een nieuwe planningstaak op.

[Open het lab](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/cognitive-friction-lab/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*  
Kim Phuc Tran en Thi Anh Dao Nguyen · **In beoordeling**

[![Oefenprestatie, kennisbehoud en transfer](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=nl)

### Achtergrond van het onderzoek

In **2021** leidde Kim Phuc Tran de commissie die aan Dong A University een ingenieursopleiding in AI en datawetenschap ontwierp. Hoeveel inspanning moeten studenten steken in het controleren van een AI-voorstel om later zelfstandig een probleem op te lossen?

## Een eerste experiment

Vergelijk bij 100% AI-gebruik direct aanvaarden met vijf minuten controleren. Probeer dan tien minuten. Welke tijdsverdeling helpt het meest op de zelfstandige toets en waarom?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Oefenscore | Zelfstandige hertoets | Transfer | Interpretatie |
|---|---:|---:|---:|---|
| Voorstel controleren | 92.0% | 71.7% | 57.7% | Controleren voegt zelfstandig oefenen toe aan taken die met AI beginnen |
| Direct aanvaarden | 85.0% | 25.0% | 25.0% | Bij taken die met AI beginnen blijft geen zelfstandige oefening over |
| Zelfstandig oefenen | 92.5% | 82.4% | 65.2% | Alle oefening gebeurt zelfstandig |

Na 18 sessies blijft de klas op een vertrouwde taak 46.7 punten boven het beginniveau van 25%. Bij 70% overlap gaan 32.7 punten mee naar de nieuwe taak.

## Onderzoeksvraag en aannames

De oefening onderscheidt directe prestaties met hulp van zelfstandig redeneren, kennisbehoud en transfer. Ze onderzoekt hoe een vaste tijdslimiet het nut van een controle van AI-advies kan beperken.

```text
g = 1 − a + a min(m/6, 1)(1 − m/12)   •   S′ = S + 0.12 g (1 − S)
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Taken gestart met AI | 0–100 % | 80 % |
| Controletijd per taak | 0–10 min | 5 min |
| Tijd tot de hertoets | 0–42 days | 7 days |
| Taakoverlap | 0–100 % | 70 % |

De zelfstandige slaagkans S begint bij 25%. Een aandeel a van de taken begint met AI. In m minuten wordt een fractie q = min(m/6, 1) gecontroleerd en blijft 1 − m/12 van de tijd om te oefenen. AI antwoordt in 85% van de gevallen juist. Een student corrigeert een fractie qS van de resterende fouten. De oefenscore combineert beide taaktypes.

Stel u na elke sessie een toets zonder AI voor. De winst boven 25% halveert hier om de 30 dagen. Alleen het gekozen aandeel van de behouden winst gaat mee naar de nieuwe taak. Alle percentages zijn illustratief. De curves beschrijven fictieve groepen zonder individuele beoordeling.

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

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)

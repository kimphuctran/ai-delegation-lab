# Creatieve productie met AI-feedback

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Betekenen hogere scores dat het team meer ideeën heeft geproduceerd die aan de eisen voldoen?

Een ontwerpstudio geeft 100 mensen elk één opdracht. Sommigen dienen geen idee in en de jury beoordeelt slechts een deel. Vergelijk de productie met AI-feedback met die van een even grote, volledig beoordeelde referentiegroep.

[Open het lab](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/creative-feedback-lab/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Evaluating creative output under AI feedback: Participation and rating uncertainty*  
Kim Phuc Tran · **In beoordeling**

[![Productie naar kwaliteit van onbeoordeelde ideeën](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=nl)

### Achtergrond van het onderzoek

Het programma voor AI en datawetenschap in de mode begon in **2019**. Hoe meet je de creatieve productie van een ontwerpteam als niet iedereen iets indient en de jury slechts enkele ideeën beoordeelt?

## Een eerste experiment

Vergelijk de drie scenario’s bij hetzelfde aandeel geschikte beoordeelde ideeën. Ga terug naar ‘Open vraag’ en verhoog de dekking. Wanneer overtreft de ondergrens voor het eerst de productie zonder hulp?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Ondergrens | Bovengrens | Onbeoordeelde ideeën | Interpretatie |
|---|---:|---:|---:|---|
| Open vraag | 29.4 | 57.4 | 28 | Ontbrekende beoordelingen kunnen de vergelijking omkeren. |
| Minder inzendingen | 25.2 | 34.2 | 9 | De groep zonder hulp leidt zelfs bij de bovengrens. |
| Bredere deelname | 56.7 | 65.7 | 9 | De feedbackgroep leidt zelfs bij de ondergrens. |

Voor 40 geschikte ideeën moeten 10.6 van de 28 onbeoordeelde inzendingen voldoen (37.86%). De beoordeelde fractie alleen geeft geen uitsluitsel.

## Onderzoeksvraag en aannames

De beoordeling hangt af van wie meedoet en welke ideeën de jury beoordeelt. Blijft de conclusie over het totale aantal geschikte ideeën gelden bij elke mogelijke uitkomst voor onbeoordeelde inzendingen?

```text
Output = 100p[rq + (1 − r)u]    ·    Bounds = [100prq, 100prq + 100p(1 − r)]
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Indienen met feedback | 0–100 % | 70 % |
| Beoordeelde inzendingen | 0–100 % | 60 % |
| Geschikte beoordeelde ideeën | 0–100 % | 70 % |
| Productie zonder hulp | 0–100 ideeën | 40 ideeën |

Iedereen mag één idee indienen. Een vaste originaliteitsnorm bepaalt of het voldoet. Gebruik fracties voor indiening p, beoordelingsdekking r en geschiktheid onder beoordeelde ideeën q en onbeoordeelde ideeën u. Geen inzending telt als nul. De grafiek varieert u van nul tot één.

Verwachtingen per 100 opdrachten kunnen gebroken getallen zijn. Het interval omvat alleen ontbrekende beoordelingen, zonder willekeurige selectie te veronderstellen. Alle inzendingen van de referentiegroep zijn beoordeeld. Deze simulaties tonen geen effect van AI op creativiteit aan.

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

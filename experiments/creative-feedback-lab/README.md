# Creative output under AI feedback

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Do higher scores mean the team produced more qualifying ideas?

A design studio assigns one brief to each of 100 people. Some submit no idea, and judges rate only part of the work. Compare output under AI feedback with a fully assessed reference group of the same size.

[Run this lab](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/) · [Download the standalone lab](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/creative-feedback-lab/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Evaluating creative output under AI feedback: Participation and rating uncertainty*  
Kim Phuc Tran · **Under review**

[![Output as the quality of unrated ideas varies in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/)

### Research origins

The programme on AI and data science for the fashion industry began in **2019**. The present study looks at how to evaluate a design team’s creative output when some people submit no work and judges rate only some of the ideas.

## A first experiment

Compare the three presets at the same rated qualification rate. Return to Open question and increase rating coverage. When does the lower bound first exceed unaided output?

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Lower bound | Upper bound | Unrated ideas | Interpretation |
|---|---:|---:|---:|---|
| Open question | 29.4 | 57.4 | 28 | Missing ratings can reverse the comparison. |
| Fewer submissions | 25.2 | 34.2 | 9 | The unaided group leads even at the upper bound. |
| Broader participation | 56.7 | 65.7 | 9 | Feedback leads even at the lower bound. |

To match 40 qualifying ideas, 10.6 of the 28 unrated submissions would need to qualify (37.86%). The rated share alone cannot resolve this comparison.

## Research question and assumptions

An evaluation of creative work depends on who participates and which ideas judges rate. This exercise asks whether a conclusion about total qualifying output survives every possible outcome for the unrated submissions.

```text
Output = 100p[rq + (1 − r)u]    ·    Bounds = [100prq, 100prq + 100p(1 − r)]
```

| Input | Range | Initial value |
|---|---:|---:|
| Submit with feedback | 0–100 % | 70 % |
| Submissions rated | 0–100 % | 60 % |
| Rated ideas qualifying | 0–100 % | 70 % |
| Unaided group output | 0–100 ideas | 40 ideas |

Each person can submit one idea. An idea qualifies if it meets a fixed originality standard. Use proportions for submission p, rating coverage r, qualification among rated ideas q and qualification among unrated ideas u. A missing submission contributes zero. The chart sweeps u from zero to one.

Counts are expectations per 100 assignments, so fractional values are possible. The interval captures missing ratings only, with no assumption that judges select ideas at random. The reference group has complete ratings for its submissions. These synthetic comparisons do not establish an effect of AI on creativity.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)

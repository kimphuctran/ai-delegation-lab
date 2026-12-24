# The value of AI delegation

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Can the same AI service become worth more without improving?

A team chooses how to prepare client proposals. Compare three AI services that differ in speed and thoroughness as the team changes what it values and learns to do more on its own.

[Run this lab](https://kimphuctran.github.io/ai-delegation-lab/) · [Download the standalone lab](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Adaptive Behavioural Economics: Endogenous Valuation and the Demand for AI Delegation*  
Kim Phuc Tran · **Under review**

[![Value of each service after paying the fee in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/)

### Research origins

A programme on AI and data science for the fashion industry began in **2019**. It connected predictive models to business decisions. The study considers how experience with an assistant can change the criteria people use to judge whether the next task is worth delegating.

## A first experiment

Compare the speed and thoroughness scenarios. Which service keeps its value, and how much unaided training would erase the faster service’s net advantage in the first scenario?

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Speed weight | Best net value | Offers worth taking | Interpretation |
|---|---:|---:|---:|---|
| Speed matters | 82.6% | +6.43 | 1 of 3 | The faster service has the highest value |
| Thoroughness matters | 17.4% | +6.43 | 1 of 3 | The more thorough service has the highest value |
| Skills catch up | 82.6% | -7.57 | 0 of 3 | Unaided work has the highest value |

At round 12, the best offer gains 10.43 credits above its original 20. Subtract 3 for unaided practice and 21 for the fee, leaving +6.43 credits relative to working alone.

## Research question and assumptions

Adaptive behavioural economics asks how earlier choices can change the criteria used to value later assistance. The same change in priorities can raise demand for one service and lower it for another.

```text
wₜ₊₁ = wₜ + a(q − wₜ)   ·   Net value = wₜs + (1 − wₜ)h − gt/12 − fee
```

| Input | Range | Initial value |
|---|---:|---:|
| Target weight on speed | 0–100 % | 85 % |
| Adjustment per round | 0–60 % | 20 % |
| Unaided gain by round 12 | 0–24 credits | 3 credits |
| Fee per proposal | 0–40 credits | 21 credits |

The weight w on speed starts at 50% and closes a fraction a of the gap to target q each round. Gains over unaided work on speed and thoroughness (s, h) are (36, 4), (4, 36) and (20, 20) credits for the three services. All three are initially worth 20 credits before fees.

Practice adds g credits to the unaided option over 12 rounds. The adjustment path is assumed and service performance stays fixed. Positive net value favours delegation over working alone. A tie leaves the choice open. These constructed preferences cannot establish a welfare gain.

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

## Related experiments in this repository

- [Cognitive friction in the classroom](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/) · What can students still solve after the assistant is switched off? [Source and assumptions](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab)  
  Related manuscript · [*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab#related-manuscript)  
  Kim Phuc Tran and Thi Anh Dao Nguyen
- [Creative output under AI feedback](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/) · Do higher scores mean the team produced more qualifying ideas? [Source and assumptions](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab)  
  Related manuscript · [*Evaluating creative output under AI feedback: Participation and rating uncertainty*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab#related-manuscript)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)

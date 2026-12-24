# Cognitive friction in the classroom

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · Thi Anh Dao Nguyen

## What can students still solve after the assistant is switched off?

Engineering students use AI to schedule jobs on a production line. Some check a proposed schedule against the constraints. Later, they work alone on the same kind of problem and on a new scheduling task.

[Run this lab](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/) · [Download the standalone lab](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/cognitive-friction-lab/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*  
Kim Phuc Tran and Thi Anh Dao Nguyen · **Under review**

[![Practice performance, retention and transfer in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/)

### Research origins

In **2021**, Kim Phuc Tran chaired a committee developing an AI and Data Science engineering programme at Dong A University. This study asks how much effort students should spend checking an AI suggestion if they will later need to solve a problem independently.

## A first experiment

Compare immediate acceptance with five minutes of checking at 100% AI use. Try ten minutes next. Which time allocation helps more on the independent test, and why?

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Practice score | Unaided retest | Transfer | Interpretation |
|---|---:|---:|---:|---|
| Check the proposal | 92.0% | 71.7% | 57.7% | Checking adds independent practice to AI-first tasks |
| Accept immediately | 85.0% | 25.0% | 25.0% | AI-first tasks leave no independent rehearsal |
| Practise unaided | 92.5% | 82.4% | 65.2% | All practice is independent |

After 18 sessions the class retains 46.7 points above its 25% baseline on a familiar task. At 70% overlap, 32.7 points carry over to the new task.

## Research question and assumptions

The exercise distinguishes immediate performance with assistance from independent reasoning, retention and transfer. It explores how a fixed time budget can limit the benefit of checking an AI suggestion.

```text
g = 1 − a + a min(m/6, 1)(1 − m/12)   •   S′ = S + 0.12 g (1 − S)
```

| Input | Range | Initial value |
|---|---:|---:|
| AI-first tasks | 0–100 % | 80 % |
| Checking time per task | 0–10 min | 5 min |
| Delay before retesting | 0–42 days | 7 days |
| Task overlap | 0–100 % | 70 % |

Independent success S starts at 25%. A share a of tasks starts with AI. Checking for m minutes covers a fraction q = min(m/6, 1) of the checks and leaves 1 − m/12 of the time for practice. AI answers succeed 85% of the time. A student corrects a fraction qS of the remaining errors. Practice scores average both task types.

At each session count, imagine stopping and testing without AI. Gains above 25% halve every 30 days in this example. The new task carries over only the selected share of those retained gains. All rates are illustrative assumptions. The curves describe hypothetical groups, with no individual assessment.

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

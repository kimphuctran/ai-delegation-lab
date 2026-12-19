// Partial identification of qualifying creative output under incomplete ratings.
const model = {
  title: 'Creative output under AI feedback',
  area: 'Psychology of creativity',
  question: 'Do higher scores mean the team produced more qualifying ideas?',
  description: 'A design studio assigns one brief to each of 100 people. Some submit no idea, and judges rate only part of the work. Compare output under AI feedback with a fully assessed reference group of the same size.',
  reference: 'An evaluation of creative work depends on who participates and which ideas judges rate. This exercise asks whether a conclusion about total qualifying output survives every possible outcome for the unrated submissions.',
  controls: [
    ['Submit with feedback', '%', 0, 100, 5, 70],
    ['Submissions rated', '%', 0, 100, 5, 60],
    ['Rated ideas qualifying', '%', 0, 100, 5, 70],
    ['Unaided group output', 'ideas', 0, 100, 1, 40]
  ],
  presets: [
    ['Open question', [70, 60, 70, 40]],
    ['Fewer submissions', [45, 80, 70, 40]],
    ['Broader participation', [90, 90, 70, 40]]
  ],
  chart: 'Output as the quality of unrated ideas varies',
  x: 'Unrated ideas that qualify (%)',
  y: 'Ideas per 100 briefs',
  formula: 'Output = 100p[rq + (1 − r)u]    ·    Bounds = [100prq, 100prq + 100p(1 − r)]',
  notes: [
    'Each person can submit one idea. An idea qualifies if it meets a fixed originality standard. Use proportions for submission p, rating coverage r, qualification among rated ideas q and qualification among unrated ideas u. A missing submission contributes zero. The chart sweeps u from zero to one.',
    'Counts are expectations per 100 assignments, so fractional values are possible. The interval captures missing ratings only, with no assumption that judges select ideas at random. The reference group has complete ratings for its submissions. These synthetic comparisons do not establish an effect of AI on creativity.'
  ],
  exercise: 'Compare the three presets at the same rated qualification rate. Return to Open question and increase rating coverage. When does the lower bound first exceed unaided output?',
  run([participation, rated, qualified, reference]) {
    const submitted = participation; // 100 briefs
    const observed = submitted * rated / 100;
    const missing = submitted - observed;
    const low = observed * qualified / 100;
    const high = low + missing;
    const labels = Array.from({length: 21}, (_, i) => 5 * i);
    const output = labels.map(u => low + missing * u / 100);
    const fmt = n => String(Number(n.toFixed(3)));
    let verdict, detail;
    if (low > reference) {
      verdict = 'Feedback leads even at the lower bound.';
      detail = 'The rated ideas alone contribute ' + fmt(low) + ' qualifying ideas per 100 briefs. That exceeds the reference by ' + fmt(low - reference) + ' even if every unrated idea falls short.';
    } else if (high < reference) {
      verdict = 'The unaided group leads even at the upper bound.';
      detail = 'Even if every unrated submission qualifies, feedback yields at most ' + fmt(high) + ' ideas per 100 briefs. The reference group still leads by ' + fmt(reference - high) + '.';
    } else if (missing === 0) {
      verdict = 'The two groups have equal output.';
      detail = 'Both groups yield ' + fmt(low) + ' qualifying ideas per 100 briefs. No submitted ideas are awaiting a rating, so varying their assumed quality leaves output unchanged.';
    } else {
      const threshold = 100 * (reference - low) / missing;
      verdict = low === reference ? 'Feedback can tie or exceed the reference.'
        : high === reference ? 'Feedback can at best tie the reference.'
        : 'Missing ratings can reverse the comparison.';
      detail = 'To match ' + reference + ' qualifying ideas, ' + fmt(reference - low) + ' of the ' + fmt(missing) + ' unrated submissions would need to qualify (' + Number(threshold.toFixed(2)) + '%). ' +
        (rated === 0 ? 'With no ratings, the rated quality setting carries no information.' : 'The rated share alone cannot resolve this comparison.');
    }
    return {
      metrics: [
        ['Lower bound', fmt(low), 'If no unrated ideas qualify'],
        ['Upper bound', fmt(high), 'If all unrated ideas qualify'],
        ['Unrated ideas', fmt(missing), 'Expected per 100 assignments']
      ],
      verdict, detail, labels,
      lines: [['AI feedback', output], ['Unaided group', labels.map(() => reference)]]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;

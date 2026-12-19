const model = {
  title: 'Cognitive friction in the classroom',
  area: 'Learning with AI',
  question: 'What can students still solve after the assistant is switched off?',
  description: 'Engineering students use AI to schedule jobs on a production line. Some check a proposed schedule against the constraints. Later, they work alone on the same kind of problem and on a new scheduling task.',
  reference: 'The exercise distinguishes immediate performance with assistance from independent reasoning, retention and transfer. It explores how a fixed time budget can limit the benefit of checking an AI suggestion.',
  controls: [
    ['AI-first tasks', '%', 0, 100, 5, 80],
    ['Checking time per task', 'min', 0, 10, 1, 5],
    ['Delay before retesting', 'days', 0, 42, 1, 7],
    ['Task overlap', '%', 0, 100, 5, 70]
  ],
  presets: [
    ['Check the proposal', [80, 5, 7, 70]],
    ['Accept immediately', [100, 0, 7, 70]],
    ['Practise unaided', [0, 0, 7, 70]]
  ],
  chart: 'Practice performance, retention and transfer',
  x: 'Practice sessions completed',
  y: 'Expected success (%)',
  formula: 'g = 1 − a + a min(m/6, 1)(1 − m/12)   •   S′ = S + 0.12 g (1 − S)',
  notes: [
    'Independent success S starts at 25%. A share a of tasks starts with AI. Checking for m minutes covers a fraction q = min(m/6, 1) of the checks and leaves 1 − m/12 of the time for practice. AI answers succeed 85% of the time. A student corrects a fraction qS of the remaining errors. Practice scores average both task types.',
    'At each session count, imagine stopping and testing without AI. Gains above 25% halve every 30 days in this example. The new task carries over only the selected share of those retained gains. All rates are illustrative assumptions. The curves describe hypothetical groups, with no individual assessment.'
  ],
  exercise: 'Compare immediate acceptance with five minutes of checking at 100% AI use. Try ten minutes next. Which time allocation helps more on the independent test, and why?',
  run([share, minutes, days, overlap]) {
    const a = share / 100;
    const coverage = Math.min(minutes / 6, 1);
    const practice = 1 - a + a * coverage * (1 - minutes / 12);
    const floor = 0.25, memory = 2 ** (-days / 30);
    const labels = Array.from({length: 19}, (_, i) => i);
    const skill = labels.map(n => 1 - (1 - floor) * (1 - 0.12 * practice) ** n);
    const scores = skill.map(s => 100 * ((1 - a) * s + a * (0.85 + 0.15 * coverage * s)));
    const retained = skill.map(s => 100 * (floor + memory * (s - floor)));
    const transfer = retained.map(r => 25 + overlap / 100 * (r - 25));
    const percent = series => series[18].toFixed(1) + '%';
    const verdict = !a ? 'All practice is independent'
      : !minutes ? 'AI-first tasks leave no independent rehearsal'
      : minutes > 6 ? 'Extra checks displace independent rehearsal'
      : 'Checking adds independent practice to AI-first tasks';
    const gain = (retained[18] - 25).toFixed(1);
    const detail = 'After 18 sessions the class retains ' + gain + ' points above its 25% baseline on a familiar task. At ' + overlap + '% overlap, ' + (transfer[18] - 25).toFixed(1) + ' points carry over to the new task.';
    return {
      metrics: [
        ['Practice score', percent(scores), 'With the selected level of AI use'],
        ['Unaided retest', percent(retained), 'Familiar task after the delay'],
        ['Transfer', percent(transfer), 'New task without AI']
      ],
      verdict, detail, labels,
      lines: [
        ['Practice', scores],
        ['Unaided retest', retained],
        ['Transfer', transfer]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;

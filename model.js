'use strict';

const model = {
  title: 'The value of AI delegation',
  area: 'Behavioural economics',
  question: 'Can the same AI service become worth more without improving?',
  description: 'A team chooses how to prepare client proposals. Compare three AI services that differ in speed and thoroughness as the team changes what it values and learns to do more on its own.',
  reference: 'Adaptive behavioural economics asks how earlier choices can change the criteria used to value later assistance. The same change in priorities can raise demand for one service and lower it for another.',
  controls: [
    ['Target weight on speed', '%', 0, 100, 5, 85],
    ['Adjustment per round', '%', 0, 60, 5, 20],
    ['Unaided gain by round 12', 'credits', 0, 24, 1, 3],
    ['Fee per proposal', 'credits', 0, 40, 1, 21]
  ],
  presets: [
    ['Speed matters', [85, 20, 3, 21]],
    ['Thoroughness matters', [15, 20, 3, 21]],
    ['Skills catch up', [85, 20, 17, 21]]
  ],
  chart: 'Value of each service after paying the fee',
  x: 'Completed practice rounds',
  y: 'Credits per proposal',
  formula: 'wₜ₊₁ = wₜ + a(q − wₜ)   ·   Net value = wₜs + (1 − wₜ)h − gt/12 − fee',
  notes: [
    'The weight w on speed starts at 50% and closes a fraction a of the gap to target q each round. Gains over unaided work on speed and thoroughness (s, h) are (36, 4), (4, 36) and (20, 20) credits for the three services. All three are initially worth 20 credits before fees.',
    'Practice adds g credits to the unaided option over 12 rounds. The adjustment path is assumed and service performance stays fixed. Positive net value favours delegation over working alone. A tie leaves the choice open. These constructed preferences cannot establish a welfare gain.'
  ],
  exercise: 'Compare the speed and thoroughness scenarios. Which service keeps its value, and how much unaided training would erase the faster service’s net advantage in the first scenario?',
  run([target, adjustment, gain, fee]) {
    const labels = Array.from({length: 13}, (_, t) => t);
    const weights = labels.map(t => 0.5 + (target / 100 - 0.5) * (1 - (1 - adjustment / 100) ** t));
    const profiles = [['Speed', 36, 4], ['Thoroughness', 4, 36], ['Balanced', 20, 20]];
    const lines = profiles.map(([name, s, h]) => [name, weights.map((w, t) =>
      w * s + (1 - w) * h - gain * t / 12 - fee
    )]);
    const end = lines.map(([, values]) => values[12]);
    const best = Math.max(...end);
    const eps = 1e-9;
    const winner = Math.abs(end[0] - end[1]) < eps ? 'All three services' :
      end[0] > end[1] ? 'The faster service' : 'The more thorough service';
    const valueShift = best + fee + gain - 20;
    const verdict = best < -eps ? 'Unaided work has the highest value' :
      best <= eps ? 'The best offer ties with unaided work' :
      winner === 'All three services' ? 'All three services beat unaided work equally' :
      winner + ' has the highest value';
    const signed = v => Math.abs(v) < eps ? '0' : Math.abs(v) < 0.005 ?
      (v > 0 ? '+' : '') + v.toPrecision(2) : (v > 0 ? '+' : '') + v.toFixed(2);
    return {
      metrics: [
        ['Speed weight', (100 * weights[12]).toFixed(1) + '%', 'After 12 rounds'],
        ['Best net value', signed(best), 'Credits over unaided work at round 12'],
        ['Offers worth taking', String(end.filter(v => v > eps).length) + ' of 3', 'Strictly positive net value']
      ],
      verdict,
      detail: 'At round 12, the best offer gains ' +
        valueShift.toFixed(2) + ' credits above its original 20. Subtract ' + gain + ' for unaided practice and ' + fee + ' for the fee' +
        ', leaving ' + signed(best) + ' credits relative to working alone.',
      labels, lines
    };
  }
};
if(typeof module!=='undefined')module.exports=model;

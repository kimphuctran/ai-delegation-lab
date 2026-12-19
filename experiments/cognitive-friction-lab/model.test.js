const assert = require('node:assert/strict');
const model = require('./model.js');
const series = values => model.run(values).lines.map(([, ys]) => ys);
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' != ' + y);
const presetRuns = model.presets.map(([, values]) => model.run(values));
assert.equal(new Set(presetRuns.map(r => r.verdict)).size, 3);
const [assisted, unaided, transferred] = series([100, 0, 42, 100]);
assert.ok(assisted.every(x => x === 85));
assert.ok(unaided.every(x => x === 25));
assert.deepEqual(unaided, transferred);
const plain = series([0, 0, 0, 100]);
assert.deepEqual(plain[0], plain[1]);
assert.deepEqual(plain[1], plain[2]);
assert.deepEqual(plain, series([0, 10, 0, 100]));
const thirty = series([0, 0, 30, 0]);
near(thirty[1][18] - 25, (plain[1][18] - 25) / 2);
assert.ok(thirty[2].every(x => x === 25));
const compared = [0, 5, 6, 10].map(m => series([100, m, 7, 70])[1][18]);
assert.ok(compared[2] > compared[1] && compared[1] > compared[3] && compared[3] > compared[0]);
for (const a of [0, 80, 100]) {
  for (let m = 0; m <= 10; m++) {
    for (const days of [0, 7, 42]) {
      for (const overlap of [0, 70, 100]) {
        const [score, retained, transfer] = series([a, m, days, overlap]);
        let skill = 0.25;
        const effort = 1 - a / 100 + a / 100 * Math.min(m / 6, 1) * (1 - m / 12);
        for (let i = 0; i <= 18; i++) {
          near(retained[i], 25 + (100 * skill - 25) * 2 ** (-days / 30));
          near(transfer[i] - 25, (retained[i] - 25) * overlap / 100);
          assert.ok(score[i] >= 0 && score[i] <= 100);
          skill += 0.12 * effort * (1 - skill);
        }
      }
    }
  }
}

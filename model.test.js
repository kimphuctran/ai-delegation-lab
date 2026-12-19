'use strict';
const assert = require('node:assert/strict');
const model = require('./model.js');
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-9, a + ' differs from ' + b);
const run = values => model.run(values);
const [speed, careful, training] = model.presets.map(([, p]) => run(p));
assert.equal(speed.metrics[2][1], '1 of 3');
assert.equal(training.metrics[2][1], '0 of 3');
assert.equal(run([50,30,0,20]).verdict, 'The best offer ties with unaided work');
assert.equal(run([100,0,0,19]).metrics[2][1], '3 of 3');
near(speed.lines[0][1][1], -1 + 32 * 0.35 * 0.20 - 3/12);
for (let t = 0; t <= 12; t++) {
  for (let i=0; i<3; i++) {
    near(speed.lines[i][1][t], careful.lines[[1,0,2][i]][1][t]);
    near(speed.lines[i][1][t] - training.lines[i][1][t], 14 * t/12);
  }
  near(speed.lines[2][1][t], 20 - 21 - 3*t/12);
}
for (const q of [0,50,100]) for (const a of [0,60])
for (const g of [0,24]) for (const f of [0,40]) {
  const {lines, labels} = run([q,a,g,f]);
  labels.forEach(t => {
    const values = lines.map(line => line[1][t]);
    assert.ok(values.every(Number.isFinite));
    near(values[0]+values[1], 2*values[2]);
    if (t===0) values.forEach(v=>near(v,20-f));
  });
}
console.log('Delegation crossover, training offset, boundary and tie checks passed.');

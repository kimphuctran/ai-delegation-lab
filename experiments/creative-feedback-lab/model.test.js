const model = require('./model.js');
const assert = require('node:assert/strict');
const [open, less, more] = model.presets.map(([,p])=>model.run(p));
assert.deepEqual(open.metrics.map(row=>row[1]), ['29.4','57.4','28']);
assert.ok(open.lines[0][1][7] < 40 && open.lines[0][1][8] > 40);
assert.ok(less.lines[0][1].every(x=>x<40));
assert.ok(more.lines[0][1].every(x=>x>40));
assert.equal(model.run([0, 50, 90, 0]).metrics[1][1], '0');
assert.equal(model.run([100, 100, 100, 0]).metrics[0][1], '100');
assert.deepEqual(model.run([80, 0, 80, 30]), model.run([80, 0, 0, 30]));
for(const p of [0,45,70,100]) for (const r of [0,60,100]) for (const q of [0,70,100]) for (const ref of [0,40,100]) {
  const result = model.run([p,r,q,ref]);
  const ys = result.lines[0][1];
  const [lo,hi,unrated] = result.metrics.map(m=>Number(m[1]));
  assert.ok(Math.abs(hi-lo-unrated)<1e-10);
  assert.ok(Math.abs(ys[0]-lo)<1e-10 && Math.abs(ys[20]-hi)<1e-10);
  for (let i=0;i<ys.length;i++) {
    assert.ok(ys[i]>=0 && ys[i]<=p+1e-10);
    if (i) assert.ok(ys[i]>=ys[i-1]);
    assert.equal(result.lines[1][1][i],ref);
  }
  if(r===100) assert.equal(lo,hi);
}
console.log('Participation, missing ratings and comparison tests passed.');

// Run with node --test tests/timeline.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { TEMPLATES, timeline, renderFrame } from '../templates.js';

for (const template of TEMPLATES) {
  test(template.name, () => {
    if (!template.dynamic) {
      assert.equal(timeline(template, 100, 1.6), template);
      return;
    }
    for (const count of [1, 2, 3, 7, 34, 100]) {
      for (const speed of [0.65, 1, 1.6]) {
        const plan = timeline(template, count, speed);
        assert.equal(plan.totalDur, 4 + count * speed);
        assert.equal(plan.slots, count);
        const media = Array.from({ length: count }, () => ({ width: 720, height: 1280 }));
        const seen = new Set();
        const ctx = new Proxy({
          canvas: { width: 720 },
          drawImage: (img) => seen.add(img),
        }, { get: (target, key) => target[key] ?? (() => {}) });
        for (let t = 0; t <= plan.totalDur; t += 0.25) {
          renderFrame(ctx, 720, 1280, t, plan, media, { subText: 'Start', outroText: 'End' });
        }
        assert.equal(seen.size, count);
      }
    }
  });
}

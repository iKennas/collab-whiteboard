import { describe, it, expect } from 'vitest';
import { applyOp } from './protocol.js';

describe('protocol', () => {
  it('adds and deletes shapes', () => {
    let s = { ops: [] as any[] };
    s = applyOp(s, { type: 'rect', id: '1', x: 0, y: 0, w: 10, h: 10, color: '#000' });
    expect(s.ops).toHaveLength(1);
    s = applyOp(s, { type: 'delete', id: '1' });
    expect(s.ops).toHaveLength(0);
  });

  it('updates existing op by id', () => {
    let s = { ops: [] as any[] };
    s = applyOp(s, { type: 'text', id: 't1', x: 1, y: 2, text: 'hi', size: 14 });
    s = applyOp(s, { type: 'text', id: 't1', x: 1, y: 2, text: 'bye', size: 14 });
    expect(s.ops[0].text).toBe('bye');
  });
});

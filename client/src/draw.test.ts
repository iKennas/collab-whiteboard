import { describe, it, expect } from 'vitest';
import { opsForRender } from './draw';
import type { ShapeOp } from './types';

describe('draw', () => {
  it('skips delete ops when rendering', () => {
    const ops: ShapeOp[] = [
      { type: 'rect', id: '1', x: 0, y: 0, w: 10, h: 10, color: '#f00' },
      { type: 'delete', id: '1' },
    ];
    expect(opsForRender(ops)).toHaveLength(1);
    expect(opsForRender(ops)[0].type).toBe('rect');
  });
});

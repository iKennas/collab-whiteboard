import type { ShapeOp } from './types';

export function drawOp(ctx: CanvasRenderingContext2D, op: ShapeOp) {
  if (op.type === 'rect') {
    ctx.fillStyle = op.color;
    ctx.fillRect(op.x, op.y, op.w, op.h);
  } else if (op.type === 'text') {
    ctx.font = `${op.size}px sans-serif`;
    ctx.fillStyle = '#111';
    ctx.fillText(op.text, op.x, op.y);
  } else if (op.type === 'arrow') {
    ctx.strokeStyle = op.color;
    ctx.beginPath();
    ctx.moveTo(op.x1, op.y1);
    ctx.lineTo(op.x2, op.y2);
    ctx.stroke();
  } else if (op.type === 'sticky') {
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(op.x, op.y, op.w, op.h);
    ctx.fillStyle = '#111';
    ctx.font = '14px sans-serif';
    ctx.fillText(op.text, op.x + 8, op.y + 20);
  }
}

export function opsForRender(ops: ShapeOp[]): ShapeOp[] {
  return ops.filter((op) => op.type !== 'delete');
}

export function redraw(ctx: CanvasRenderingContext2D, ops: ShapeOp[], w: number, h: number) {
  ctx.clearRect(0, 0, w, h);
  for (const op of opsForRender(ops)) drawOp(ctx, op);
}

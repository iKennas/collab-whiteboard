export type ShapeOp =
  | { type: 'rect'; id: string; x: number; y: number; w: number; h: number; color: string }
  | { type: 'text'; id: string; x: number; y: number; text: string; size: number }
  | { type: 'arrow'; id: string; x1: number; y1: number; x2: number; y2: number; color: string }
  | { type: 'sticky'; id: string; x: number; y: number; w: number; h: number; text: string }
  | { type: 'delete'; id: string };

export type RoomState = { ops: ShapeOp[] };

export function applyOp(state: RoomState, op: ShapeOp): RoomState {
  if (op.type === 'delete') {
    return { ops: state.ops.filter((o) => o.id !== op.id) };
  }
  const idx = state.ops.findIndex((o) => o.id === op.id);
  const ops = [...state.ops];
  if (idx >= 0) ops[idx] = op;
  else ops.push(op);
  return { ops };
}

export function mergeState(state: RoomState, incoming: ShapeOp[]): RoomState {
  return incoming.reduce((s, op) => applyOp(s, op), state);
}

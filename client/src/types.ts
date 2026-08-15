export type ShapeOp =
  | { type: 'rect'; id: string; x: number; y: number; w: number; h: number; color: string }
  | { type: 'text'; id: string; x: number; y: number; text: string; size: number }
  | { type: 'arrow'; id: string; x1: number; y1: number; x2: number; y2: number; color: string }
  | { type: 'sticky'; id: string; x: number; y: number; w: number; h: number; text: string }
  | { type: 'delete'; id: string };

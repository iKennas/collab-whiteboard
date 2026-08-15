import { useEffect, useRef, useState } from 'react';
import { redraw } from './draw';
import type { ShapeOp } from './types';

const WS = 'ws://localhost:3002';

export default function App() {
  const room = new URLSearchParams(location.search).get('room') ?? 'demo';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ops, setOps] = useState<ShapeOp[]>([]);
  const [tool, setTool] = useState<'rect' | 'sticky' | 'arrow'>('rect');
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket(WS);
    ws.onopen = () => ws.send(JSON.stringify({ type: 'join', room }));
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === 'state') setOps(msg.ops);
      if (msg.type === 'op') setOps((prev) => {
        const op = msg.op as ShapeOp;
        if (op.type === 'delete') return prev.filter((o) => o.id !== op.id);
        const idx = prev.findIndex((o) => o.id === op.id);
        if (idx >= 0) { const n = [...prev]; n[idx] = op; return n; }
        return [...prev, op];
      });
    };
    wsRef.current = ws;
    return () => ws.close();
  }, [room]);

  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    redraw(ctx, ops, c.width, c.height);
  }, [ops]);

  function send(op: ShapeOp) {
    wsRef.current?.send(JSON.stringify({ type: 'op', op }));
    setOps((prev) => [...prev.filter((o) => o.id !== op.id), op]);
  }

  function addShape() {
    const id = Math.random().toString(36).slice(2);
    if (tool === 'rect') send({ type: 'rect', id, x: 40, y: 40, w: 120, h: 80, color: '#4dabf7' });
    if (tool === 'sticky') send({ type: 'sticky', id, x: 60, y: 60, w: 140, h: 100, text: 'note' });
    if (tool === 'arrow') send({ type: 'arrow', id, x1: 20, y1: 20, x2: 180, y2: 120, color: '#111' });
  }

  function exportPng() {
    const url = canvasRef.current?.toDataURL('image/png');
    if (url) { const a = document.createElement('a'); a.href = url; a.download = 'board.png'; a.click(); }
  }

  return (
    <div style={{ padding: 16, fontFamily: 'system-ui' }}>
      <h1>collab-whiteboard</h1>
      <p>Room: {room}</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        {(['rect', 'sticky', 'arrow'] as const).map((t) => (
          <button key={t} onClick={() => setTool(t)} style={{ fontWeight: tool === t ? 700 : 400 }}>{t}</button>
        ))}
        <button onClick={addShape}>Add {tool}</button>
        <button onClick={exportPng}>Export PNG</button>
      </div>
      <canvas ref={canvasRef} width={800} height={500} style={{ border: '1px solid #ccc', background: '#fff' }} />
    </div>
  );
}

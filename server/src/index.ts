import express from 'express';
import cors from 'cors';
import { WebSocketServer, WebSocket } from 'ws';
import http from 'http';
import { applyOp, type RoomState, type ShapeOp } from './protocol.js';

const PORT = 3002;
const app = express();
app.use(cors());
app.get('/health', (_req, res) => res.json({ ok: true }));

const server = http.createServer(app);
const wss = new WebSocketServer({ server });
const rooms = new Map<string, RoomState>();

function room(id: string): RoomState {
  if (!rooms.has(id)) rooms.set(id, { ops: [] });
  return rooms.get(id)!;
}

function broadcast(roomId: string, msg: object, exclude?: WebSocket) {
  const payload = JSON.stringify(msg);
  wss.clients.forEach((ws) => {
    const meta = (ws as any).meta as { room?: string } | undefined;
    if (meta?.room === roomId && ws !== exclude && ws.readyState === WebSocket.OPEN) ws.send(payload);
  });
}

wss.on('connection', (ws) => {
  (ws as any).meta = {};
  ws.on('message', (raw) => {
    const msg = JSON.parse(raw.toString());
    if (msg.type === 'join') {
      (ws as any).meta.room = msg.room;
      ws.send(JSON.stringify({ type: 'state', ops: room(msg.room).ops }));
    }
    if (msg.type === 'op') {
      const roomId = (ws as any).meta.room;
      if (!roomId) return;
      const op = msg.op as ShapeOp;
      const next = applyOp(room(roomId), op);
      rooms.set(roomId, next);
      broadcast(roomId, { type: 'op', op }, ws);
    }
    if (msg.type === 'export_png') {
      ws.send(JSON.stringify({ type: 'export_png_stub', note: 'PNG export handled client-side via canvas.toDataURL' }));
    }
  });
});

server.listen(PORT, () => console.log(`collab-whiteboard :${PORT}`));

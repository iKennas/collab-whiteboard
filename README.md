# collab-whiteboard

Collaborative canvas whiteboard: **shapes**, **text**, **arrows**, **sticky notes**, live sync over a simple JSON protocol, plus an export-PNG stub.

Wanted a FigJam-lite I could demo without CRDT libraries — just broadcast ops and redraw.

## Run

```bash
cd server && npm install && npm run dev   # :3002
cd client && npm install && npm run dev   # :5176
```

Open two tabs at `http://localhost:5176?room=demo`.

## Tests

```bash
npm test
```

## License

MIT — see [LICENSE](LICENSE).

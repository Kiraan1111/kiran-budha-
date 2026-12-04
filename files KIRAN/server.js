// गोप्य च्याट सर्भर: इन्क्रिप्ट भएको म्यासेज मात्र पठाउँछ, पढ्न सक्दैन।
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const { WebSocketServer } = require("ws");

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "public");
const DB = path.join(__dirname, "users.json");
const TYPES = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".js": "text/javascript", ".svg": "image/svg+xml" };

let users = {};                       // नाम -> { pub, th }  (public key र token को hash मात्र)
try { users = JSON.parse(fs.readFileSync(DB, "utf8")); } catch (e) {}
const save = () => fs.writeFileSync(DB, JSON.stringify(users));
const sha = s => crypto.createHash("sha256").update(String(s)).digest("hex");

const online = new Map();             // नाम -> socket
const queue = {};                     // अफलाइन प्रयोगकर्ताका लागि इन्क्रिप्ट म्यासेज (मेमोरीमा मात्र)

const server = http.createServer((req, res) => {
  let f = decodeURIComponent(req.url.split("?")[0]);
  if (f === "/") f = "/index.html";
  const p = path.join(ROOT, f);
  if (!p.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(p)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
});

const send = (ws, o) => { if (ws.readyState === 1) ws.send(JSON.stringify(o)); };
const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 });

wss.on("connection", ws => {
  let me = null;
  ws.on("message", raw => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }

    if (m.t === "auth") {
      const u = String(m.user || "").toLowerCase();
      if (!/^[a-z0-9_]{3,20}$/.test(u)) return send(ws, { t: "err", e: "bad_name" });
      if (typeof m.token !== "string" || m.token.length < 16 || typeof m.pub !== "string") return send(ws, { t: "err", e: "bad_name" });
      const h = sha(m.token);
      if (!users[u]) { users[u] = { pub: m.pub, th: h }; save(); }
      else if (users[u].th !== h) return send(ws, { t: "err", e: "taken" });
      me = u; online.set(u, ws);
      send(ws, { t: "ok", user: u });
      (queue[u] || []).forEach(x => send(ws, x)); delete queue[u];
      return;
    }
    if (!me) return;

    if (m.t === "key") {
      const u = String(m.user || "").toLowerCase();
      send(ws, { t: "key", user: u, pub: users[u] ? users[u].pub : null });
    }
    if (m.t === "msg") {
      const to = String(m.to || "").toLowerCase();
      if (!users[to]) return;
      const out = { t: "msg", from: me, ct: String(m.ct).slice(0, 20000), ts: Date.now() };
      const w = online.get(to);
      if (w && w.readyState === 1) send(w, out);
      else { queue[to] = queue[to] || []; if (queue[to].length < 500) queue[to].push(out); }
    }
  });
  ws.on("close", () => { if (me && online.get(me) === ws) online.delete(me); });
});

server.listen(PORT, () => console.log("गोप्य च्याट चल्यो: पोर्ट " + PORT));

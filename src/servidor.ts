import { createServer } from "node:http";
import { AGENT, PORT, result } from "./core.ts";
import { PAGE_HTML } from "./pagina.ts";
// Local-only server: binds 127.0.0.1, JSON API + trilingual page.
export function makeServer() {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (url === "/") { res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); res.end(PAGE_HTML); return; }
    if (url === "/api/health") { res.writeHead(200, { "content-type": "application/json" }); res.end(JSON.stringify({ ok: true, agente: AGENT, porta: PORT })); return; }
    if (url === "/api/demo") { res.writeHead(200, { "content-type": "application/json" }); res.end(JSON.stringify(result())); return; }
    if (url === "/api/ops" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 65536) req.destroy(); });
      req.on("end", () => {
        try { const data = JSON.parse(body || "{}"); res.writeHead(200, { "content-type": "application/json" }); res.end(JSON.stringify(result(data))); }
        catch { res.writeHead(400, { "content-type": "application/json" }); res.end(JSON.stringify({ error: "invalid JSON" })); }
      });
      return;
    }
    res.writeHead(404); res.end("not found");
  });
}
export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 2013 Space Robot Operations Notebook at http://127.0.0.1:${PORT}`));
}

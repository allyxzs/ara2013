import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compute, normalize, scoreOf, verdict, FIELDS } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
import { PAGE_HTML } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

test("demo score and verdict", () => {
  const ms = compute();
  assert.ok(Math.abs(scoreOf(ms) - 71.1000) < 0.01);
  assert.equal(verdict(scoreOf(ms)), "good");
});
test("clamp and defaults", () => {
  const input: Record<string, number> = {}; input[FIELDS[0].key] = 1e9;
  const out = normalize(input);
  assert.equal(out[FIELDS[0].key], FIELDS[0].hi);
  assert.equal(out[FIELDS[1].key], FIELDS[1].d);
});
test("grafico deterministic", () => { assert.equal(graficoSvg(), graficoSvg()); assert.ok(graficoSvg().includes("<svg")); });
test("trilingual page and readmes", () => {
  const keys = ["inputs", "results", "demo", "cautious", "bold", "score", "good", "mid", "bad", "notes", "footer", "api", "live", "slogan", "about", "note1", "note2", "disc", "f_distance_mkm", "f_sol_hours", "f_drive_m_per_sol", "f_target_m", "f_power_w", "f_data_mbit_per_sol", "m_delay_min", "m_round_trip_min", "m_sols", "m_earth_days", "m_images_per_sol", "m_score"];
  for (const k of keys) assert.equal(PAGE_HTML.split('"' + k + '":').length - 1, 3, k);
  for (const s of ["localStorage", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"']) assert.ok(PAGE_HTML.includes(s), s);
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) assert.ok(txt.includes(link), f + " " + link);
  }
});
test("health and POST API", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const addr = srv.address() as { port: number };
  try {
    const health = await (await fetch(`http://127.0.0.1:${addr.port}/api/health`)).json() as any;
    assert.equal(health.porta, 20130);
    const res = await fetch(`http://127.0.0.1:${addr.port}/api/ops`, { method: "POST", body: "{}" });
    assert.equal(res.status, 200);
    const bad = await fetch(`http://127.0.0.1:${addr.port}/api/ops`, { method: "POST", body: "nope" });
    assert.equal(bad.status, 400);
  } finally { srv.close(); }
});

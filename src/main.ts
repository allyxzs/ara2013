import { readFileSync, writeFileSync } from "node:fs";
import { compute, scoreOf, verdict, VERSION } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
function printResult(raw: Record<string, unknown> = {}): void {
  const ms = compute(raw);
  for (const m of ms) console.log(m.unit ? `${m.key}: ${m.value.toFixed(m.dec)} ${m.unit}` : `${m.key}: ${m.value.toFixed(m.dec)}`);
  console.log(`verdict: ${verdict(scoreOf(ms))}`);
}
const args = process.argv.slice(2);
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log(`ara2013 ${VERSION}`);
else if (cmd === "demo") printResult();
else if (cmd === "ops") {
  if (!args[1]) { console.error("usage: ara2013 ops exemplo/cenario.json"); process.exit(2); }
  try { printResult(JSON.parse(readFileSync(args[1], "utf8"))); }
  catch (e) { console.error("invalid JSON:", String(e)); process.exit(1); }
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg());
} else if (cmd === "serve") serve();
else { console.error("commands: demo | ops <file.json> | grafico [path] | serve | --version"); process.exit(2); }

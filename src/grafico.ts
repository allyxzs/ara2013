import { compute } from "./core.ts";
// Deterministic demo chart (byte-for-byte reproducible).
export function graficoSvg(): string {
  const ms = compute();
  const maxv = Math.max(...ms.map((m) => Math.abs(m.value)), 1);
  const h = 70 + ms.length * 44;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" width="760" height="${h}"><rect width="760" height="${h}" rx="18" fill="#0b0f16"/><text x="24" y="36" fill="#f8fafc" font-size="20" font-family="sans-serif" font-weight="bold">ARA 2013 — Space Robot Operations Notebook (demo)</text>\n`;
  ms.forEach((m, i) => {
    const w = Math.max(4, Math.trunc(430 * Math.abs(m.value) / maxv));
    const y = 58 + i * 44;
    out += `<text x="24" y="${y + 17}" fill="#cbd5e1" font-size="14" font-family="sans-serif">${m.label}</text><rect x="250" y="${y}" width="${w}" height="24" rx="7" fill="#c084fc"/><text x="${258 + w}" y="${y + 17}" fill="#f8fafc" font-size="14" font-family="monospace">${m.value.toFixed(m.dec)} ${m.unit}</text>\n`;
  });
  return out + "</svg>\n";
}

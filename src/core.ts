// ARA 2013 Space Robot Operations Notebook — core model. Notebooks planetary rover operations: one-way light delay, sols to target, Earth days, images per sol and energy per sol.
// At 225 million km a joystick is useless; rovers drive in planned sequences with onboard autonomy.
export const AGENT = "ara2013";
export const PORT = 20130;
export const VERSION = "1.0.0";
export interface Field { key: string; en: string; pt: string; es: string; d: number; lo: number; hi: number; step: number; unit: string }
export interface Metric { key: string; label: string; unit: string; dec: number; value: number }
export const FIELDS: Field[] = [{"key": "distance_mkm", "en": "Distance to planet", "pt": "Distância ao planeta", "es": "Distancia al planeta", "d": 225, "lo": 50, "hi": 600, "step": 5, "unit": "M km"}, {"key": "sol_hours", "en": "Sol length", "pt": "Duração do sol", "es": "Duración del sol", "d": 24.65, "lo": 20, "hi": 30, "step": 0.05, "unit": "h"}, {"key": "drive_m_per_sol", "en": "Drive per sol", "pt": "Deslocamento por sol", "es": "Desplazamiento por sol", "d": 120, "lo": 10, "hi": 500, "step": 5, "unit": "m/sol"}, {"key": "target_m", "en": "Target distance", "pt": "Distância ao alvo", "es": "Distancia al objetivo", "d": 850, "lo": 50, "hi": 10000, "step": 10, "unit": "m"}, {"key": "power_w", "en": "Average power", "pt": "Potência média", "es": "Potencia media", "d": 110, "lo": 20, "hi": 500, "step": 5, "unit": "W"}, {"key": "data_mbit_per_sol", "en": "Data returned per sol", "pt": "Dados por sol", "es": "Datos por sol", "d": 250, "lo": 10, "hi": 2000, "step": 10, "unit": "Mbit/sol"}];
const mn = Math.min, mx = Math.max, sq = Math.sqrt, tn = Math.tan;
const cl = (x: number, a: number, b: number): number => Math.max(a, Math.min(b, x));
const ab = Math.abs;
void mn; void ab;
export function normalize(input: Record<string, unknown> = {}): Record<string, number> {
  const out: Record<string, number> = {};
  for (const f of FIELDS) {
    const raw = input[f.key];
    const v = typeof raw === "number" && Number.isFinite(raw) ? raw : f.d;
    out[f.key] = cl(v, f.lo, f.hi);
  }
  return out;
}
export function compute(raw: Record<string, unknown> = {}): Metric[] {
  const { distance_mkm, sol_hours, drive_m_per_sol, target_m, power_w, data_mbit_per_sol } = normalize(raw);
  void [distance_mkm, sol_hours, drive_m_per_sol, target_m, power_w, data_mbit_per_sol];
  return [
  { key: "delay_min", label: "One-way light delay", unit: "min", dec: 2, value: distance_mkm*1000000.0/299792.0/60.0 },
  { key: "round_trip_min", label: "Round-trip delay", unit: "min", dec: 2, value: 2.0*distance_mkm*1000000.0/299792.0/60.0 },
  { key: "sols", label: "Sols to target", unit: "sol", dec: 1, value: target_m/drive_m_per_sol },
  { key: "earth_days", label: "Earth days to target", unit: "d", dec: 1, value: target_m/drive_m_per_sol*sol_hours/24.0 },
  { key: "images_per_sol", label: "Images per sol (12 Mbit)", unit: "", dec: 1, value: data_mbit_per_sol/12.0 },
  { key: "score", label: "Ops score", unit: "/100", dec: 1, value: cl(70.0+drive_m_per_sol*0.08-distance_mkm*0.06+data_mbit_per_sol*0.02,0.0,100.0) }
  ];
}
export function scoreOf(ms: Metric[]): number { return ms.find((m) => m.key === "score")?.value ?? 0; }
export function verdict(score: number): string { return score >= 65 ? "good" : score >= 40 ? "mid" : "bad"; }
export function result(raw: Record<string, unknown> = {}): object {
  const ms = compute(raw);
  const metrics: Record<string, number> = {};
  for (const m of ms) metrics[m.key] = m.value;
  return { agente: AGENT, input: normalize(raw), metrics, score: scoreOf(ms), verdict: verdict(scoreOf(ms)) };
}

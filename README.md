[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 2013 — Space Robot Operations Notebook

> Drive by postcard: every command is minutes old.

## What it does

Notebooks planetary rover operations: one-way light delay, sols to target, Earth days, images per sol and energy per sol.

At 225 million km a joystick is useless; rovers drive in planned sequences with onboard autonomy. A sol is 24 h 39 min: rover calendars drift against Earth clocks every day.

The web interface is fully trilingual (English by default, Português, Español) with a visible selector and saved preference.

## Inputs

| Field | | Demo value |
|---|---|---|
| `distance_mkm` | Distance to planet | 225 M km |
| `sol_hours` | Sol length | 24.65 h |
| `drive_m_per_sol` | Drive per sol | 120 m/sol |
| `target_m` | Target distance | 850 m |
| `power_w` | Average power | 110 W |
| `data_mbit_per_sol` | Data returned per sol | 250 Mbit/sol |

## Metrics

| Metric | | Demo result |
|---|---|---|
| `delay_min` | One-way light delay | 12.51 min |
| `round_trip_min` | Round-trip delay | 25.02 min |
| `sols` | Sols to target | 7.1 sol |
| `earth_days` | Earth days to target | 7.3 d |
| `images_per_sol` | Images per sol (12 Mbit) | 20.8  |
| `score` | Ops score | 71.1 /100 |

## Demo (deterministic, offline)

```console
$ ./bin/ara2013 demo
delay_min: 12.51 min
round_trip_min: 25.02 min
sols: 7.1 sol
earth_days: 7.3 d
images_per_sol: 20.8
score: 71.1 /100
verdict: good
```

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

Zero dependencies, standard library only. The server binds **127.0.0.1:20130** only.

```console
./bin/ara2013 demo
./bin/ara2013 ops exemplo/cenario.json
./bin/ara2013 grafico assets/grafico.svg
./bin/ara2013 serve        # http://127.0.0.1:20130
./bin/ara2013 --version
```

## JSON API

- `GET /api/health` → `{"ok":true,"agente":"ara2013","porta":20130}`
- `GET /api/demo` → demo scenario result as JSON
- `POST /api/ops` → JSON body with the input fields above; missing fields use demo defaults, values are clamped to safe ranges

## Tests

`make check` runs the test suite (including trilingual EN/PT/ES checks), regenerates the chart and diffs it byte for byte, and runs the demo plus the main command on the example.

## Privacy

Local and private: no cloud, no telemetry, no external requests. Your scenario never leaves this machine.

## Honest limits

Educational notebook with simplified figures; real missions use ephemeris, terrain models and flight rules.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 2013 — Space Robot Operations Notebook

> Conduce por postal: cada comando tiene minutos de edad.

## Qué hace

Registra operaciones de rover planetario: retraso de luz de ida, soles hasta el objetivo, días terrestres, imágenes por sol y energía por sol.

A 225 millones de km un joystick es inútil; los rovers conducen en secuencias planificadas con autonomía a bordo. Un sol dura 24 h 39 min: el calendario del rover se desplaza contra el reloj terrestre cada día.

The web interface is fully trilingual (English by default, Português, Español) with a visible selector and saved preference.

## Entradas

| Campo | | Valor demo |
|---|---|---|
| `distance_mkm` | Distancia al planeta | 225 M km |
| `sol_hours` | Duración del sol | 24.65 h |
| `drive_m_per_sol` | Desplazamiento por sol | 120 m/sol |
| `target_m` | Distancia al objetivo | 850 m |
| `power_w` | Potencia media | 110 W |
| `data_mbit_per_sol` | Datos por sol | 250 Mbit/sol |

## Métricas

| Métrica | | Resultado demo |
|---|---|---|
| `delay_min` | Retraso de luz (ida) | 12.51 min |
| `round_trip_min` | Retraso ida y vuelta | 25.02 min |
| `sols` | Soles hasta el objetivo | 7.1 sol |
| `earth_days` | Días terrestres | 7.3 d |
| `images_per_sol` | Imágenes por sol (12 Mbit) | 20.8  |
| `score` | Nota de operaciones | 71.1 /100 |

## Demo (determinista, sin conexión)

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

## Captura de pantalla

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

Cero dependencias, solo biblioteca estándar. El servidor escucha solo en **127.0.0.1:20130**.

```console
./bin/ara2013 demo
./bin/ara2013 ops exemplo/cenario.json
./bin/ara2013 grafico assets/grafico.svg
./bin/ara2013 serve        # http://127.0.0.1:20130
./bin/ara2013 --version
```

## API JSON

- `GET /api/health` → `{"ok":true,"agente":"ara2013","porta":20130}`
- `GET /api/demo` → demo scenario result as JSON
- `POST /api/ops` → JSON body with the input fields above; missing fields use demo defaults, values are clamped to safe ranges

## Pruebas

`make check` ejecuta las pruebas (incluidas las comprobaciones trilingües EN/PT/ES), regenera el gráfico y lo compara byte a byte, y ejecuta la demo y el comando principal en el ejemplo.

## Privacidad

Local y privado: sin nube, sin telemetría, sin peticiones externas. Tu escenario nunca sale de esta máquina.

## Límites honestos

Cuaderno educativo con cifras simplificadas; las misiones reales usan efemérides, modelos de terreno y reglas de vuelo.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).

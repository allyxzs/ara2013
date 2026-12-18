[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 2013 — Space Robot Operations Notebook

> Dirija por cartão-postal: todo comando tem minutos de idade.

## O que faz

Registra operações de rover planetário: atraso de luz de ida, sóis até o alvo, dias terrestres, imagens por sol e energia por sol.

A 225 milhões de km um joystick é inútil; rovers dirigem em sequências planejadas com autonomia embarcada. Um sol tem 24 h 39 min: o calendário do rover desliza contra o relógio terrestre todo dia.

The web interface is fully trilingual (English by default, Português, Español) with a visible selector and saved preference.

## Entradas

| Campo | | Valor demo |
|---|---|---|
| `distance_mkm` | Distância ao planeta | 225 M km |
| `sol_hours` | Duração do sol | 24.65 h |
| `drive_m_per_sol` | Deslocamento por sol | 120 m/sol |
| `target_m` | Distância ao alvo | 850 m |
| `power_w` | Potência média | 110 W |
| `data_mbit_per_sol` | Dados por sol | 250 Mbit/sol |

## Métricas

| Métrica | | Resultado demo |
|---|---|---|
| `delay_min` | Atraso de luz (ida) | 12.51 min |
| `round_trip_min` | Atraso ida e volta | 25.02 min |
| `sols` | Sóis até o alvo | 7.1 sol |
| `earth_days` | Dias terrestres até o alvo | 7.3 d |
| `images_per_sol` | Imagens por sol (12 Mbit) | 20.8  |
| `score` | Nota de operações | 71.1 /100 |

## Demo (determinística, offline)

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

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

Zero dependências, só biblioteca padrão. O servidor escuta só em **127.0.0.1:20130**.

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

## Testes

`make check` roda os testes (incluindo as conferências trilíngues EN/PT/ES), regenera o gráfico e compara byte a byte, e executa a demo e o comando principal no exemplo.

## Privacidade

Local e privado: sem nuvem, sem telemetria, sem requisições externas. Seu cenário nunca sai desta máquina.

## Limites honestos

Caderno educacional com números simplificados; missões reais usam efemérides, modelos de terreno e regras de voo.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).

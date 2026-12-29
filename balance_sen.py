"""Balance de potencia en MW del escenario de la presentación SEN 2027–2031.
Uso: python balance_sen.py > balance.csv
No modifica los originales. Requiere Python 3.9 o posterior, sin paquetes externos.
"""
import csv
import math
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
PIB = (7.3, 7.5, 9.3, 7.0, 8.3)
POBLACION_MILES = (28574, 28694, 28823, 28947, 29082, 29222)
INGRESOS = (474.5, 247.3, 181.3, 138.2, 109.1, 88.5, 69.4, 53.4, 37.6, 18.1)
CAPACIDAD_INICIAL = 13000
PICO_INICIAL = 16500
INCORPORACION_NETA = (500, 500, 1000, 1000, 1000)
HOGARES = 9_000_000
SIN_MEDIDOR = .50
MEDIDORES_ANUALES = (2000 // 2) * 8 * 250
AHORRO_MEDICION, AHORRO_TARIFA = .30, .25
AHORRO_COMERCIO, AHORRO_INSTITUCIONES = .10, .10


def cuota(fraccion):
    """Cuota acumulada del consumo residencial, de mayor a menor ingreso."""
    pesos = [math.sqrt(x) for x in INGRESOS]
    return sum(v * min(1, max(0, 10 * fraccion - i))
               for i, v in enumerate(pesos)) / sum(pesos)


def calcular():
    with (BASE / "modelo-demanda" / "estimaciones.csv").open(encoding="utf-8-sig") as f:
        ajuste = next(r for r in csv.DictReader(f) if r[""] == "pc")
    a, b = float(ajuste["a"]), float(ajuste["b"])
    pico, disponible = PICO_INICIAL, CAPACIDAD_INICIAL
    for i, tasa in enumerate(PIB):
        n = POBLACION_MILES[i+1] / POBLACION_MILES[i]
        pico *= n * math.exp(a + b * math.log((1 + tasa / 100) / n))
        demanda = round(pico)
        disponible += INCORPORACION_NETA[i]
        cubiertos = min(SIN_MEDIDOR, (i+1) * MEDIDORES_ANUALES / HOGARES)
        nuevos = demanda * .50 * cuota(cubiertos) * AHORRO_MEDICION
        medidos = demanda * .50 * (1-cuota(SIN_MEDIDOR)) * AHORRO_TARIFA
        comercios = demanda * .25 * AHORRO_COMERCIO
        instituciones = demanda * .10 * AHORRO_INSTITUCIONES
        ahorro = nuevos + medidos + comercios + instituciones
        final = demanda - ahorro
        yield dict(anio=2027+i, demanda_sin_medidas=demanda,
                   disponible=disponible, deficit_sin_medidas=max(0,demanda-CAPACIDAD_INICIAL),
                   deficit_solo_generacion=max(0,demanda-disponible),
                   medicion=round(nuevos), tarifa=round(medidos),
                   comercio=round(comercios), instituciones=round(instituciones),
                   ahorro_total=round(ahorro), demanda_final=round(final),
                   deficit_solo_ahorro=round(max(0,final-CAPACIDAD_INICIAL)),
                   deficit_combinado=round(max(0,final-disponible)),
                   margen_combinado=round(max(0,disponible-final)))


if __name__ == "__main__":
    filas = list(calcular())
    w = csv.DictWriter(sys.stdout, fieldnames=list(filas[0]), lineterminator="\n")
    w.writeheader()
    w.writerows(filas)

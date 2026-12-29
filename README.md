# Sistema Eléctrico Nacional de Venezuela 2027–2031

[Luis Vizcaya](autor.md)

¿Cuánta generación hace falta para cubrir la demanda en hora punta? Este estudio compara cuatro opciones para el SEN venezolano, desde mantener la capacidad actual hasta combinar la recuperación e instalación de generación con la medición y el ajuste de tarifas.

## Presentación y charla

- [Presentación en PowerPoint · 44 láminas](Perspectivas%20del%20Sistema%20El%C3%A9ctrico%20Nacional%202027%E2%80%932031.pptx)
- [Guion de la charla](guion-presentacion.md) · Versión preliminar de 43 láminas. La numeración difiere de la presentación actual.
- [Notas de investigación](investigacion.md) · [Curvas horarias](curvas-horarias.md) · [Cobro y demanda](cobro-y-demanda.md)

Para ver un PowerPoint o un Excel en el teléfono, abre su enlace y selecciona **Download raw file** en GitHub. También puedes [descargar el repositorio completo en ZIP](https://github.com/vizcayal/sistema-electrico/archive/refs/heads/main.zip).

## Hojas de cálculo

| Pregunta | Libro de Excel |
| --- | --- |
| ¿Cómo cambia la demanda al variar el crecimiento económico? | [Cinco trayectorias de crecimiento](outputs/sen-2027-2031/SEN%20-%20Cinco%20trayectorias%20de%20crecimiento%202027-2031.xlsx) |
| ¿Cuánto falta para cubrir la demanda? | [Déficit y consumo](outputs/sen-2027-2031/SEN%20-%20Deficit%20y%20consumo%202027-2031.xlsx) |
| ¿Cuánta potencia podría liberarse al instalar medidores? | [Ahorro residencial por medición](outputs/sen-2027-2031/SEN%20-%20Ahorro%20residencial%20por%20medicion%202027-2031.xlsx) |

## Balance de potencia

El ejercicio parte de una demanda máxima de **16.500 MW** y una capacidad disponible de **13.000 MW**. El plan supone recuperar 500 MW netos por año en 2027 y 2028 e incorporar 1.000 MW nuevos por año entre 2029 y 2031. El resultado depende del crecimiento económico y de la respuesta del consumo a la medición y las tarifas.

[Ver el balance anual de los cuatro escenarios en MW](balance-referencia.csv) · [Ver el balance horario](balance-sen-24h.csv)

Para reproducir el balance anual de la presentación, ejecuta desde la raíz del repositorio con Python 3.9 o posterior, sin instalar paquetes adicionales.

```sh
python balance_sen.py
```

El [programa del balance](balance_sen.py) usa la [trayectoria de Venezuela Renace](modelo-demanda/demanda-2027-2031-renace.md). El [modelo econométrico inicial](modelo-demanda/LEEME.md) incluye otros supuestos de crecimiento y población. Los resultados son escenarios condicionados a esos supuestos.

Los simuladores de [demanda máxima](modelo-demanda/demanda-2031.html) y [tarifa](modelo-demanda/tarifa.html) se pueden descargar y abrir en un navegador.

# Demanda máxima del sistema eléctrico venezolano, 2027–2031

Estimación del 22 de diciembre de 2026 para el proyecto de Luis Vizcaya.

## ¿Cuánto podría subir la demanda?

Con los supuestos macroeconómicos de *Venezuela Renace*, el modelo del proyecto estima un crecimiento compuesto del **3,26 % anual** en los cinco años posteriores a 2026. La demanda máxima subiría de 16.500 a 19.373 MW. Entre los picos de 2027 y 2031, cuatro intervalos, el aumento sería del 13,83 % acumulado (3,29 % anual).

| Año | Variación del PIB real | Población en miles | Variación del pico | Demanda máxima (MW) | Faltante si se mantienen 13.000 MW | Parte del pico sin cubrir |
|---|---:|---:|---:|---:|---:|---:|
| 2026 | — | 28.574 | — | 16.500 | 3.500 | 21,2 % |
| 2027 | 7,3 % | 28.694 | 3,14 % | 17.019 | 4.019 | 23,6 % |
| 2028 | 7,5 % | 28.823 | 3,20 % | 17.564 | 4.564 | 26,0 % |
| 2029 | 9,3 % | 28.947 | 3,48 % | 18.174 | 5.174 | 28,5 % |
| 2030 | 7,0 % | 29.082 | 3,13 % | 18.744 | 5.744 | 30,6 % |
| 2031 | 8,3 % | 29.222 | 3,36 % | 19.373 | 6.373 | 32,9 % |

El faltante compara la demanda máxima nacional con la potencia disponible. No indica qué porcentaje de hogares sufriría cortes ni cuánto durarían. La comparación omite la reserva operativa y las limitaciones regionales de transmisión. El ejercicio no incorpora una nueva política tarifaria.

## Cómo interpretar las referencias

- El [PDSEN 2022–2025, p. 15](https://lossinluzenlaprensa.com/wp-content/uploads/2022/06/Estructura-PDSEN-2022-2025.pdf#page=15) muestra una trayectoria aproximada de 14.500 MW en 2026, 15.600 en 2027 y 19.900 en 2031. La lectura gráfica implica un crecimiento anual compuesto cercano al 6,5 % entre 2026 y 2031. Aplicar un 6,5 % a una base superior de 16.500 MW da 22.606 MW en 2031. Ese último valor es un escenario de crecimiento alto construido para la charla.
- [Venezuela Renace, noviembre de 2026, tabla 27, p. 92](https://www.austria.gob.ve/wp-content/uploads/2026/12/Plan-Venezuela-Renace-vES.pdf#page=92) aporta las proyecciones anuales del PIB real y la población. Los valores de demanda de la tabla de esta nota son cálculos propios.
- [Reuters, 14 de diciembre de 2026](https://www.investing.com/news/commodities-news/desperate-for-electricity-venezuelans-hope-barges-will-ease-power-cuts-5084918) situó la demanda pico cerca de 17.000 MW. Si se parte de 17.000 MW en 2026, el mismo modelo arroja 19.960 MW en 2031. Esta sensibilidad permite valorar la incertidumbre de la base.

## Método y límites

Se conservan los parámetros de la fila pc de [estimaciones.csv](estimaciones.csv). En cada año, N es el cociente entre la población proyectada y la del año anterior. G es 1 más la tasa de crecimiento del PIB real expresada como fracción.

`Pico actual = Pico anterior × N × exp(0,0155163 + 0,1696940 × ln(G / N))`

Los cálculos conservan decimales hasta el final. La constante y la elasticidad se estimaron con 25 cambios anuales de 1991 a 2015. El modelo explica aproximadamente el 11 % de la variación histórica del crecimiento del pico por habitante. La recuperación industrial, la autogeneración petrolera, las temperaturas y la demanda reprimida por cortes pueden cambiar la trayectoria. Las cifras corresponden a potencia máxima en MW. Para estimar el consumo anual en GWh se necesita también un perfil de carga.

El [modelo original](LEEME.md) con PIB al 5 % y población al 0,4 % anual daba 18.895 MW en 2031. El aumento de 478 MW en la nueva estimación responde al cambio de supuestos macroeconómicos y demográficos.

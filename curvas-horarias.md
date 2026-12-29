# Curvas de carga de Venezuela

## Serie de Venezuela con 8.784 valores horarios en 2024

[Figura para la presentación](curva-venezuela-2024.png) · [24 intervalos por tipo de día](perfiles-24h.csv) · [Serie horaria completa](serie-ven.csv) · [Código de cálculo](perfil_venezuela.py)

Enrico Antonini, Vamsi Priya Goli y Kevin Steijn (2026). [Global Dataset of Forecasted Hourly Electricity Demand from 2000 to 2025 Using DemandCast, versión 2.0.0](https://doi.org/10.5281/zenodo.23924756), CC BY 4.0. Se extrajo el país VEN y se modificaron los tiempos y la agregación. El [modelo DemandCast](https://github.com/open-energy-transition/demandcast) estima perfiles a partir de datos meteorológicos, socioeconómicos y de calendario, con ajuste a la demanda anual. La cobertura varía por país. La serie de Venezuela termina en 2024.

### Lectura para la charla

El promedio por hora tiene un mínimo de 7.419 MW de 02:00 a 03:00 y un máximo de 10.704 MW de 15:00 a 16:00. La hora anterior promedia 10.694 MW. La diferencia es pequeña, por lo que es más informativo hablar de una franja de máxima demanda. En 307 de los 366 días, el máximo del modelo cayó entre las 14:00 y las 16:00. El mayor valor individual fue 12.746 MW el 25 de marzo, de 15:00 a 16:00.

Estos resultados describen el modelo. La distribución de los picos no prueba un cambio histórico de los hábitos de consumo. Tampoco permite reconstruir los MW desconectados. No se escaló la curva a 16.500 MW ni se incorporó una potencia disponible constante de 13.000 MW.

### Contraste con otras fuentes

| Fuente | Alcance y resultado |
|---|---|
| [José G. Aguilar, Ruta eléctrica de Venezuela, figura 5](https://es.scribd.com/document/405009118/Ruta-Electrica-de-Venezuela-2) | Compara 2009 y 2011. El autor describe un pico diurno asociado a la región capital y un segundo pico nacional nocturno. |
| [ALnavío, reporte ministerial del 10 de agosto de 2026](https://alnavio.es/venezuela-registro-record-de-demanda-electrica-de-15-625-megavatios/) | El máximo comunicado fue de 15.625 MW a las 14:44. Es un valor puntual, no una media horaria. |
| [El Pitazo, 14 de diciembre de 2026](https://elpitazo.net/regiones/corpoelec-reparte-los-cortes-electricos-durante-las-22-horas-del-dia-casi-siempre-hay-hogares-apagados/) | Para el 23 de noviembre reporta 16.597 MW de demanda y 2.850 MW restringidos en punta, según información ministerial y un informe interno. Verificar en el parte original si la demanda ya incorpora la restricción antes de sumar o restar. |

### Método de reproducción

El archivo forecasts_on_historical_period.parquet de la versión citada utiliza el fin del intervalo en UTC. Para 2024 se restan cuatro horas por el huso de Venezuela y otra hora para etiquetar el inicio del intervalo. Consulta reproducible en DuckDB sobre el archivo original:

```sql
COPY (
  SELECT "Time (UTC)" - INTERVAL 5 HOUR AS inicio, "Forecast load (MW)" AS mw
  FROM read_parquet('forecasts_on_historical_period.parquet')
  WHERE "Entity code" = 'VEN'
    AND "Time (UTC)" >= TIMESTAMP '2024-01-01 05:00:00'
    AND "Time (UTC)" < TIMESTAMP '2025-01-01 05:00:00'
  ORDER BY inicio
) TO 'serie-ven.csv' (HEADER);
```

El programa perfil_venezuela.py valida continuidad y cobertura, agrupa por hora y calcula el máximo de cada día. El grupo lunes a viernes incluye feriados. En caso de máximos iguales se cuenta el primero. La media de las 8.784 horas es 9.119 MW y la energía anual implícita es 80,10 TWh.

## Perfil nacional para explorar escenarios

[Electroenergy, curva diaria de Venezuela, 2008–2026](https://electroenergyic.com/curva-de-demanda-electrica-venezuela-2008-2026/). El gráfico interactivo representa un día hábil típico. Permite elegir el año y cambiar la potencia disponible. Sitúa el mínimo a las 04:00 y el máximo a las 20:00. La página consultada no documenta la procedencia de cada valor horario ni el tratamiento del racionamiento. Usar como ilustración.

## Evidencia histórica del resto del sistema

W. Guerrero, E. Pérez y J. Bastidas, OPSIS/CNG y MENPET, I Congreso Venezolano de Redes y Energía Eléctrica, noviembre de 2007. [Ponencia sobre sustitución de bombillos, página 2](https://es.scribd.com/document/349965388/Demanda-Del-Sist-Elect-Venezolano-Ante-Sustitucion-Masiva-de-Bombillos-Incand-Por-Lfcs).

La figura de 24 horas corresponde al resto del sistema (RSEN). Los autores restan la demanda de Guayana a la del SEN. Marcan 11.083 MW a las 15:00 y 12.126 MW a las 20:00. Para reconstruir la carga nacional se requiere sumar la carga simultánea de Guayana a cada hora.

## Límite de la evidencia

El [Banco Mundial, anexo de fuentes para Venezuela, 2021](https://documents.worldbank.org/curated/en/756421623173588257/pdf/How-Much-Does-Latin-America-Gain-from-Enhanced-Cross-Border-Electricity-Trade-in-the-Short-Run.pdf#page=60) documentó la falta de publicación de curvas diarias y horarias en la época de su estudio. La búsqueda actual no permitió verificar una serie oficial nacional de 24 horas para 2026.

Con los valores de Luis Vizcaya, si los 16.500 MW representan la demanda sin restricciones y los 13.000 MW la disponibilidad simultánea del SEN, la brecha en punta equivale a 3.500 MW (21,2 % de la demanda). El cálculo de energía no suministrada requiere conocer la evolución temporal de la carga restringida. No usar la tabla hipotética de la conversación como medición.

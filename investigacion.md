# ¿Por qué se raciona la electricidad en Venezuela?
## Protocolo inicial de investigación | diciembre de 2026

### Propuesta de gestión de la demanda

[Guion, comparación regional y plan de 180 días](cobro-y-demanda.md). Luis Vizcaya propone comenzar por las zonas de mayor consumo y cobrar en función de los kWh medidos. Evaluar qué parte de la demanda en hora pico se puede reducir, cuánto racionamiento se evita y cómo perciben los usuarios el costo de cobrar frente al de racionar.

### Curva elegida para el balance nacional

[Gráfica](escenario-sen.png) · [Datos horarios](balance-sen-24h.csv) · [Cálculo reproducible](escenario_sen.py) · [Fuentes y método](curvas-horarias.md)

Usamos la forma del perfil medio de DemandCast para Venezuela en 2024. Dividimos cada media horaria entre la mayor de las 24 medias y multiplicamos por 16.500 MW. Para este ejercicio interpretamos el pico como demanda sin restricciones y suponemos que el SEN puede entregar hasta 13.000 MW en cada hora. La cifra corresponde al país completo. El cálculo no desagrega restricciones regionales ni reserva operativa.

El déficit horario equivale a la diferencia positiva entre demanda y disponibilidad. Para obtener energía se multiplica cada déficit por una hora y se suman los resultados. La brecha en punta es de 3.500 MW (21,2 %). El perfil medio ajustado arroja 33,82 GWh sin cubrir de 337,39 GWh demandados (10,02 %), con déficit entre las 06:00 y las 23:00. La última hora solo supera la disponibilidad en 44 MW. Son horas con déficit nacional simulado y no horas de corte por usuario.

Como prueba de sensibilidad, con la forma del 25 de marzo de 2024 y el mismo máximo se obtienen 23,80 GWh sin cubrir de 316,43 GWh (7,52 %) entre las 08:00 y las 22:00. Ambas curvas representan escenarios hipotéticos. No extrapolar a energía anual ni atribuir a mediciones de racionamiento.

Pregunta central. ¿Cuánto del tiempo sin servicio se debe a restricciones deliberadas de carga, qué las origina y qué intervenciones reducirían más horas de corte por región?

Alcance propuesto. Reconstruir 2026 por mes y comparar con los mismos meses de 2025 donde existan datos comparables. Empezar con Zulia y una región de contraste elegida por cobertura de registros. Evitar extrapolar la muestra al país.

## Hilo de la charla y la presentación

1. [Luis Vizcaya y su experiencia en el Centro de Control Guayana](autor.md). Abrir con la decisión de cuánta agua usar hoy en Guri y cuánta reservar para los próximos meses.
2. Abrir con un día documentado de cortes. Mostrar qué vivió una comunidad y qué se sabe sobre la causa.
3. Caracterizar el sistema mediante un mapa de generación, transporte y centros de consumo. Diferenciar potencia instalada, disponible y efectivamente entregada.
4. Diagnosticar. Cruzar la curva horaria de demanda con disponibilidad, restricciones de transporte y registros de interrupciones.
5. Ampliar la mirada al problema energético. Examinar agua disponible, gas, combustibles líquidos y su logística. Distinguir falta de potencia en la punta de falta de energía sostenida.
6. Examinar la estrategia oficial. Comparar anuncios, puesta en servicio, disponibilidad sostenida y cambios en cortes.
7. Evaluar qué queda sin resolver. Buscar también evidencia que contradiga la hipótesis de insuficiencia.
8. Perspectivas. Comparar condiciones de hidrología desfavorable, mayor demanda y recuperación térmica con combustible garantizado.
9. Propuesta. Priorizar por horas de interrupción evitadas, costo, plazo, población beneficiada y confianza en los datos. Identificar responsable e indicador para cada medida.

## Evidencia de partida

- [El Pitazo, 28 de marzo](https://elpitazo.net/economia/racionamiento-no-decretado-de-que-trata-el-plan-de-ahorro-energetico-de-delcy-rodriguez/) reportó casi 1.000 MW restringidos la noche del 10 de marzo según informes internos. Conseguir el registro original y la duración. El dato aislado no permite calcular energía ni déficit anual.
- [La Prensa de Lara, 3 de diciembre](https://laprensadelara.com/la-prensa-check/falso-corpoelec-eliminara-racionamiento/) recoge el anuncio de 1.300 MW para el último trimestre. Verificar unidad por unidad las fechas y el aporte neto en horas críticas.

## Pruebas para distinguir causas

| Hipótesis | Datos que buscar | Resultado que obliga a revisar la explicación |
|---|---|---|
| Generación disponible insuficiente | Despacho horario, reserva, indisponibilidad y demanda sin restricciones estimada | Hay reserva suficiente y entregable durante el corte |
| Restricción regional de transporte | Flujos, límites operativos y generación local | Hay margen de transferencia utilizable hacia la zona |
| Avería local | Reporte de circuito, reparación y reposición | Hay orden de reducción de carga coincidente en el circuito |
| Limitación de energía primaria | Entregas de combustible, inventarios, aportes y niveles de embalse | Recursos suficientes y equipos indisponibles por otra causa |

## Registro reproducible

Una fila por evento y zona. Registrar fecha, inicio y fin en hora venezolana, estado, municipio, circuito si se conoce, usuarios afectados, MW restringidos, fuente, enlace, causa declarada, evidencia independiente y grado de certeza. Vincular reportes duplicados. Separar racionamiento confirmado, avería, mantenimiento y causa desconocida. Un horario anunciado requiere verificación de ejecución.

Calcular horas por usuario con usuarios afectados por evento multiplicados por duración y divididos, tras sumar, entre usuarios servidos del área. Evitar doble conteo de intervalos superpuestos. Estimar MWh no suministrados integrando MW restringidos en el tiempo. Dejar vacíos los datos ausentes. Publicar cobertura y sesgo de selección. La demanda atendida durante los cortes subestima la demanda que se busca reconstruir.

## Paper

Resumen, pregunta y antecedentes, fuentes y cobertura, método de clasificación y estimación, resultados regionales, evaluación de medidas, escenarios, limitaciones y recomendaciones. Adjuntar registro y criterios de depuración. Comparar antes y después de cada intervención considerando temperatura, hidrología y cambios de demanda. Una coincidencia temporal por sí sola no establece causalidad.


## Diagnóstico inicial de Luis Vizcaya

En horas pico, la demanda que habría sin racionamiento supera la potencia de generación disponible. La hipótesis es que esa brecha explica el racionamiento programado o de emergencia por insuficiencia de generación. Analizar por separado las interrupciones locales.

Para un día con registros de despacho, graficar en MW la demanda atendida, la demanda estimada sin restricciones y la potencia disponible, todas referidas al mismo punto de medición. Contrastar el déficit horario con las órdenes de reducción de carga y verificar restricciones de red. La generación observada por sí sola no mide la capacidad disponible.

Luis estima que los racionamientos recientes han afectado a más del 20 % de la población nacional. Pendiente precisar fuente, fechas y si se refiere a personas afectadas simultáneamente o a personas distintas afectadas en un período. No inferir población a partir del porcentaje de MW restringidos.

[El Pitazo, septiembre de 2026](https://elpitazo.net/economia/para-que-sirven-los-1-300-mw-que-prometio-el-ministro-de-energia-electrica/) recoge el reconocimiento ministerial de una brecha entre generación disponible y demanda. No establece el porcentaje de población afectada.

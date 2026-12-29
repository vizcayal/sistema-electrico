# ¿Cuánto racionamiento podemos evitar si cobramos por consumo?

Propuesta de Luis Vizcaya para el capítulo VIII. Este bloque desarrolla las medidas de corto plazo de la charla.

## 1. Lo que se desperdicia durante el pico tiene un costo para otros

> Mientras un aire acondicionado enfría una oficina vacía, una familia en otra parte del país puede estar sin luz. Cuando falta generación y la red permite llevar la electricidad hasta esa familia, reducir ese consumo ayuda a acortar el corte.

Mostrar la [curva del SEN](escenario-sen.png). Señalar el área del déficit. Ahorrar durante la madrugada puede ahorrar combustible o agua. Para aliviar la punta importa cuánto consumo se reduce a esa misma hora y en qué parte de la red.

## 2. ¿Cuánta electricidad consumimos por habitante?

![Comparación regional](consumo-regional-2024.png)

En 2024, Venezuela registró 2.362 kWh por habitante. El valor supera al de Colombia en 52,8 % y queda 3,1 % por debajo del promedio de América Latina y el Caribe. Es el último año común con datos para Venezuela en la descarga. El agregado regional del Banco Mundial incluye más países que los de la gráfica.

El indicador suma los usos de toda la economía. Influyen la actividad industrial, el clima y las horas con servicio. El racionamiento limita el consumo que llega a observarse. Para estimar cuánto se puede ahorrar en los hogares, comparar usuarios con clima, tamaño de hogar, equipamiento y continuidad de servicio similares.

[Banco Mundial, indicador EG.USE.ELEC.KH.PC](https://datos.bancomundial.org/indicador/EG.USE.ELEC.KH.PC?locations=VE-CO-BR-PE-EC-ZJ) · [Datos utilizados](consumo-regional-2024.csv) · [Código de la figura](consumo_regional.py)

## 3. ¿Qué cambia cuando la factura depende del consumo?

Si la factura es igual con el aire encendido o apagado, ahorrar no reduce el gasto del usuario. Conviene distinguir tres casos. Quien carece de medidor necesita medición. Quien paga una cuota fija necesita una factura que refleje sus kWh. Quien recibe una factura correcta y no puede pagar necesita una solución de asequibilidad. Medición, facturación y pago efectivo deben registrarse por separado.

### Diapositiva 3A · Colombia: los hogares de mayor consumo fueron los que más ahorraron

Casi 100.000 hogares pasaron de un cargo fijo a pagar por su consumo medido entre 2010 y 2019.

| A los cinco meses | Durante el primer año |
|---|---|
| **26,5 % menos** de consumo mensual facturado en promedio frente al mes previo a la instalación. | **47 % menos** de consumo en el grupo que integraba el 25 % de hogares de mayor uso inicial. |

**Aplicación en Venezuela.** Empezar por las zonas de mayor consumo y medir cuántos MW se liberan en la hora pico.

Fuente al pie de la diapositiva y en la bibliografía final. McRae, Shaun (19 de abril de 2024). [*Efficiency and Equity Effects of Electricity Metering: Evidence from Colombia*](https://www.sdmcrae.com/files/electricity-metering.pdf), pp. 3 y 12–13, figura 4.

**Notas para Luis.** El mayor ajuste mensual llegó en el segundo mes, después de la primera factura individual. Parte de la caída inicial puede reflejar que antes se repartían pérdidas de la red entre los hogares. El grupo de menor consumo aumentó su uso. Las dos cifras corresponden a grupos y períodos distintos. En el piloto de 180 días, contemos los meses desde la instalación de cada medidor y evaluemos por separado los kWh facturados y los MW en punta. El estudio no permite proyectar una caída del 26,5 % en la demanda máxima nacional.

### Ejercicio para la diapositiva siguiente

Ejemplo de escala. Si los usuarios participantes demandan 1.000 MW durante la punta nacional y reducen 10 % su consumo en ese momento, liberarían 100 MW. En el escenario de 16.500 MW de demanda y 13.000 MW disponibles, la brecha bajaría de 3.500 a 3.400 MW en esa hora. Ambas cifras de participación y respuesta son supuestos ilustrativos.

## 4. ¿Qué cuesta más políticamente, cobrar o racionar?

> Mi tesis es que racionar todos los días cuesta más políticamente que cobrar con reglas claras, proteger el consumo básico y demostrar que los cortes disminuyen.

En octubre de 2026, [Finanzas Digital reseñó una encuesta de Poder y Estrategia](https://finanzasdigital.com/encuesta-pago-por-servicios-publicos-venezuela/) en la que 70 % declaró disposición a pagar hasta 20 dólares al mes por servicios públicos continuos, incluidos agua y electricidad. Esa pregunta no fija una tarifa eléctrica ni mide directamente el costo político. Contrastar la tesis antes y después del piloto con encuestas que comparen opciones explícitas de factura y horas de corte.

## 5. Primer despliegue en 180 días

**Primero las zonas de alto consumo.** Entre las cuentas sin cobro por kWh, clasificar las zonas por consumo ajustado por hora de servicio y aporte a la punta nacional por medidor. Verificar las pérdidas del circuito y separar cargas esenciales. Un circuito grande puede tener más MW simplemente por servir a más hogares. Con recursos limitados, interesa el ahorro simultáneo alcanzable por cuenta incorporada.

Ejemplo para la charla. Supongamos que este grupo representa el 30 % de los 16.500 MW nacionales. Si el 20 % de sus cuentas concentra el 40 % de sus MW y reduce su consumo en punta un 10 %, empezar por esas zonas liberaría 198 MW. Repartir los mismos medidores proporcionalmente liberaría 99 MW. [Simulador de cobertura y tarifa](modelo-demanda/tarifa.html). La ventaja depende de la concentración y del ahorro real, no es una estimación venezolana.

Para evaluar el piloto, formar pares de zonas de alto consumo comparables antes de intervenir y sortear dentro de cada par el orden de entrada. Comparar el cambio de ambas zonas durante las mismas horas, controlando temperatura, días laborables y cortes. Medir antes y después con instrumentos comparables. Si todas reciben la misma tarifa, se estima el efecto conjunto de pasar al cobro medido. Identificar la elasticidad requiere además variación de precios independiente del consumo.

| Días | Acciones propuestas | Resultado verificable |
|---|---|---|
| 1–30 | Ordenar zonas por consumo total y aporte a la punta. Identificar dónde el cobro no refleja los kWh. Separar pérdidas, cargas esenciales y necesidades de climatización. | Zonas prioritarias y zonas comparables para evaluar resultados. |
| 31–60 | Verificar medidores, cuentas y disponibilidad de equipos. Instalar medición donde falte. Comunicar la tarifa aplicable, los apoyos al consumo básico y cómo reclamar. | Lecturas verificables y primera factura informativa. |
| 61–120 | Iniciar cobro por consumo medido por etapas en las zonas listas. Ofrecer alertas, facilidades de pago y revisión de errores. | Consumo horario, facturación, pagos y reclamos por zona. |
| 121–180 | Comparar con las zonas de despliegue posterior, descontando temperatura, calendario y horas sin servicio. Publicar resultados y decidir la ampliación. | MW reducidos en punta, MWh de racionamiento evitados, continuidad y aceptación. |

Los 180 días corresponden a la primera fase. Su alcance depende del inventario de medidores, cuadrillas, presupuesto y tarifas aplicables. Para evitar atribuir al ahorro una caída causada por apagones, contrastar la medición con los registros de interrupciones y carga restringida. Verificar por separado si los MW liberados redujeron los cortes en otras zonas.

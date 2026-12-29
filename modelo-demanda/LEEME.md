# Venezuela · Demanda máxima del SEN, 2027–2031

Primera estimación para el proyecto de Luis Vizcaya. Abrir **demanda-2031.html** en un navegador. Funciona sin conexión. La descarga CSV recoge los resultados en pantalla. El archivo **proyecciones.csv** contiene los escenarios predeterminados. La presentación queda intacta.

## Interpretación

Con un crecimiento anual del PIB real de 5 % y de la población de 0,4 %, el modelo por habitante proyecta 18.895 MW en 2031. Si la capacidad permanece en 13.000 MW, quedarían 5.895 MW por cubrir en la punta (31,2 %). La trayectoria eléctrica del 6,5 % anual usada en la charla da 22.606 MW y una brecha de 9.606 MW. La diferencia de 3.711 MW muestra la importancia de distinguir el crecimiento del PIB del crecimiento del pico eléctrico.

Es un ejercicio condicional. La demanda máxima registrada puede quedar por debajo de la que existiría con un servicio continuo. No conocemos el efecto neto de la modernización industrial, de los cambios tarifarios ni del regreso de cargas interrumpidas. Evitar interpretar cualquiera de las dos trayectorias como un pronóstico cierto. Los extremos de los escenarios tampoco constituyen un intervalo de confianza.

## Datos y decisiones

- **Potencia máxima coincidente anual, MW.** [Eduardo Páez, Academia Nacional de la Ingeniería y el Hábitat, pp. 111–113](https://acading.org.ve/wp-content/uploads/2023/02/TI_EDUARDO_PAEZ.pdf#page=111). Transcripción en picos.csv. Para 1990–2006 se emplea el gráfico 27 del anuario del SEN, que excluye sistemas aislados. Para 2007–2015 se prioriza el cuadro 44. Para 2003 el gráfico 27 indica 13.062 y el 28 indica 13.052. En 2013 el gráfico 27 marca 18.649 preliminares frente a 18.696 del cuadro 44. Para 2016 el cuadro usa 16.967 y la imagen de marzo muestra 16.076 en una fecha puntual. El dato del cuadro se emplea solo como sensibilidad. La fuente describe restricciones y cambios de operación, por lo que la muestra no equivale a demanda libre de racionamiento.
- **PIB real, variación anual.** [FMI, DataMapper NGDP_RPCH](https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/VEN), clave VEN, y [Banco Mundial, NY.GDP.MKTP.KD.ZG](https://datos.bancomundial.org/indicador/NY.GDP.MKTP.KD.ZG?locations=VE) como alternativa. Las dos series difieren. El cálculo principal usa los datos históricos del FMI hasta 2015.
- **Habitantes y consumo.** [Banco Mundial, SP.POP.TOTL](https://datos.bancomundial.org/indicador/SP.POP.TOTL?locations=VE) y [EG.USE.ELEC.KH.PC](https://datos.bancomundial.org/indicador/EG.USE.ELEC.KH.PC?locations=VE). Como contraste, el modelo de energía usa kWh por habitante multiplicados por población y divididos por mil millones para obtener TWh hasta 2024. No se convierte esa energía en picos mediante un factor de carga fijo.
- **2026.** Los 16.500 MW de demanda máxima sin restricciones y los 13.000 MW de capacidad disponible corresponden a supuestos de Luis. La estimación de tasas usa datos históricos y la proyección arranca en esta base de trabajo independiente. No se interpolan picos de 2017–2025. La curva sintética de DemandCast no se usa para estimar elasticidades.
- **2027–2031.** El 5 % es un supuesto de PIB para comparar con 3 % y 8 %. El 0,4 % aproxima el último crecimiento poblacional 2024–2025 del Banco Mundial y se mantiene fijo por simplicidad. La trayectoria alternativa [Venezuela Renace, p. 92](https://www.austria.gob.ve/wp-content/uploads/2026/12/Plan-Venezuela-Renace-vES.pdf#page=92) supone aumentos de PIB de 7,3 %, 7,5 %, 9,3 %, 7 % y 8,3 %. Se puede sustituir por una tasa anual propia en el navegador.

## Especificación y validación

P es la potencia máxima anual, N la población y Y el PIB real. Se estima por mínimos cuadrados sobre 25 cambios anuales consecutivos para reducir el riesgo de confundir tendencias comunes con asociaciones en el crecimiento.

    Δln(P/N) = 0,0155163 + 0,1696940 × Δln(Y/N) + error

La elasticidad histórica de corto plazo es 0,170, con error estándar Newey-West de 0,075 (un rezago). Un 1 % adicional en el PIB real por habitante se asocia aproximadamente con 0,17 % más de demanda pico por habitante, manteniendo lo demás igual. La constante recoge tendencias omitidas y no permite identificarlas. Este modelo impone proporcionalidad entre pico y población a PIB por persona constante. El R² de los cambios por habitante es 0,106. El modelo deja sin explicar casi nueve décimas de la variación. La proyección compone las tasas logarítmicas ajustadas sin añadir un ajuste por retransmisión. No identifica causalidad.

| Modelo | Error a un año | Error a cinco años | Pico 2031 con supuestos base |
|---|---:|---:|---:|
| Tendencia de la demanda sin PIB | 3,37 % | 7,21 % | 19.490 MW |
| PIB agregado | 2,99 % | 6,86 % | 20.014 MW |
| PIB por habitante | 2,85 % | 4,78 % | 18.895 MW |

Validación con ventana creciente. El primer ajuste usa 12 variaciones hasta 2002 y se reestima cada año. Hay 13 evaluaciones a un año y 9 a cinco años, estas últimas con períodos superpuestos. Cada prueba arranca en el pico observado y compara el nivel final calculado con el observado mediante el error absoluto porcentual medio. PIB y población realizados se dan por conocidos. Esto favorece al ejercicio frente a una previsión en tiempo real. Se eligió el modelo por habitante con esas mismas pruebas, sin muestra independiente posterior. El 4,78 % no mide la incertidumbre de 2031.

Como sensibilidad, al cerrar en 2009 el modelo produce 19.157 MW para 2031. Al incluir el dato del cuadro de 2016 produce 19.113 MW. Con el PIB del Banco Mundial, 18.978 MW. Las estimaciones conservan la misma base de 2026.

## Uso de los ajustes y siguiente versión

El escenario sin medidas deja en cero los dos ajustes de política. La herramienta añade de forma lineal los MW adicionales de actividad no recogida en el PIB y luego descuenta el ahorro sobre el pico total resultante. Si el programa de medición llega al 20 % de la carga de la hora pico y la reduce un 10 %, se debe ingresar 2 % nacional. El ahorro no se deduce del estudio colombiano. No introducir como ahorro los cortes forzosos. Las disponibilidades son nacionales y no garantizan que la red permita atender todas las zonas.

La prioridad para una segunda versión es obtener demanda atendida, MW restringidos simultáneos, temperatura, fecha y hora, consumo industrial de Guayana, disponibilidad y límites de transferencia. Reconstruir la punta como el máximo de las sumas simultáneas de carga servida y restringida, verificando antes si el operador ya incluye la carga racionada. Evitar sumar máximos de horas diferentes. Estimar el efecto del cobro con datos de usuarios antes y después de la medición y un grupo comparable.

## Reproducción

Con Python 3, NumPy y pandas instalados, ejecutar `python modelo.py` desde esta carpeta. Los archivos JSON y picos.csv son los insumos de origen. El script vuelve a crear historia.csv, estimaciones.csv, validacion.csv, proyecciones.csv y demanda-2031.html. En estimaciones.csv, a es la constante, b la pendiente, se_a y se_b sus errores estándar, y n el número de variaciones anuales. La fila energia se refiere a una variable diferente y no alimenta los MW de la presentación.

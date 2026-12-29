import fs from 'node:fs/promises';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
const w=Workbook.create(),bal=w.worksheets.add('Balance'),t=w.worksheets.add('Sectores'),a=w.worksheets.add('Ahorro'),b=w.worksheets.add('Cobertura'),s=w.worksheets.add('Supuestos');
const navy='#092F43',teal='#006E63',mint='#DDF3ED',light='#F0F6F8',white='#FFFFFF',gray='#385766',blue='#145EA3',sky='#E8F3FF',gold='#FFF1D9';
const r=(t,x)=>t.getRange(x),v=(t,x,y)=>r(t,x).values=[[y]],f=(t,x,y)=>r(t,x).formulas=[['='+y]],fmt=(t,x,z)=>r(t,x).setNumberFormat(z),ft=(color=navy,size=11,bold=false)=>({name:'Calibri',size,bold,color});
const n='#,##0',pct='0.00%',k='0%',dec='#,##0.0',letters='FGHIJ';
function cell(t,x,y,bg=white,fg=navy,size=11,bold=false,align='left',height=26){
 let range=r(t,x);if(x.includes(':'))range.merge();range.format={fill:bg,font:ft(fg,size,bold),verticalAlignment:'center',horizontalAlignment:align,rowHeightPx:height,wrapText:true};if(y!==null)v(t,x.split(':')[0],align==='left'?'  '+y:y)}
function init(t,title,desc,wd,rows){
 t.showGridLines=false;r(t,'A1:K'+rows).format={font:ft(),fill:white,rowHeightPx:22,verticalAlignment:'center',horizontalAlignment:'center'};
 [17,...wd,17].forEach((px,i)=>r(t,String.fromCharCode(i+65)+'1').format.columnWidthPx=px);
 cell(t,'B2:J2',title,navy,white,18,true,'left',45);cell(t,'B3:J3',desc,light,gray,11,false,'left',36);
 t.freezePanes.freezeRows(5)
}
function head(t,row,vals){let q=r(t,'B'+row+':J'+row);q.values=[vals];q.format={font:ft(white,10,true),fill:navy,verticalAlignment:'center',horizontalAlignment:'center',wrapText:true,rowHeightPx:46}}
function body(t,lo,hi){for(let j=lo;j<=hi;j++)r(t,'B'+j+':J'+j).format={fill:j%2?light:white,verticalAlignment:'center',horizontalAlignment:'center',font:ft(),rowHeightPx:29}}
function input(t,x){let c=r(t,x);c.format.fill=sky;c.format.font=ft(blue,11,true)}
function emp(t,x){let c=r(t,x);c.format.fill=mint;c.format.font=ft(teal,12,true)}
const bar=(t,row,label)=>cell(t,'B'+row+':J'+row,label,teal,white,12,true,'left',31);
const note=(t,row,label,bg=light,h=30)=>cell(t,'B'+row+':J'+row,label,bg,gray,11,false,'left',h);
const validate=(t,range,lo,hi,type='decimal')=>t.dataValidations.add({range,rule:{type,operator:'between',formula1:lo,formula2:hi}});
init(s,'Supuestos de la medición residencial','Las celdas azules son editables. Los porcentajes de ahorro y de participación en la punta son hipótesis del escenario.',[82,110,124,147,135,130,130,132,127],36);
bar(s,5,'Hogares, capacidad de instalación y respuesta al cobro');
let ins=[
['Hogares en Venezuela',9000000,n,'Estimación redondeada de la ENCOVI 2025. Se supone un punto de medición por hogar.'],
['Hogares sin medidor',.50,k,'Supuesto de la lámina 24. Falta un registro de hogares sin medidor por nivel de consumo.'],
['Hogares que requieren medidor','=ROUND(E6*E7,0)',n,'Este valor limita las instalaciones acumuladas.'],
['Trabajadores',2000,n,'Luis Vizcaya propone 2.000 personas para el programa de medición residencial.'],
['Personas por cuadrilla',2,n,'El cálculo solo cuenta cuadrillas completas.'],
['Cuadrillas disponibles','=INT(E9/E10)',n,'Personal dividido entre personas por cuadrilla.'],
['Jornadas por año',250,n,'Supuesto operativo para alcanzar el ritmo planteado.'],
['Medidores por cuadrilla y día',8,n,'Incluye traslado, instalación y prueba. Se debe validar en campo.'],
['Capacidad anual de instalación','=E11*E12*E13',n,'Cuadrillas por jornadas por instalaciones diarias.'],
['Participación residencial en el pico',.5,k,'El 45–50 % se refiere al consumo de energía. Se adopta el límite superior como aproximación al pico.'],
['Ahorro por hogar incorporado',.30,k,'Se aplica al pasar a cobro por kWh y se mantiene en los años siguientes.'],
['Elasticidad respecto al ingreso',.5,'0.00','La lámina 29 usa la raíz cuadrada del ingreso. Un valor de cero da el mismo consumo a cada decil.']];
ins.forEach(([label,y,z,desc],ix)=>{let j=6+ix,calc=String(y).startsWith('=');cell(s,'B'+j+':D'+j,label,calc?mint:light,navy,11,calc,'left',38);cell(s,'E'+j,calc?null:y,calc?mint:sky,calc?teal:blue,12,true,'center',38);if(calc)f(s,'E'+j,y.slice(1));fmt(s,'E'+j,z);cell(s,'F'+j+':J'+j,desc,white,gray,10,false,'left',38)});
for(let x of ['E7','E15:E16'])validate(s,x,0,1);validate(s,'E17',0,3);for(let x of ['E6','E10'])validate(s,x,1,100000000,'whole');validate(s,'E9',0,1000000,'whole');validate(s,'E12',0,366,'whole');validate(s,'E13',0,1000,'whole');
bar(s,19,'Proyección sin el programa y número de hogares incorporados');
head(s,20,['Año','Pico nacional (MW)','Barras originales (MW)','Hogares pendientes al inicio','Instalaciones nuevas','Instalaciones acumuladas','Pendientes al cierre','Hogares cubiertos (%)','Hogares por decil']);
body(s,21,25);
const peaks=[17019,17564,18174,18744,19373],targets=[952,1634,1837,1894,1958];
for(let i=0;i<5;i++){
 let j=21+i;v(s,'B'+j,String(2027+i));v(s,'C'+j,peaks[i]);v(s,'D'+j,targets[i]);
 f(s,'E'+j,i?'H'+(j-1):'$E$8');f(s,'F'+j,'MIN(E'+j+',$E$14)');f(s,'G'+j,'SUM(F$21:F'+j+')');f(s,'H'+j,'E'+j+'-F'+j);f(s,'I'+j,'G'+j+'/$E$6');f(s,'J'+j,'$E$6/10');
}
input(s,'C21:C25');emp(s,'G21:G25');fmt(s,'C21:H25',n);fmt(s,'I21:I25',pct);fmt(s,'J21:J25',n);validate(s,'C21:C25',0,1000000);
note(s,26,'La columna D sirve para cotejar el aporte de los nuevos medidores residenciales. Las fórmulas de ahorro parten de la demanda de la lámina 9.',gold,35);
bar(s,28,'Origen de los datos');
const sources=[
['Luis Vizcaya, Perspectivas del sistema eléctrico nacional 2027–2031. Láminas 9, 23, 24, 29, 30, 37 y 38 y plan de generación.','https://docs.google.com/presentation/d/10tguz6hVOBE9HErYGuY8sdb_R9Ycr9mW/edit'],
['UCAB, ENCOVI 2025. Tamaño y composición de los hogares venezolanos.','https://elucabista.com/wp-content/uploads/2023/01/ENCOVI-2025_presentacion_UCAB-07-05-2026.pdf#page=5'],
['VTV, Plan Venezuela Energía y Vida, 2026. Consumo residencial entre los minutos 0:44 y 1:10.','https://www.dailymotion.com/video/xaya4te'],
['Estimación sobre la falta de medidores atribuida a Reinaldo Sifuentes en noviembre de 2026.','https://www.descifrado.com/2026/11/12/advierten-que-el-50-de-los-hogares-en-venezuela-no-tiene-medidor-ni-paga-por-el-suministro-electrico/']];
sources.forEach(([label,url],i)=>{let j=29+2*i;note(s,j,label,light,25);cell(s,'B'+(j+1)+':J'+(j+1),url,white,blue,10,false,'left',27)});
init(b,'Cómo se estima la cuota de consumo de los hogares atendidos','La curva de la lámina 29 usa ingresos por persona como aproximación al consumo por hogar. Cada grupo reúne un décimo de los hogares.',[91,116,128,132,125,125,125,125,125],38);
head(b,5,['Orden por ingreso','Ingreso por persona (USD/mes)','Peso relativo del consumo','Cuota del consumo residencial','2027','2028','2029','2030','2031']);
cell(b,'B6:E6','Hogares con medidor instalado por el programa',mint,teal,11,true,'left',31);
body(b,7,16);
const income=[474.5,247.3,181.3,138.2,109.1,88.5,69.4,53.4,37.6,18.1];
for(let i=0;i<10;i++){let j=7+i;v(b,'B'+j,i+1);v(b,'C'+j,income[i]);f(b,'D'+j,'POWER(C'+j+'/$C$16,Supuestos!$E$17)');f(b,'E'+j,'D'+j+'/SUM($D$7:$D$16)')}
input(b,'C7:C16');validate(b,'C7:C16',.01,1e7);fmt(b,'C7:C16',dec);fmt(b,'D7:D16','0.0000');fmt(b,'E7:E16',pct);
cell(b,'B17:E17','Cuota del consumo residencial cubierto',teal,white,11,true,'left',33);
cell(b,'B18:E18','Porcentaje de hogares cubiertos',light,navy,11,true,'left',29);
note(b,19,'Las cinco columnas de años indican qué fracción de cada grupo ya tiene medidor. Se cubre el grupo de mayor ingreso antes de pasar al siguiente.',white,38);
bar(b,21,'Aporte de cada grupo al consumo residencial cubierto');
head(b,22,['Orden','Hogares del grupo','Consumo del grupo','Consumo acumulado','2027','2028','2029','2030','2031']);
body(b,23,32);
for(let j=23;j<=32;j++){f(b,'B'+j,'B'+(j-16));f(b,'C'+j,'Supuestos!$J$21');f(b,'D'+j,'E'+(j-16));f(b,'E'+j,'SUM(D$23:D'+j+')')}
for(let i=0;i<5;i++){
 let L=letters[i],m=21+i;f(b,L+6,'Supuestos!G'+m);
 for(let j=7;j<=16;j++){
 f(b,L+j,'MAX(0,MIN(1,'+L+'$6/Supuestos!$J$'+m+'-($B'+j+'-1)))');
 f(b,L+(j+16),L+j+'*$E'+j)}
 f(b,L+17,'SUM('+L+'23:'+L+'32)');f(b,L+18,'Supuestos!I'+m);
}
fmt(b,'F6:J6',n);emp(b,'F6:J6');fmt(b,'F7:J16','0.0%');fmt(b,'F17:J18',pct);emp(b,'F17:J17');fmt(b,'C23:C32',n);fmt(b,'D23:J32',pct);
note(b,33,'El peso relativo se calcula elevando el ingreso de cada grupo, dividido entre el menor ingreso, al exponente de Supuestos E17. Cada cuota es su peso dividido entre la suma de los diez pesos.',light,44);
note(b,34,'Se supone el mismo tamaño medio de hogar en los diez grupos y la misma distribución para energía y potencia en hora pico. La ENCOVI aporta ingresos. La demanda por grupo es simulada.',gold,45);
note(b,35,'UCAB, ENCOVI 2025. Ingresos mensuales por persona y decil recogidos en la lámina 29, a partir de Venezuela Cómo Vamos.',white,30);
cell(b,'B36:J36','https://www.venezuelacomovamos.org/analisis/encovi-pobreza-y-condiciones-de-vida-20142025',white,blue,10);
init(a,'Ahorro de los hogares que reciben medidor','Venezuela, 2027–2031. Cada barra mide cuántos MW se evitarían al cierre del año frente al mismo año sin el programa. Las barras no se suman.',[84,120,147,134,139,129,99,130,127],43);
head(a,5,['Año','Pico sin plan (MW)','Hogares con nuevo medidor, acumulados','Consumo residencial cubierto','Pico residencial (MW)','Pico del grupo cubierto (MW)','Ahorro del grupo','MW liberados al cierre','Pico con plan (MW)']);body(a,6,10);
for(let i=0;i<5;i++){
 let j=6+i,u=21+i,L=letters[i];
 let ar=['Supuestos!B'+u,'Supuestos!C'+u,'Supuestos!G'+u,'Cobertura!'+L+'17','C'+j+'*Supuestos!$E$15','F'+j+'*E'+j,'Supuestos!$E$16','G'+j+'*H'+j,'C'+j+'-I'+j];
 ar.forEach((z,k)=>f(a,'BCDEFGHIJ'[k]+j,z));
}
fmt(a,'C6:D10',n);fmt(a,'E6:E10',pct);fmt(a,'F6:G10',dec);fmt(a,'H6:H10',k);fmt(a,'I6:J10',n);emp(a,'I6:I10');
cell(a,'G12:J12','Cómo se obtiene la primera barra',teal,white,12,true,'left',33);
let details=[['Demanda nacional sin el programa','C6',n+' "MW"'],['Parte residencial del pico','Supuestos!E15',k],['Demanda residencial','F6',dec+' "MW"'],['Cuota del grupo atendido','E6','0.0000%'],['Potencia del grupo atendido','G6','#,##0.00" MW"'],['Reducción al pagar por kWh','H6',k],['Potencia que se libera','I6','#,##0.000" MW"']];
details.forEach(([label,z,code],i)=>{let j=i+13;cell(a,'G'+j+':I'+j,label,i===6?mint:light,navy,11,i===6,'left',30);cell(a,'J'+j,null,i===6?mint:white,teal,11,true,'center',30);f(a,'J'+j,z);fmt(a,'J'+j,code)});
cell(a,'G20:J21','El grupo cubierto representa una mayor parte del consumo que de los hogares porque el programa empieza por quienes más consumen.',light,gray,10,false,'left',31);
bar(a,23,'Cuánto aporta cada año y por qué cambia el ahorro');
head(a,24,['Año','Medidores nuevos','MW de hogares de años previos','MW de nuevos hogares','Cambio por crecimiento (MW)','Cambio total anual (MW)','MW al cierre','Base residencial (MW)','Diferencia redondeada (MW)']);body(a,25,29);
for(let i=0;i<5;i++){let j=i+25,k=i+6,u=i+21;let ar=['B'+k,'Supuestos!F'+u,i?'F'+k+'*E'+(k-1)+'*H'+k:'0','I'+k+'-D'+j,i?'D'+j+'-I'+(k-1):'0','E'+j+'+F'+j,'I'+k,'Supuestos!D'+u,'ROUND(H'+j+',0)-I'+j];ar.forEach((z,l)=>f(a,'BCDEFGHIJ'[l]+j,z))}
fmt(a,'C25:C29',n);fmt(a,'D25:G29',dec);fmt(a,'H25:J29',n);emp(a,'H25:H29');
note(a,30,'Una vez cubierta la meta, crece la demanda que esos mismos hogares tendrían sin el programa. Por eso siguen aumentando los MW evitados aunque ya no se instalen equipos.',light,42);
bar(a,32,'Qué cambia si los hogares sin medidor consumen como el promedio nacional');
note(a,33,'En este escenario, los hogares sin medidor tienen la misma mezcla de ingresos que el país. Dentro de ese grupo también se atiende primero a los de mayor consumo. Se mantiene el mismo ahorro por hogar.',gold,44);
head(a,34,['Año','Población objetivo cubierta','Cuota de consumo dentro del grupo','Cuota del consumo residencial','Pico residencial (MW)','Ahorro del grupo','MW evitados','MW de la hipótesis prioritaria','Diferencia (MW)']);body(a,35,39);
for(let i=0;i<5;i++){
 let j=35+i,k=6+i;
 let ar=['B'+k,'IF(Supuestos!$E$8=0,0,D'+k+'/Supuestos!$E$8)','Cobertura!'+letters[i]+'50','D'+j+'*Supuestos!$E$7','F'+k,'H'+k,'E'+j+'*F'+j+'*G'+j,'I'+k,'I'+j+'-H'+j];ar.forEach((z,l)=>f(a,'BCDEFGHIJ'[l]+j,z))
}
fmt(a,'C35:E39',pct);fmt(a,'F35:F39',dec);fmt(a,'G35:G39',k);fmt(a,'H35:J39',n);emp(a,'H35:H39');
note(a,40,'La lámina 30 supone que los hogares de mayor consumo coinciden con los que necesitan medidor. La diferencia entre escenarios muestra por qué conviene medir el consumo de partida en el piloto.',light,44);
note(a,41,'Para probar otras cifras, modifica las celdas azules de Supuestos y Cobertura. Las barras originales quedan fijas para comparar. La reducción de potencia en MW no determina por sí sola la energía anual ahorrada en MWh.',white,46);
bar(b,38,'Escenario alternativo con una mezcla de ingresos representativa');
head(b,39,['Orden','Hogares sin medidor por grupo','Cuota del grupo','Cobertura al inicio del grupo','2027','2028','2029','2030','2031']);body(b,40,49);
for(let j=40;j<50;j++){
 f(b,'B'+j,'B'+(j-33));f(b,'C'+j,'Supuestos!$E$8/10');f(b,'D'+j,'E'+(j-33));f(b,'E'+j,'(B'+j+'-1)/10');
 for(let i=0;i<5;i++)f(b,letters[i]+j,'$D'+j+'*MAX(0,MIN(1,(Ahorro!$C$'+(35+i)+'-$E'+j+')*10))')
}
fmt(b,'C40:C49',n);fmt(b,'D40:J49',pct);cell(b,'B50:E50','Consumo cubierto dentro del grupo sin medidor',mint,teal,11,true,'left',32);
for(let L of letters)f(b,L+50,'SUM('+L+'40:'+L+'49)');emp(b,'F50:J50');fmt(b,'F50:J50',pct);
note(b,51,'Cada columna suma la cuota del consumo cubierta dentro de los hogares sin medidor. Para obtener su peso nacional residencial, se multiplica por la fracción de hogares que necesitaban medidor al inicio.',light,44);
w.recalculate();
const eq=(sh,ref,q)=>{let x=r(sh,ref).values[0][0];if(typeof x!=='number'||Math.abs(q-x)>0.00001)throw Error(sh.name+' '+ref+' got '+x+' expected '+q)};
const co=[{"year":2027,"k":2,"share":0.3729149556795638,"tot":951.9959446065744,"old":0,"annual":0.030581509810771033,"low":856.796350145917,"rep":791.8028867133485,"constant":922.9645153069204,"one":951.9959446065744},{"year":2028,"k":4,"share":0.6203285635374961,"tot":1634.3176334958873,"old":982.4817422333788,"annual":0.07541171764338755,"low":1470.8858701462987,"rep":1257.4339658635338,"constant":1535.313194755303,"one":651.8358912625084},{"year":2029,"k":4.5,"share":0.6737584536461185,"tot":1836.7329204846835,"old":1691.0776970595682,"annual":0.10006195760738291,"low":1653.0596284362152,"rep":1363.05,"constant":1667.5521727741432,"one":145.6552234251156},{"year":2030,"k":4.5,"share":0.6737584536461185,"tot":1894.3392682714268,"old":1894.3392682714268,"annual":0.10106376804692135,"low":1704.9053414442842,"rep":1405.8,"constant":1667.5521727741432,"one":0},{"year":2031,"k":4.5,"share":0.6737584536461185,"tot":1957.908378372938,"old":1957.908378372938,"annual":0.10106376804692135,"low":1762.1175405356441,"rep":1452.975,"constant":1667.5521727741432,"one":0}];
function check(){for(let [i,g] of co.entries()){eq(a,'I'+(6+i),g.tot);eq(a,'J'+(25+i),0);eq(a,'H'+(35+i),g.rep);eq(b,letters[i]+'17',g.share);eq(a,'E'+(25+i),g.one)}}
check();
v(s,'E16',0);w.recalculate();eq(a,'I10',0);v(s,'E16',.3);v(s,'E15',.45);w.recalculate();eq(a,'I10',co[4].low);v(s,'E15',.5);v(s,'E7',0);w.recalculate();eq(a,'I10',0);eq(a,'H39',0);v(s,'E7',.5);v(s,'E17',0);w.recalculate();eq(a,'I10',co[4].rep);v(s,'E17',.5);v(s,'E9',1000);w.recalculate();eq(a,'D6',1000000);v(s,'E9',2000);w.recalculate();check();
const c=a.charts.add('bar',[r(a,'B5:B10'),r(a,'I5:I10')]);c.setPosition('B12','F21');c.barOptions.direction='column';c.barOptions.grouping='clustered';c.barOptions.gapWidth=65;c.title='Potencia liberada al cierre de cada año (MW)';c.titleTextStyle.fontSize=15;c.hasLegend=false;c.series.items[0].fill=teal;c.xAxis={axisType:'textAxis',textStyle:{fontSize:12}};c.yAxis={min:0,numberFormatCode:'#,##0',numberFormatSourceLinked:false,textStyle:{fontSize:11}};c.dataLabels={showValue:true,position:'outEnd',numberFormatCode:'#,##0',textStyle:{fontSize:12,bold:true,fill:navy}};
console.log(JSON.stringify(r(a,'B6:J10').values));console.log((await w.inspect({kind:'formula',sheetId:'Ahorro',range:'E6:J6',maxChars:500})).ndjson);
init(t,'Lámina 30   •   Reducción de la demanda por sector','Reducción estimada en la hora pico de cada año, en MW. Los hogares se incorporan por etapas. El comercio y las instituciones participan desde 2027.',[82,115,114,123,123,112,141,113,122],38);
head(t,5,['Año','Demanda inicial (MW)','Residencial (MW)','Comercial (MW)','Institucional (MW)','Industrial (MW)','Total liberado (MW)','Reducción nacional','Pico final (MW)']);body(t,6,10);
bar(t,23,'Participación en la demanda máxima y ahorro por sector');
head(t,24,['Año','Cuota de hogares','Cuota comercial','Cuota institucional','Cuota industrial','Ahorro comercial','Ahorro institucional','Ahorro industrial','Suma de cuotas']);body(t,25,29);
for(let i=0;i<5;i++){
 let j=6+i,z=25+i;
 f(t,'B'+z,'B'+j);f(t,'C'+z,'Supuestos!$E$15');
 for(let [l,x] of [['D',.25],['E',.10],['F',.15],['G',.10],['H',.10],['I',0]]){if(!i)v(t,l+z,x);else f(t,l+z,l+'$25')}
 f(t,'J'+z,'SUM(C'+z+':F'+z+')');
 let arr=['Ahorro!B'+j,'Ahorro!C'+j,'Balance!J'+(19+i),'C'+j+'*D'+z+'*G'+z,'C'+j+'*E'+z+'*H'+z,'C'+j+'*F'+z+'*I'+z,'SUM(D'+j+':G'+j+')','IF(C'+j+'=0,0,H'+j+'/C'+j+')','C'+j+'-H'+j];
 arr.forEach((u,l)=>f(t,'BCDEFGHIJ'[l]+j,u))
}
fmt(t,'C6:G10','#,##0.00');fmt(t,'H6:H10',n);fmt(t,'I6:I10',pct);fmt(t,'J6:J10',n);emp(t,'H6:H10');
fmt(t,'C25:J29',k);input(t,'D25:H25');validate(t,'D25:H25',0,1);
r(t,'J25:J29').conditionalFormats.addCustom('ABS(J25-1)>0.000001',{fill:'#FFE2D6',font:{color:'#892D16',bold:true}});
note(t,30,'Las celdas azules de 2027 se aplican a los cinco años. El 10 % recae sobre la demanda de cada sector en ese año. No se acumula de un año al siguiente.',light,40);
note(t,31,'Se mide el consumo industrial y se mantiene intacta su demanda. Los medidores y el personal del programa residencial se calculan por separado.',light,36);
note(t,32,'La lámina 23 aporta proporciones de consumo energético. Para simular la hora pico se supone la misma distribución. Si las cuotas suman menos del 100 %, el resto queda sin ahorro asignado. Una suma superior al 100 % requiere corregir las cuotas.',gold,50);
bar(t,34,'Cómo se obtiene el total');
note(t,35,'El ahorro residencial combina el de los hogares con medidor al inicio del plan y el de quienes reciben uno después. La hoja Balance separa ambos aportes y la hoja Ahorro detalla las nuevas instalaciones.',white,42);
note(t,36,'Comercio e instituciones. Para cada sector, multiplica el pico nacional por su cuota y después por su tasa de ahorro. Los MW liberados de los tres sectores se suman antes de redondear.',light,42);
note(t,37,'Fuentes y supuestos. Participaciones de la lámina 23 y demanda de la lámina 9. Luis Vizcaya propone las tasas de reducción. Los resultados dependen de que el ahorro ocurra en la hora pico.',white,42);
cell(t,'H12:J12','Aporte en el primer año',teal,white,11,true,'left',31);
for(let [ix,[label,formula,mask]] of [['Hogares','D6',dec],['Comercio','E6',dec],['Instituciones','F6',dec],['Industria','G6',dec],['Total en MW','H6',n],['Ahorro no residencial','SUM(E6:G6)/MAX(1,C6)','0.0%']].entries()){
 let row=13+ix;cell(t,'H'+row+':I'+row,label,ix===4?mint:light,navy,11,ix===4,'left',30);
 cell(t,'J'+row,null,ix===4?mint:white,teal,11,true,'center',30);f(t,'J'+row,formula);fmt(t,'J'+row,mask);
}
cell(t,'H19:J21','El porcentaje no residencial se expresa sobre el pico nacional. Se registra el consumo de la industria sin atribuirle ahorro.',light,gray,10,false,'left',28);
init(bal,'Balance de potencia en hora pico, 2027–2031','Láminas 30, 37 y 38. Compara el plan de generación por sí solo con el mismo plan acompañado de medición y tarifas. Potencia en MW.',[84,120,127,135,120,116,110,114,139],51);
head(bal,5,['Año','Demanda sin ahorro','Generación disponible','Déficit solo con generación','Ahorro total','Demanda final','Déficit final','Margen final','Ahorro en hogares ya medidos¹']);body(bal,6,10);
bar(bal,12,'Parámetros del escenario   •   Modifica las celdas azules para probar otras cifras');
for(let [j,z,y,nm] of [[13,'Ahorro en hogares ya medidos',0.25,'Se aplica desde 2027 a los hogares que tenían medidor al inicio del plan.'],[14,'Su cuota del consumo residencial',null,'La cuota depende del orden de instalación. Ver el cálculo por grupo al pie.'],[15,'Generación disponible inicial (MW)',13000,'Potencia nacional disponible en la hora pico antes de aplicar el plan.']]){
cell(bal,'B'+j+':D'+j,z,light,navy,11,true,'left',32);cell(bal,'E'+j,y,mint,teal,11,true,'center',32);cell(bal,'F'+j+':J'+j,nm,light,gray,10,false,'left',32)}
f(bal,'E14','SUM(J30:J39)');fmt(bal,'E13:E14',pct);fmt(bal,'E15',n);input(bal,'E13');input(bal,'E15');validate(bal,'E13',0,1);validate(bal,'E15',0,1e6);
bar(bal,17,'Generación disponible y ahorro residencial por grupo (MW)');
head(bal,18,['Año','Capacidad al inicio','Recuperación bruta','Pérdidas de capacidad','Recuperación neta','Capacidad nueva','Disponible al cierre','Ahorro con nuevos medidores','Ahorro residencial total']);body(bal,19,23);
for(let i=0;i<5;i++){
 let j=i+6,u=i+19;
 for(let [l,g] of Object.entries({B:'Ahorro!B'+j,C:'Ahorro!C'+j,D:'H'+u,E:'MAX(0,C'+j+'-D'+j+')',F:'Sectores!H'+j,G:'C'+j+'-F'+j,H:'MAX(0,G'+j+'-D'+j+')',I:'MAX(0,D'+j+'-G'+j+')',J:'C'+j+'*Supuestos!$E$15*$E$14*$E$13'}))f(bal,l+j,g);
 v(bal,'D'+u,i<2?700:0);v(bal,'E'+u,i<2?200:0);v(bal,'G'+u,i<2?0:1000);
 for(let [l,g] of Object.entries({B:'B'+j,C:i?'H'+(u-1):'$E$15',F:'D'+u+'-E'+u,H:'C'+u+'+F'+u+'+G'+u,I:'Ahorro!I'+j,J:'I'+u+'+J'+j}))f(bal,l+u,g)
}
fmt(bal,'C6:J10',n);fmt(bal,'C19:J23',n);emp(bal,'H6:I10');emp(bal,'H19:H23');input(bal,'D19:E23');input(bal,'G19:G23');validate(bal,'D19:E23',0,1e6);validate(bal,'G19:G23',0,1e6);
note(bal,24,'Los 700 MW recuperados y los 200 MW perdidos ilustran un saldo neto de 500 MW en cada uno de los dos primeros años. Desde 2029 se incorporan 1.000 MW nuevos cada año.',light,39);
note(bal,25,'¹ El ahorro en hogares ya medidos está incluido en el ahorro total. Para los hogares que reciben medidor durante el programa se usa la tasa de Supuestos E16. Cada hogar pertenece a un solo grupo.',white,40);
note(bal,26,'Un margen positivo indica que la generación supera la demanda nacional. Todavía habría que considerar las reservas, las fallas y los límites de transmisión para evaluar los cortes.',gold,42);
bar(bal,28,'¿Cuánto consumían los hogares que ya tenían medidor?');
for(let [x,txt] of [['B29:C29','Grupo por ingreso'],['D29:E29','Cuota del consumo residencial'],['F29:G29','Hogares del grupo ya medidos'],['H29:I29','Hogares del grupo sin medir'],['J29','Aporte de los ya medidos']])cell(bal,x,txt,navy,white,10,true,'center',42);
body(bal,30,39);
for(let i=0;i<10;i++){let j=i+30,h=i+7;for(let l of ['B','D','F','H'])r(bal,l+j+':'+String.fromCharCode(l.charCodeAt(0)+1)+j).merge();f(bal,'B'+j,'Cobertura!B'+h);f(bal,'D'+j,'Cobertura!E'+h);f(bal,'H'+j,'MAX(0,MIN(1,Supuestos!$E$7*10-(B'+j+'-1)))');f(bal,'F'+j,'1-H'+j);f(bal,'J'+j,'D'+j+'*F'+j)}
fmt(bal,'D30:J39',pct);emp(bal,'J30:J39');
note(bal,40,'El grupo 1 es el de mayor ingreso. El escenario supone que el consumo aumenta con el ingreso y que los hogares sin medidor son los de mayor consumo. La distribución es una simulación.',light,40);
bar(bal,42,'Lámina 37   •   Aporte de cada medida en la hora pico (MW)');
head(bal,43,['Año','Nuevos medidores y cobro por kWh','Ajuste de tarifa residencial','Comercios e instituciones','Ahorro total','Generación adicional','Aporte conjunto','Déficit sin plan','Saldo al aplicar el plan']);body(bal,44,48);
for(let i=0;i<5;i++){
 let j=44+i,u=6+i,g=19+i;
 for(let [k,expr] of Object.entries({B:'B'+u,C:'I'+g,D:'J'+u,E:'Sectores!E'+u+'+Sectores!F'+u,F:'SUM(C'+j+':E'+j+')+Sectores!G'+u,G:'D'+u+'-$E$15',H:'F'+j+'+G'+j,I:'MAX(0,C'+u+'-$E$15)',J:'$E$15+H'+j+'-C'+u}))f(bal,k+j,expr);
}
fmt(bal,'C44:J48','#,##0;[Red](#,##0);0');emp(bal,'F44:F48');emp(bal,'H44:H48');
note(bal,49,'La generación adicional incluye la recuperación neta y las nuevas plantas desde el inicio del plan. El aporte conjunto suma esa potencia al ahorro de cada año. La industria se mide sin asignarle ahorro.',light,42);
note(bal,50,'Un saldo negativo indica déficit y uno positivo indica margen. Los cálculos usan valores sin redondear. El ahorro de comercios e instituciones se presenta aparte del residencial.',white,38);
w.recalculate();
for(let i=0;i<5;i++){let u=6+i,j=44+i;eq(bal,'F'+j,r(bal,'F'+u).values[0][0]);eq(bal,'J'+j,r(bal,'I'+u).values[0][0]-r(bal,'H'+u).values[0][0])}
const expected=[[2027,17019,1646.034054281163,425.475,170.19,2241.699054281163,14777.300945718836,1277.3009457188364,0,13500],[2028,17564,2350.5809485158343,439.1,175.64000000000001,2965.320948515834,14598.679051484167,598.6790514841668,0,14000],[2029,18174,2577.8721534141137,454.35,181.74,3213.962153414114,14960.037846585887,0,39.9621534141138,15000],[2030,18744,2658.7232113785712,468.6,187.44,3314.763211378571,15429.236788621429,0,570.7632113785712,16000],[2031,19373,2747.9430630621564,484.32500000000005,193.73000000000002,3425.9980630621567,15947.001936937842,0,1052.9980630621567,17000]];
function combined(){expected.forEach(([yr,pk,dom,com,inst,tot,after],i)=>{let j=6+i;for(let [l,y] of [['D',dom],['E',com],['F',inst],['G',0],['H',tot],['J',after]])eq(t,l+j,y)})}
combined();v(bal,'E13',0);v(t,'G25',0);v(t,'H25',0);w.recalculate();eq(t,'H6',co[0].tot);eq(t,'H10',co[4].tot);v(t,'G25',.1);v(t,'H25',.1);v(bal,'E13',.25);w.recalculate();combined();expected.forEach((y,i)=>{for(let [k,l] of [[9,'D'],[5,'F'],[6,'G'],[7,'H'],[8,'I']])eq(bal,l+(6+i),y[k])});
const cs=t.charts.add('bar',[r(t,'B5:B10'),r(t,'H5:H10')]);cs.setPosition('B12','G21');cs.barOptions.direction='column';cs.barOptions.grouping='clustered';cs.barOptions.gapWidth=65;cs.title='Reducción total de la demanda pico (MW)';cs.titleTextStyle.fontSize=15;cs.hasLegend=false;cs.series.items[0].fill=teal;cs.xAxis={axisType:'textAxis',textStyle:{fontSize:12}};cs.yAxis={min:0,numberFormatCode:'#,##0',numberFormatSourceLinked:false,textStyle:{fontSize:11}};cs.dataLabels={showValue:true,position:'outEnd',numberFormatCode:'#,##0',textStyle:{fontSize:12,bold:true,fill:navy}};
for(let [sh,rg,name] of [[bal,'A1:K40','balance'],[bal,'A42:K50','aportes'],[t,'A1:K37','sectores'],[a,'A1:K22','ahorro'],[a,'A23:K41','sens'],[b,'A1:K36','cobertura'],[b,'A38:K51','alt'],[s,'A1:K36','supuestos']]){
 let img=await w.render({sheetName:sh.name,range:rg,scale:0.86,format:'png'});await fs.writeFile('./l26-'+name+'.png',new Uint8Array(await img.arrayBuffer()))
}
await(await SpreadsheetFile.exportXlsx(w)).save('./sen-balance-40.xlsx');console.log('OK')

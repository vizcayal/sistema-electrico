"""Genera la comparación de 2024 desde la descarga WDI del proyecto."""
import csv, json
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
base=Path(__file__).resolve().parent
meta,rows=json.loads((base/'consumo-banco-mundial.json').read_text(encoding='utf-8-sig'))
names={'CHL':'Chile','URY':'Uruguay','BRA':'Brasil','PRY':'Paraguay','ARG':'Argentina',
       'MEX':'México','VEN':'Venezuela','CRI':'Costa Rica','PER':'Perú','COL':'Colombia',
       'ECU':'Ecuador','BOL':'Bolivia','LCN':'América Latina y el Caribe'}
values={r['countryiso3code']:r['value'] for r in rows if r['countryiso3code'] in names and r['date']=='2024' and r['indicator']['id']=='EG.USE.ELEC.KH.PC'}
assert values.keys()==names.keys() and all(v>0 for v in values.values())
order=sorted(values,key=values.get,reverse=True)
with (base/'consumo-regional-2024.csv').open('w',encoding='utf-8-sig',newline='') as f:
    out=csv.writer(f)
    out.writerow(['codigo','pais_o_region','anio','kWh_por_habitante','fuente','actualizacion'])
    for c in order: out.writerow([c,names[c],2024,values[c],'WDI EG.USE.ELEC.KH.PC',meta['lastupdated']])
print([(c,round(values[c],1),round((values['VEN']/values[c]-1)*100,1)) for c in order])
im=Image.new('RGB',(1920,1080),'white')
d=ImageDraw.Draw(im)
ink='#102F46'; green='#00716F'; muted='#435D70'
def label(x,y,t,size,color=ink,b=False,anchor='lm'):
    try: font=ImageFont.truetype('segoeuib.ttf' if b else 'segoeui.ttf',size)
    except OSError: font=ImageFont.truetype('DejaVuSans-Bold.ttf' if b else 'DejaVuSans.ttf',size)
    d.text((x,y),t,font=font,fill=color,anchor=anchor)
def num(v):return f'{v:,.0f}'.replace(',','.')
label(92,60,'CONSUMO ELÉCTRICO    /    PAÍSES SELECCIONADOS    /    2024',28,green,True)
label(90,136,'Venezuela se acerca al promedio regional',61,ink,True)
label(94,212,'Consumo anual de todos los sectores, en kWh por habitante',35,muted)
for i,c in enumerate(order):
    y=286+51*i
    x=515
    end=x+round(values[c]*0.258)
    col=green if c=='VEN' else ink if c=='LCN' else '#99B5C7'
    if c=='VEN':d.rectangle((78,y-25,1820,y+25),fill='#E5F5F2')
    label(490,y,names[c],30,green if c=='VEN' else ink,c in ['LCN','VEN'],'rm')
    d.rectangle((x,y-14,end,y+14),fill=col)
    label(end+18,y,num(values[c]),30,green if c=='VEN' else ink,True)
d.line((90,955,1820,955),fill='#C8D6DE',width=2)
label(90,990,'Fuente: Banco Mundial, Indicadores del Desarrollo Mundial, EG.USE.ELEC.KH.PC. Datos de la Agencia Internacional de la Energía.',24,muted)
label(90,1030,'El promedio regional incluye a América Latina y el Caribe. El consumo por habitante incluye industria, comercio y hogares.',25,muted)
im.save(base/'consumo-regional-2024.png')

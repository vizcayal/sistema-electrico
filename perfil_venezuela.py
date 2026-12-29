"""Genera perfiles horarios y una figura a partir del extracto VEN de DemandCast 2.0.0.
Dependencias: pandas y Pillow. Ver curvas-horarias.md para la extracción.
"""
from pathlib import Path
import pandas as pd
from PIL import Image, ImageFont, ImageDraw

base = Path(__file__).resolve().parent
serie = pd.read_csv(base/'serie-ven.csv',parse_dates=['inicio']).set_index('inicio').mw
assert serie.index.equals(pd.date_range('2024-01-01',periods=8784,freq='h'))
assert serie.notna().all() and serie.gt(0).all()
perfil = serie.groupby(serie.index.hour).mean()
dia = serie.idxmax().date()
pico = serie[serie.index.date==dia].to_numpy()
maximos = serie.groupby(serie.index.date).idxmax().dt.hour
horas = [f'{h:02d}:00' for h in range(24)]
tabla = pd.DataFrame({'inicio_VET':horas,'media_2024_MW':perfil.values,
                      'media_lunes_a_viernes_MW':serie[serie.index.weekday<5].groupby(lambda t:t.hour).mean().values,
                      'media_sabado_domingo_MW':serie[serie.index.weekday>=5].groupby(lambda t:t.hour).mean().values,
                      f'dia_{dia}_MW':pico,'dias_con_maximo_en_intervalo':maximos.value_counts().reindex(range(24),fill_value=0).values})
assert tabla.dias_con_maximo_en_intervalo.sum()==366
tabla.to_csv(base/'perfiles-24h.csv',index=False,float_format='%.3f')
print(dia, maximos.isin([14,15]).sum(), perfil.idxmax(), perfil.idxmin())

# Cada escalón corresponde a un intervalo de una hora, comenzando en la hora indicada.
im=Image.new('RGB',(1920,1080),'white')
d=ImageDraw.Draw(im)
ink='#122D44'
muted='#445D71'
blue='#006F79'
orange='#B94C13'
def label(x,y,s,size=30,color=ink,bold=False,anchor='lm'):
    name='segoeuib.ttf' if bold else 'segoeui.ttf'
    try: font=ImageFont.truetype(name,size)
    except OSError: font=ImageFont.truetype('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf',size)
    d.text((x,y),s,font=font,fill=color,anchor=anchor)
def mw(a): return f'{a:,.0f}'.replace(',','.')
def X(h): return 182+68*h
def Y(v): return round(826-(v-6000)*0.074)
label(98,65,'VENEZUELA     /     2024     /     DEMANDA MODELADA',29,blue,True)
label(94,142,'La demanda alcanza su máximo por la tarde',62,ink,True)
label(98,220,f'El máximo diario cayó entre las 14:00 y las 16:00 en {maximos.isin([14,15]).sum()} de los {len(maximos)} días del modelo.',35,muted)
d.rectangle((X(14),278,X(16),Y(6000)),'#E4F3F0')
for v in range(6000,13001,1000):
    d.line((X(0),Y(v),X(24),Y(v)),fill='#CFDADF',width=2)
    label(155,Y(v),mw(v),27,muted,anchor='rm')
label(155,272,'MW',24,muted,True,anchor='rm')
for h in range(0,25,2):
    label(X(h),862,f'{h:02d}:00',26,ink,h in (14,16),'mm')
for data,c,caption in [(pico,orange,'25 de marzo'),(perfil,blue,'Promedio anual por hora')]:
    points=[(X(k),Y(v)) for h,v in enumerate(data) for k in (h,h+1)]
    d.line(points,c,7,joint='curve')
    h=max(range(24),key=lambda i:data[i])
    x,y=X(h+.5),Y(data[h])
    d.ellipse((x-9,y-9,x+9,y+9),fill=c)
    if c==blue:
        label(X(7),y-18,caption,29,c,True,'rm')
        label(X(7),y+20,mw(data[h])+' MW',29,c,True,'rm')
    else:
        label(X(16)+20,y-14,caption+'    '+mw(data[h])+' MW',29,c,True)
label(1814,912,'Hora local de Venezuela (UTC−4)',25,muted,False,'rm')
d.line((98,950,1820,950),fill='#BBCAD2',width=2)
label(98,989,'Fuente: E. Antonini, V. P. Goli y K. Steijn, DemandCast 2.0.0, DOI 10.5281/zenodo.23924756. Serie VEN, 8.784 horas.',25,muted)
label(98,1032,'El 25 de marzo tuvo el mayor valor horario estimado del año. Las curvas son simulaciones y no miden carga racionada.',25,muted)
im.save(base/'curva-venezuela-2024.png')

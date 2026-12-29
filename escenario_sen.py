"""Balance horario nacional simplificado. Ejecutar con Python, pandas y Pillow."""
from pathlib import Path
import pandas as pd
from PIL import Image, ImageDraw, ImageFont

base = Path(__file__).resolve().parent
PICO, DISP = 16500, 13000
s = pd.read_csv(base/'serie-ven.csv',parse_dates=['inicio']).set_index('inicio').mw
assert s.index.equals(pd.date_range('2024-01-01',periods=8784,freq='h')) and s.gt(0).all()
formas = {'promedio': s.groupby(s.index.hour).mean(),
          'dia_maximo': s.loc[str(s.idxmax().date())].reset_index(drop=True)}
datos = pd.DataFrame({'inicio_VET':[f'{h:02}:00' for h in range(24)],'disponible_MW':DISP})
for nombre, forma in formas.items():
    demanda = PICO * (forma / forma.max())
    deficit = (demanda-DISP).clip(lower=0)
    atendida = demanda-deficit
    assert atendida.max()<=DISP and demanda.max()==PICO
    assert abs(demanda.sum()-atendida.sum()-deficit.sum()) < 1e-6
    for etiqueta, valores in [('demanda',demanda),('atendible',atendida),('deficit',deficit)]:
        datos[f'{nombre}_{etiqueta}_MW']=valores
    print(nombre,demanda.min(),demanda.sum(),atendida.sum(),deficit.sum(),
          deficit.sum()/demanda.sum(),deficit[deficit>0].index.tolist())
datos.to_csv(base/'balance-sen-24h.csv',index=False,float_format='%.4f')
curva = datos.promedio_demanda_MW
brecha = datos.promedio_deficit_MW
def num(x,n=0):
    return f'{x:,.{n}f}'.translate(str.maketrans(',.','.,'))

im=Image.new('RGB',(1920,1080),'white')
d=ImageDraw.Draw(im)
azul='#102F46'
verde='#00716F'
rojo='#B9411D'
gris='#465E72'
def texto(x,y,t,size,color=azul,bold=False,anchor='lm'):
    try: font=ImageFont.truetype('segoeuib.ttf' if bold else 'segoeui.ttf',size)
    except OSError: font=ImageFont.truetype('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf',size)
    d.text((x,y),t,font=font,fill=color,anchor=anchor)
def X(h): return 175+68*h
def Y(p): return round(825-p*0.030)
texto(90,58,'SISTEMA ELÉCTRICO NACIONAL     /     VENEZUELA     /     ESCENARIO SIMULADO',27,verde,True)
texto(88,133,f'En la hora de mayor demanda faltan {num(PICO-DISP)} MW',61,azul,True)
texto(90,210,f'Con {num(DISP)} MW disponibles todo el día, el déficit suma {num(brecha.sum()/1000,1)} GWh en {sum(brecha>0)} horas.',36,gris)
for p in range(0,18001,2000):
    d.line((X(0),Y(p),X(24),Y(p)),fill='#D4DFE4',width=2)
    texto(150,Y(p),num(p),26,gris,False,'rm')
texto(150,249,'MW',24,gris,True,'rm')
for h,p in enumerate(curva):
    if p>DISP: d.rectangle((X(h),Y(p),X(h+1),Y(DISP)),fill='#FFD6BA')
for x in range(X(0),X(24),28):
    d.line((x,Y(DISP),min(x+17,X(24)),Y(DISP)),azul,5)
d.line([(X(k),Y(p)) for h,p in enumerate(curva) for k in (h,h+1)],verde,7,joint='curve')
texto(X(0)+16,Y(DISP)-32,f'Disponibilidad   {num(DISP)} MW',28,azul,True)
texto(X(16)+24,Y(PICO)-14,f'Demanda   {num(PICO)} MW',29,verde,True)
texto(X(14),Y(14300),'Déficit',30,rojo,True,'mm')
for h in range(0,25,2):
    texto(X(h),863,f'{h:02d}:00',26,gris,False,'mm')
texto(X(24),915,'Hora de Venezuela (UTC−4)',25,gris,False,'rm')
d.line((90,950,1820,950),fill='#C8D6DE',width=2)
texto(90,988,f'Perfil horario medio de 2024 ajustado a {num(PICO)} MW. El área sombreada representa la energía que faltaría en este escenario.',26,gris)
texto(90,1030,'Fuente: Antonini, Goli y Steijn, DemandCast 2.0.0 (VEN), DOI 10.5281/zenodo.23924756. Supuestos de Luis Vizcaya.',25,gris)
im.save(base/'escenario-sen.png')

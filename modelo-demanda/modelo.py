"""Corre offline con Python 3, numpy y pandas. No descarga ni imputa observaciones."""
from pathlib import Path
import json
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent

def leer(nombre):
    return json.loads((ROOT / nombre).read_text(encoding="utf-8-sig"))

def banco(indicador):
    meta, filas = leer(indicador + ".json")
    assert meta["pages"] == 1 and all(f["countryiso3code"] == "VEN" for f in filas)
    return pd.Series({int(f["date"]):f["value"] for f in filas}).sort_index()

def historial():
    fmi = leer("fmi.json")["values"]["NGDP_RPCH"]["VEN"]
    d = pd.read_csv(ROOT/"picos.csv", index_col="anio").reindex(range(1990,2026))
    d["poblacion"] = banco("SP.POP.TOTL")
    d["pib_fmi_pct"] = pd.Series({int(k):v for k,v in fmi.items()})
    d["pib_bm_pct"] = banco("NY.GDP.MKTP.KD.ZG")
    d["kwh_hab"] = banco("EG.USE.ELEC.KH.PC")
    d["consumo_twh"] = d.kwh_hab * d.poblacion / 1e9
    return d

def muestra(d, fin, tipo="pc", objetivo="mw", pib="pib_fmi_pct"):
    # Las variaciones pertenecen al año final de cada par de observaciones.
    dy = np.log(d[objetivo]).diff()
    dn = np.log(d.poblacion).diff()
    dg = np.log1p(d[pib]/100)
    ajuste = dn if tipo=="pc" else dn*0
    x = pd.DataFrame({"constante":1., "pib":dg-ajuste})
    if tipo=="tendencia":
        x = x[["constante"]]
    z = pd.concat([dy,ajuste,x],axis=1).loc[1991:fin]
    if z.isna().any().any():
        raise ValueError("La muestra requiere observaciones consecutivas")
    return z.iloc[:,0].to_numpy(), z.iloc[:,1].to_numpy(), z.iloc[:,2:].to_numpy()

def ajustar(y, offset, x):
    y = y-offset
    n,k = x.shape
    b = np.linalg.lstsq(x,y,rcond=None)[0]
    e = y-x@b
    a = np.linalg.inv(x.T@x)
    # Newey-West con un rezago, ponderación Bartlett y corrección n/(n-k).
    scores = x*e[:,None]
    lag = scores[1:].T@scores[:-1]
    v = n/(n-k)*a@(scores.T@scores + .5*(lag+lag.T))@a
    return dict(a=float(b[0]), b=float(b[1]) if k>1 else 0.,
                se_a=float(np.sqrt(v[0,0])),se_b=float(np.sqrt(v[1,1])) if k>1 else None,
                r2=float(1-e@e/np.sum((y-y.mean())**2)), n=n)

def validar(d, fin, tipo):
    y,offset,x=muestra(d,fin,tipo)
    pruebas=[]
    for h in [1,5]:
        for i in range(12,len(y)-h+1):
            b=np.linalg.lstsq(x[:i],y[:i]-offset[:i],rcond=None)[0]
            # Condicionado al PIB y población posteriores realmente registrados.
            cambio=(x[i:i+h]@b+offset[i:i+h]).sum()
            pred=d.loc[1990+i,"mw"]*np.exp(cambio)
            real=d.loc[1990+i+h,"mw"]
            pruebas.append([tipo,1990+i,h,real,pred,100*abs(pred/real-1)])
    return pruebas

def nivel(m, inicial, tasas, poblacion, pc=True):
    dn=np.log1p(poblacion/100) if pc else 0.
    g=np.log1p(np.array(tasas)/100)
    return inicial*np.exp(np.cumsum(dn+m["a"]+m["b"]*(g-dn)))

def main():
    d=historial()
    assert len(d.mw.dropna())==27 and d.mw.loc[2015]==18300
    d.to_csv(ROOT/"historia.csv",float_format="%.7f")
    tipos=["tendencia","agregado","pc"]
    pruebas=pd.DataFrame(sum([validar(d,2015,t) for t in tipos],[]),
        columns=["modelo","origen","horizonte","real_mw","modelo_mw","error_abs_pct"])
    pruebas.to_csv(ROOT/"validacion.csv",index=False,float_format="%.5f")
    errores=pruebas.groupby(["modelo","horizonte"]).error_abs_pct.mean().unstack()
    print("Errores absolutos porcentuales medios", errores.round(2),sep="\n")
    modelos={t:ajustar(*muestra(d,2015,t)) for t in tipos}
    modelos["pre2010"]=ajustar(*muestra(d,2009))
    modelos["hasta2016"]=ajustar(*muestra(d,2016))
    modelos["pib_bm"]=ajustar(*muestra(d,2015,pib="pib_bm_pct"))
    modelos["energia"]=ajustar(*muestra(d,2024,objetivo="consumo_twh"))
    resultados=pd.DataFrame(modelos).T
    resultados['mw_2031']=[nivel(m,16500,[5]*5,.4,t not in ('agregado','tendencia'))[-1]
                           if t!='energia' else None for t,m in modelos.items()]
    resultados.to_csv(ROOT/"estimaciones.csv",float_format="%.7f")
    print(resultados.round(4).to_string())
    out=[]
    escenarios={"PIB_3":[3]*5,"PIB_5":[5]*5,"PIB_8":[8]*5,
                "PIB_plan":[7.3,7.5,9.3,7,8.3],"pico_6.5_exogeno":[6.5]*5}
    for nombre,tasas in escenarios.items():
        externo=nombre=="pico_6.5_exogeno"
        niveles=16500*1.065**np.arange(1,6) if externo else nivel(modelos["pc"],16500,tasas,.4)
        for j,demand in enumerate(niveles):
            gap=max(0,demand-13000)
            out.append([nombre,2027+j,None if externo else tasas[j],None if externo else .4,
                        demand,13000,gap,100*gap/demand])
    tabla=pd.DataFrame(out,columns=["escenario","anio","pib_pct","poblacion_pct","pico_mw",
                                   "disponible_mw","faltante_mw","porcentaje_sin_cubrir"])
    assert np.allclose(tabla.faltante_mw,tabla.pico_mw-13000)
    print(tabla[tabla.escenario.eq('PIB_5')|tabla.anio.eq(2031)].round(2).to_string(index=False))
    tabla.to_csv(ROOT/"proyecciones.csv",index=False,float_format="%.5f")
    prefs=dict(modelos=modelos,errores=errores.to_dict('index'),escenarios=escenarios)
    html=(ROOT/"plantilla.html").read_text(encoding="utf-8").replace("/*DATOS*/",json.dumps(prefs,allow_nan=False))
    (ROOT/"demanda-2031.html").write_text(html,encoding="utf-8")

if __name__=="__main__":
    main()

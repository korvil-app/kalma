#!/usr/bin/env python3
"""K-ALMA graficos grafico-medidas: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-ALMA","categoria":"graficos","funcao":"grafico-medidas","resultado":"grafico-medidas: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))

#!/usr/bin/env python3
"""K-ALMA corpo medidas-corpo: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-ALMA","categoria":"corpo","funcao":"medidas-corpo","resultado":"medidas-corpo: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))

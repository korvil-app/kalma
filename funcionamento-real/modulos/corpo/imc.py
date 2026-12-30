#!/usr/bin/env python3
"""K-ALMA corpo imc: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-ALMA","categoria":"corpo","funcao":"imc","resultado":"imc: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))

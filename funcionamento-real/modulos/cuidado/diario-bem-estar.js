import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="diario-bem-estar",categoria="cuidado",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:cuidado:diario-bem-estar",[]);h.push(registro);salvar("kalma:cuidado:diario-bem-estar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"diario bem estar: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:cuidado:diario-bem-estar",[])}

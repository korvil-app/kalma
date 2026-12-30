import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="lembrete-cuidado",categoria="cuidado",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:cuidado:lembrete-cuidado",[]);h.push(registro);salvar("kalma:cuidado:lembrete-cuidado",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"lembrete cuidado: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:cuidado:lembrete-cuidado",[])}

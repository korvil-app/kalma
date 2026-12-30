import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="rotina-pele",categoria="cuidado",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:cuidado:rotina-pele",[]);h.push(registro);salvar("kalma:cuidado:rotina-pele",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"rotina pele: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:cuidado:rotina-pele",[])}

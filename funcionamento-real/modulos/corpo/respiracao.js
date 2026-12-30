import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="respiracao",categoria="corpo",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:corpo:respiracao",[]);h.push(registro);salvar("kalma:corpo:respiracao",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"respiracao: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:corpo:respiracao",[])}

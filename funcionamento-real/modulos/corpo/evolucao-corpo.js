import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="evolucao-corpo",categoria="corpo",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:corpo:evolucao-corpo",[]);h.push(registro);salvar("kalma:corpo:evolucao-corpo",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"evolucao corpo: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:corpo:evolucao-corpo",[])}

import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="medidas-corpo",categoria="corpo",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:corpo:medidas-corpo",[]);h.push(registro);salvar("kalma:corpo:medidas-corpo",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"medidas corpo: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:corpo:medidas-corpo",[])}

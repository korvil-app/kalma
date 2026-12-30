import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="registrar-agua",categoria="saude",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:saude:registrar-agua",[]);h.push(registro);salvar("kalma:saude:registrar-agua",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"registrar agua: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:saude:registrar-agua",[])}

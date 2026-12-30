import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="registrar-pressao",categoria="saude",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:saude:registrar-pressao",[]);h.push(registro);salvar("kalma:saude:registrar-pressao",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"registrar pressao: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:saude:registrar-pressao",[])}

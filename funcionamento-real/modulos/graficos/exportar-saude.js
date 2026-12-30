import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="exportar-saude",categoria="graficos",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:graficos:exportar-saude",[]);h.push(registro);salvar("kalma:graficos:exportar-saude",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"exportar saude: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:graficos:exportar-saude",[])}

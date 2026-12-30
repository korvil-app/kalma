import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="grafico-peso",categoria="graficos",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:graficos:grafico-peso",[]);h.push(registro);salvar("kalma:graficos:grafico-peso",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"grafico peso: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:graficos:grafico-peso",[])}

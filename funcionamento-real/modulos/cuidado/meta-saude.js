import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="meta-saude",categoria="cuidado",dona="K-ALMA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kalma:cuidado:meta-saude",[]);h.push(registro);salvar("kalma:cuidado:meta-saude",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"meta saude: "+(texto||"pronto"),registro}}
export function historico(){return ler("kalma:cuidado:meta-saude",[])}

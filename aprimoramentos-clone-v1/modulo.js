
(function(root){'use strict';
const AVISO='Informacao geral de bem estar. Nao substitui profissional de saude, dermatologista ou medico.';
function montarRotina(o){o=o||{};const pele=o.tipoPele||'normal',obj=o.objetivo||'hidratacao',min=Math.max(3,Math.min(60,Number(o.minutos)||10));
 const base={manha:['limpeza suave','hidratante'],noite:['limpeza suave','hidratante']};
 if(pele==='oleosa'){base.manha.push('gel leve sem oleo');base.noite.push('gel leve sem oleo');}
 if(pele==='seca'){base.manha.push('creme mais denso');base.noite.push('creme mais denso');}
 if(pele==='sensivel'){base.manha.push('produto sem fragrancia');base.noite.push('produto sem fragrancia');}
 if(obj==='manchas')base.noite.push('ativo para manchas em noites alternadas, com teste em area pequena');
 if(obj==='acne')base.noite.push('ativo para acne em noites alternadas, sem misturar varios ativos');
 if(obj==='firmeza')base.noite.push('ativo noturno de renovacao em noites alternadas');
 base.manha.push('protetor solar');
 if(min<6)return{manha:base.manha,noite:base.noite.slice(0,3),minutos:min,aviso:AVISO,evento:'korvil:kalma-rotina'};
 return{manha:base.manha,noite:base.noite,minutos:min,extra:['agua ao longo do dia','pausa de tela antes de dormir'],aviso:AVISO,evento:'korvil:kalma-rotina'};}
function habitosSono(hora){const h=String(hora||'23:00');return{dormir:h,desligarTelas:'60 minutos antes de '+h,ritual:['luz baixa','banho morno ou alongamento leve','anotar o dia em 3 linhas'],metaHoras:'7 a 9 horas para a maioria dos adultos',aviso:AVISO,evento:'korvil:kalma-sono'};}
function registrarDia(registros,entrada){const lista=Array.isArray(registros)?registros.slice():[];lista.push({data:entrada.data||new Date().toISOString().slice(0,10),sonoHoras:Number(entrada.sonoHoras)||0,aguaCopos:Number(entrada.aguaCopos)||0,pele:entrada.pele||'',humor:entrada.humor||''});return lista;}
function resumoRegistro(r){r=r||[];if(!r.length)return{dias:0,mediaSono:0,mediaAgua:0};const s=r.reduce((a,x)=>a+(x.sonoHoras||0),0)/r.length,a=r.reduce((x,y)=>x+(y.aguaCopos||0),0)/r.length;return{dias:r.length,mediaSono:Math.round(s*100)/100,mediaAgua:Math.round(a*100)/100,aviso:AVISO};}
function lembretesLocais(rotina){return[{hora:'08:00',texto:'Rotina da manha K ALMA'},{hora:'21:30',texto:'Rotina da noite e preparar o sono'},{hora:'22:30',texto:'Diminuir telas'}];}
const api={AVISO,montarRotina,habitosSono,registrarDia,resumoRegistro,lembretesLocais};
root.KorvilKalma=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;})(typeof window!=='undefined'?window:globalThis);

// Cérebro do K-ALMA — foco: saúde, beleza e bem-estar
const FOCO = "saúde, beleza e bem-estar";
const COMANDOS = ["rotina de cuidados", "dica de saúde", "autocuidado"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};

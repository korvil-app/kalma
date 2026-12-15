// Biblioteca K-ALMA — funções reais e comandos combinados, sem duplicar nicho.
export const IA = {
  "repo": "kalma",
  "nome": "K-ALMA",
  "nicho": "Saúde & Bem-estar Holístico",
  "funcoes": [
    "Rotina de bem-estar personalizada",
    "Hábitos e acompanhamento diário",
    "Respiração e relaxamento com timer",
    "Diário de bem-estar",
    "Beleza e autocuidado",
    "Sono, água e movimento",
    "Conteúdos de saúde e bem-estar",
    "Lembretes de cuidado",
    "Perguntas frequentes de bem-estar",
    "Encaminhar para profissional quando precisar"
  ]
};
export function pedirPesquisa(assunto) { return { comando: "pesquisa-combinada", de: "kalma", nicho: "Saúde & Bem-estar Holístico", assunto }; }
export async function executar(comando, dados = {}, config = {}) {
  if (!config.endpoint) return { ok: false, motivo: "pronto para conectar: ligue o endpoint da IA/servidor", comando, dados };
  const r = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ia: "kalma", comando, dados }) });
  return { ok: r.ok, status: r.status, resultado: r.ok ? await r.json() : null };
}

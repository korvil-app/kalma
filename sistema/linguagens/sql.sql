-- K-ALMA em SQL — memória e registros do foco: saúde, beleza e bem-estar
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-ALMA',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-ALMA');
SELECT * FROM registros WHERE ia = 'K-ALMA';

import { connection } from './connection.js';

export async function listarAvaliacoesAnime() {
  const comando = `SELECT * FROM avaliacao_anime`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirAvaliacaoAnime(avaliacao) {
  const comando = `
    INSERT INTO avaliacao_anime (id_usuario, id_anime, comentario, nota, data_avaliacao)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    avaliacao.id_usuario,
    avaliacao.id_anime,
    avaliacao.comentario,
    avaliacao.nota,
    avaliacao.data_avaliacao
  ]);
  return info.insertId;
}

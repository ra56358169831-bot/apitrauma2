import { connection } from './connection.js';

export async function listarAnimes() {
  const comando = `
    SELECT * FROM anime
  `;

  let [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirAnime(anime) {
  const comando = `
    INSERT INTO anime (nome, ano_lancamento, studio)
    VALUES (?, ?, ?)
  `;

  let [info] = await connection.query(comando, [
    anime.nome,
    anime.ano_lancamento,
    anime.studio
  ]);

  return info.insertId;
}

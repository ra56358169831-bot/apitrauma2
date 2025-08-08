import { connection } from './connection.js';

export async function listarAnimeGenero() {
  const comando = `SELECT * FROM anime_genero`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirAnimeGenero(id_anime, id_genero) {
  const comando = `
    INSERT INTO anime_genero (id_anime, id_genero)
    VALUES (?, ?)
  `;
  const [info] = await connection.query(comando, [id_anime, id_genero]);
  return info.insertId;
}

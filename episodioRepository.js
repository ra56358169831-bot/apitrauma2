import { connection } from './connection.js';

export async function listarEpisodios() {
  const comando = `SELECT * FROM episodio`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirEpisodio(episodio) {
  const comando = `
    INSERT INTO episodio (id_anime, numero, titulo, duracao, data_exibicao)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    episodio.id_anime,
    episodio.numero,
    episodio.titulo,
    episodio.duracao,
    episodio.data_exibicao
  ]);
  return info.insertId;
}

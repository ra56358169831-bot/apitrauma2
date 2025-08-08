import { connection } from './connection.js';

export async function listarPersonagemDublador() {
  const comando = `SELECT * FROM personagem_dublador`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirPersonagemDublador(id_personagem, id_dublador, idioma) {
  const comando = `
    INSERT INTO personagem_dublador (id_personagem, id_dublador, idioma)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    id_personagem,
    id_dublador,
    idioma
  ]);
  return info.insertId;
}

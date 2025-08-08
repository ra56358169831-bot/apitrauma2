import { connection } from './connection.js';

export async function listarPersonagens() {
  const comando = `SELECT * FROM personagem`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirPersonagem(personagem) {
  const comando = `
    INSERT INTO personagem (nome, descricao, id_anime)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    personagem.nome,
    personagem.descricao,
    personagem.id_anime
  ]);
  return info.insertId;
}

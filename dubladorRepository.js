import { connection } from './connection.js';

export async function listarDubladores() {
  const comando = `SELECT * FROM dublador`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirDublador(dublador) {
  const comando = `
    INSERT INTO dublador (nome, nacionalidade, data_nascimento)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    dublador.nome,
    dublador.nacionalidade,
    dublador.data_nascimento
  ]);
  return info.insertId;
}

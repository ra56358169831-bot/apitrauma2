import { connection } from './connection.js';

export async function listarGeneros() {
  const comando = `SELECT * FROM genero`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirGenero(nome) {
  const comando = `INSERT INTO genero (nome) VALUES (?)`;
  const [info] = await connection.query(comando, [nome]);
  return info.insertId;
}

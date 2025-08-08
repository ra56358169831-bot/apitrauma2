import { connection } from './connection.js';

export async function listarListasUsuario() {
  const comando = `SELECT * FROM lista_usuario`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirNaLista(lista) {
  const comando = `
    INSERT INTO lista_usuario (id_usuario, id_anime, status, nota)
    VALUES (?, ?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    lista.id_usuario,
    lista.id_anime,
    lista.status,
    lista.nota
  ]);
  return info.insertId;
}

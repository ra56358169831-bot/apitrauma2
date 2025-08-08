import { connection } from './connection.js';

export async function listarUsuarios() {
  const comando = `SELECT * FROM usuario`;
  const [resposta] = await connection.query(comando);
  return resposta;
}

export async function inserirUsuario(usuario) {
  const comando = `
    INSERT INTO usuario (nome, email, senha)
    VALUES (?, ?, ?)
  `;
  const [info] = await connection.query(comando, [
    usuario.nome,
    usuario.email,
    usuario.senha
  ]);
  return info.insertId;
}

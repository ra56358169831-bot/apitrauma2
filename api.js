import express from 'express';
import { listarAnimes, inserirAnime } from './animeRepository.js';
import { listarGeneros, inserirGenero } from './generoRepository.js';
import { listarAnimeGenero, inserirAnimeGenero } from './animeGeneroRepository.js';
import { listarEpisodios, inserirEpisodio } from './episodioRepository.js';
import { listarPersonagens, inserirPersonagem } from './personagemRepository.js';
import { listarDubladores, inserirDublador } from './dubladorRepository.js';
import { listarPersonagemDublador, inserirPersonagemDublador } from './personagemDubladorRepository.js';
import { listarUsuarios, inserirUsuario } from './usuarioRepository.js';
import { listarListasUsuario, inserirNaLista } from './listaUsuarioRepository.js';
import { listarAvaliacoesAnime, inserirAvaliacaoAnime } from './avaliacaoAnimeRepository.js';

const api = express();
api.use(express.json());

// Animes
api.get('/anime', async (req, resp) => {
  const lista = await listarAnimes();
  resp.send(lista);
});
api.post('/anime', async (req, resp) => {
  const id = await inserirAnime(req.body);
  resp.send({ novoId: id });
});

// Generos
api.get('/genero', async (req, resp) => {
  const lista = await listarGeneros();
  resp.send(lista);
});
api.post('/genero', async (req, resp) => {
  const id = await inserirGenero(req.body.nome);
  resp.send({ novoId: id });
});

// Anime-Genero
api.get('/anime-genero', async (req, resp) => {
  const lista = await listarAnimeGenero();
  resp.send(lista);
});
api.post('/anime-genero', async (req, resp) => {
  const { id_anime, id_genero } = req.body;
  const id = await inserirAnimeGenero(id_anime, id_genero);
  resp.send({ novoId: id });
});

// Episodios
api.get('/episodio', async (req, resp) => {
  const lista = await listarEpisodios();
  resp.send(lista);
});
api.post('/episodio', async (req, resp) => {
  const id = await inserirEpisodio(req.body);
  resp.send({ novoId: id });
});

// Personagens
api.get('/personagem', async (req, resp) => {
  const lista = await listarPersonagens();
  resp.send(lista);
});
api.post('/personagem', async (req, resp) => {
  const id = await inserirPersonagem(req.body);
  resp.send({ novoId: id });
});

// Dubladores
api.get('/dublador', async (req, resp) => {
  const lista = await listarDubladores();
  resp.send(lista);
});
api.post('/dublador', async (req, resp) => {
  const id = await inserirDublador(req.body);
  resp.send({ novoId: id });
});

// Personagem-Dublador
api.get('/personagem-dublador', async (req, resp) => {
  const lista = await listarPersonagemDublador();
  resp.send(lista);
});
api.post('/personagem-dublador', async (req, resp) => {
  const { id_personagem, id_dublador, idioma } = req.body;
  const id = await inserirPersonagemDublador(id_personagem, id_dublador, idioma);
  resp.send({ novoId: id });
});

// Usuarios
api.get('/usuario', async (req, resp) => {
  const lista = await listarUsuarios();
  resp.send(lista);
});
api.post('/usuario', async (req, resp) => {
  const id = await inserirUsuario(req.body);
  resp.send({ novoId: id });
});

// Lista Usuario
api.get('/lista-usuario', async (req, resp) => {
  const lista = await listarListasUsuario();
  resp.send(lista);
});
api.post('/lista-usuario', async (req, resp) => {
  const id = await inserirNaLista(req.body);
  resp.send({ novoId: id });
});

// Avaliacao Anime
api.get('/avaliacao-anime', async (req, resp) => {
  const lista = await listarAvaliacoesAnime();
  resp.send(lista);
});
api.post('/avaliacao-anime', async (req, resp) => {
  const id = await inserirAvaliacaoAnime(req.body);
  resp.send({ novoId: id });
});

api.listen(5010, () => {
  console.log('API rodando na porta 5010');
});

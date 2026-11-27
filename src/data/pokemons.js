const URL_IMAGEM = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

// Dados locais dos Pokémon (a busca na API de verdade vem na atividade 6)
const pokemons = [
  { id: 1, nome: 'Bulbasaur', tipo: 'Planta', cor: 'green', altura: 0.7, peso: 6.9, descricao: 'Carrega uma semente nas costas desde que nasce. A semente cresce junto com ele e absorve a luz do sol.' },
  { id: 4, nome: 'Charmander', tipo: 'Fogo', cor: 'red', altura: 0.6, peso: 8.5, descricao: 'A chama na ponta da cauda mostra sua força vital. Se a chama apagar, ele fica muito fraco.' },
  { id: 7, nome: 'Squirtle', tipo: 'Água', cor: 'blue', altura: 0.5, peso: 9.0, descricao: 'Quando se sente ameaçado, se esconde no casco e contra-ataca com jatos de água.' },
  { id: 25, nome: 'Pikachu', tipo: 'Elétrico', cor: 'yellow', altura: 0.4, peso: 6.0, descricao: 'Guarda eletricidade nas bochechas e solta descargas elétricas quando está bravo ou animado.' },
  { id: 94, nome: 'Gengar', tipo: 'Fantasma', cor: 'gray', altura: 1.5, peso: 40.5, descricao: 'Se esconde nas sombras e adora pregar sustos. Dizem que a temperatura cai quando ele está por perto.' },
  { id: 143, nome: 'Snorlax', tipo: 'Normal', cor: 'gray', altura: 2.1, peso: 460.0, descricao: 'Passa o dia comendo e dormindo. Costuma bloquear caminhos inteiros enquanto tira uma soneca.' },
].map((p) => ({ ...p, imagem: `${URL_IMAGEM}/${p.id}.png` }));

export default pokemons;

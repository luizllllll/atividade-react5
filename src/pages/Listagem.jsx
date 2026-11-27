import { Link } from 'react-router-dom';
import Badge from '../components/Badge/Badge';
import pokemons from '../data/pokemons';

function Listagem() {
  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Listagem de Pokémon</h1>
      <p className="mb-6 text-gray-600">Clique em um Pokémon para ver os detalhes.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pokemons.map((pokemon) => (
          // Rota dinâmica: o id do Pokémon vai na URL (/item/1, /item/25...)
          <Link
            key={pokemon.id}
            to={`/item/${pokemon.id}`}
            className="flex flex-col items-center rounded-xl bg-white p-5 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <img src={pokemon.imagem} alt={pokemon.nome} className="mb-2 h-28 w-28 object-contain" />
            <span className="text-xs font-semibold text-gray-400">#{String(pokemon.id).padStart(3, '0')}</span>
            <h2 className="mb-2 text-lg font-bold text-gray-900">{pokemon.nome}</h2>
            <Badge color={pokemon.cor}>{pokemon.tipo}</Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Listagem;

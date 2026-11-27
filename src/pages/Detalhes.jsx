import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '../components/Badge/Badge';
import Button from '../components/Button/Button';
import Alert from '../components/Alert/Alert';
import pokemons from '../data/pokemons';

function Detalhes() {
  // useParams lê os parâmetros da URL. Na rota "/item/:id", a URL /item/25 vira { id: '25' }
  const { id } = useParams();
  const navigate = useNavigate();

  // O id da URL é sempre texto, por isso o Number()
  const pokemon = pokemons.find((p) => p.id === Number(id));

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-lg bg-gray-900 px-4 py-2 font-mono text-sm text-yellow-300">
        useParams() → id = &quot;{id}&quot;
      </div>

      {pokemon ? (
        <article className="grid items-center gap-6 rounded-2xl bg-white p-6 shadow-md sm:grid-cols-2 sm:p-10">
          <img
            src={pokemon.imagem}
            alt={pokemon.nome}
            className="mx-auto h-56 w-56 rounded-full bg-gray-100 object-contain"
          />
          <div>
            <p className="mb-1 text-sm font-medium text-gray-500">Pokémon #{String(pokemon.id).padStart(3, '0')}</p>
            <h1 className="mb-4 text-3xl font-bold text-gray-900">{pokemon.nome}</h1>
            <div className="mb-6 flex flex-wrap gap-2">
              <Badge color={pokemon.cor}>{pokemon.tipo}</Badge>
              <Badge color="gray">{pokemon.altura} m</Badge>
              <Badge color="gray">{pokemon.peso} kg</Badge>
            </div>
            <p className="text-lg text-gray-700">{pokemon.descricao}</p>
          </div>
        </article>
      ) : (
        <Alert variant="error">Nenhum Pokémon encontrado com o id &quot;{id}&quot;.</Alert>
      )}

      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          ← Voltar
        </Button>
        <Link
          to="/pokemons"
          className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition-colors hover:bg-red-700"
        >
          Ver todos os Pokémon
        </Link>
      </div>
    </div>
  );
}

export default Detalhes;

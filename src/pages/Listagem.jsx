import { Link } from 'react-router-dom';
import Badge from '../components/Badge/Badge';
import cursos from '../data/cursos';

function Listagem() {
  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">Listagem de cursos</h1>
      <p className="mb-6 text-gray-600">Clique em um curso para ver os detalhes.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((curso) => (
          // Rota dinâmica: o id do curso vai na URL (/item/1, /item/2...)
          <Link
            key={curso.id}
            to={`/item/${curso.id}`}
            className="flex flex-col rounded-xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="mb-2 text-4xl">{curso.emoji}</span>
            <h2 className="mb-2 text-lg font-bold text-gray-900">{curso.titulo}</h2>
            <div className="mt-auto flex flex-wrap gap-2">
              <Badge color="blue">{curso.categoria}</Badge>
              <Badge color={curso.nivel === 'Iniciante' ? 'green' : 'yellow'}>{curso.nivel}</Badge>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Listagem;

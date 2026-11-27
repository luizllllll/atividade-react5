import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '../components/Badge/Badge';
import Button from '../components/Button/Button';
import Alert from '../components/Alert/Alert';
import cursos from '../data/cursos';

function Detalhes() {
  // useParams lê os parâmetros da URL. Na rota "/item/:id", a URL /item/3 vira { id: '3' }
  const { id } = useParams();
  const navigate = useNavigate();

  // O id da URL é sempre texto, por isso o Number()
  const curso = cursos.find((c) => c.id === Number(id));

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-lg bg-gray-900 px-4 py-2 font-mono text-sm text-cyan-400">
        useParams() → id = &quot;{id}&quot;
      </div>

      {curso ? (
        <article className="rounded-2xl bg-white p-6 shadow-md sm:p-10">
          <span className="mb-4 block text-6xl">{curso.emoji}</span>
          <p className="mb-1 text-sm font-medium text-gray-500">Curso #{id}</p>
          <h1 className="mb-4 text-3xl font-bold text-gray-900">{curso.titulo}</h1>
          <div className="mb-6 flex flex-wrap gap-2">
            <Badge color="blue">{curso.categoria}</Badge>
            <Badge color={curso.nivel === 'Iniciante' ? 'green' : 'yellow'}>{curso.nivel}</Badge>
            <Badge color="gray">{curso.horas} horas</Badge>
          </div>
          <p className="text-lg text-gray-700">{curso.descricao}</p>
        </article>
      ) : (
        <Alert variant="error">Nenhum curso encontrado com o id &quot;{id}&quot;.</Alert>
      )}

      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          ← Voltar
        </Button>
        <Link
          to="/cursos"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Ver todos os cursos
        </Link>
      </div>
    </div>
  );
}

export default Detalhes;

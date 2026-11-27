import { Link } from 'react-router-dom';

function NaoEncontrado() {
  return (
    <div className="py-16 text-center">
      <p className="text-7xl font-bold text-gray-300">404</p>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Página não encontrada</h1>
      <Link to="/" className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
        Voltar para a Home
      </Link>
    </div>
  );
}

export default NaoEncontrado;

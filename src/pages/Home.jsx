import { Link } from 'react-router-dom';
import Card from '../components/Card/Card';

function Home() {
  return (
    <div className="flex flex-col gap-10">
      <section className="rounded-2xl bg-gradient-to-r from-gray-900 to-cyan-900 px-6 py-12 text-center text-white shadow-lg sm:px-12">
        <h1 className="mb-4 text-3xl font-bold sm:text-5xl">Aprenda programação no seu ritmo</h1>
        <p className="mx-auto mb-8 max-w-2xl text-gray-300 sm:text-lg">
          Um catálogo de cursos feito como SPA com React Router: troque de página sem recarregar o navegador.
        </p>
        {/* Link troca a rota sem recarregar a página (diferente de <a href>) */}
        <Link
          to="/cursos"
          className="inline-block rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-cyan-400"
        >
          Ver cursos
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card titulo="🚀 Rápido" descricao="As páginas trocam na hora, sem recarregar o site inteiro." />
        <Card titulo="🔗 Rotas" descricao="Cada página tem a própria URL: /, /cursos e /item/:id." />
        <Card titulo="📱 Responsivo" descricao="A NavBar vira menu hambúrguer em telas pequenas." />
      </section>
    </div>
  );
}

export default Home;

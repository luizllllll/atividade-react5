import { Link } from 'react-router-dom';
import Card from '../components/Card/Card';

function Home() {
  return (
    <div className="flex flex-col gap-10">
      <section className="rounded-2xl bg-gradient-to-r from-red-600 to-red-800 px-6 py-12 text-center text-white shadow-lg sm:px-12">
        <h1 className="mb-4 text-3xl font-bold sm:text-5xl">Bem-vindo à Pokédex!</h1>
        <p className="mx-auto mb-8 max-w-2xl text-red-100 sm:text-lg">
          Uma Pokédex feita como SPA com React Router: troque de página sem recarregar o navegador.
        </p>
        {/* Link troca a rota sem recarregar a página (diferente de <a href>) */}
        <Link
          to="/pokemons"
          className="inline-block rounded-lg bg-white px-6 py-3 font-semibold text-red-700 transition-colors hover:bg-red-50"
        >
          Ver Pokémon
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card titulo="🚀 Rápido" descricao="As páginas trocam na hora, sem recarregar o site inteiro." />
        <Card titulo="🔗 Rotas" descricao="Cada página tem a própria URL: /, /pokemons e /item/:id." />
        <Card titulo="📱 Responsivo" descricao="A NavBar vira menu hambúrguer em telas pequenas." />
      </section>
    </div>
  );
}

export default Home;

import { Outlet } from 'react-router-dom';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';

// Layout padrão: NavBar e Footer aparecem em todas as páginas.
// O <Outlet /> é o "buraco" onde o React Router coloca a página da rota atual.
function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <NavBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-10 pt-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;

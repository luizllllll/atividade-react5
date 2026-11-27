import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import clsx from 'clsx';

const links = [
  { para: '/', texto: 'Home' },
  { para: '/cursos', texto: 'Listagem' },
];

// O NavLink passa { isActive } para a função de className:
// assim o link da rota atual recebe a classe de "ativo".
function classeDoLink({ isActive }) {
  return clsx(
    'block rounded-md px-3 py-2 font-medium transition-colors',
    isActive ? 'bg-cyan-500 text-gray-900' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
  );
}

function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-gray-900 shadow-lg">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-cyan-400" onClick={() => setMenuAberto(false)}>
          🎓 Catálogo de Cursos
        </Link>

        {/* Botão "hambúrguer": só aparece em telas pequenas */}
        <button
          type="button"
          className="rounded-md p-2 text-gray-300 hover:bg-gray-800 md:hidden"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
        >
          {menuAberto ? '✕' : '☰'}
        </button>

        {/* Links em linha: só em telas médias para cima */}
        <ul className="hidden gap-2 md:flex">
          {links.map((link) => (
            <li key={link.para}>
              <NavLink to={link.para} end className={classeDoLink}>
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Menu do celular */}
      {menuAberto && (
        <ul className="flex flex-col gap-1 border-t border-gray-800 px-4 py-3 md:hidden">
          {links.map((link) => (
            <li key={link.para}>
              <NavLink to={link.para} end className={classeDoLink} onClick={() => setMenuAberto(false)}>
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default NavBar;

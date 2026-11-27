import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Listagem from './pages/Listagem';
import Detalhes from './pages/Detalhes';
import NaoEncontrado from './pages/NaoEncontrado';

function App() {
  return (
    // BrowserRouter: liga o React Router à URL do navegador
    <BrowserRouter>
      {/* Routes: escolhe qual Route combina com a URL atual */}
      <Routes>
        {/* Rota "pai" com o Layout: as rotas filhas aparecem no <Outlet /> dele */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="pokemons" element={<Listagem />} />
          {/* Rota dinâmica: ":id" pode ser qualquer valor e é lido com useParams */}
          <Route path="item/:id" element={<Detalhes />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

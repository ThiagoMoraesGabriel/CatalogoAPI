import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListaProdutos from './Components/ListaProdutos';
import DetalhesProdutos from './Pages/DetalhesProdutos';
import Footer from './components/Footer/Footer';
import Navbar from './Components/Navbar/Navbar'

function App() {
  return (
      <BrowserRouter>
          <Navbar />
          <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
              <Routes>
                  {/* Rota da vitrine */}
                  <Route path="/" element={<ListaProdutos />} />

                  {/* Rota dinâmica para os detalhes do produto */}
                  <Route path="/produtos/:id" element={<DetalhesProdutos />} />
              </Routes>
          </div>
          <Footer />
      </BrowserRouter>
  );
}

export default App;

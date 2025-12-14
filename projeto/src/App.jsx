import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/footer.jsx';

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './pages/Home.jsx'; //pagina princiapl
import Criar from './pages/Criar.jsx'; //pagina para usarario coloca o animal para adoção
import Adotar from './pages/Adota.jsx'; //pagina para adota o pet
import Avaliacoes from './pages/Avaliacoes.jsx'; //pagina para deixa um cometari sobre a adoção;
import Contato from './pages/Contato.jsx';


function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/adiciona" element={<Criar/>} />
        <Route path="/adotar" element={<Adotar />} />
        <Route path="/avaliacoes" element={<Avaliacoes />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

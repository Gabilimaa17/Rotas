import { BrowserRouter , Routes, Route } from 'react-router-dom';
import Footer from './components/Footer/Footer';
import NavBar from './components/Navbar/NavBar';

import Home from './pages/Home/Home';
import Sobre from './pages/Sobre/Sobre';
import Servicos from './pages/Servicos/Servicos';
import Contato from './pages/Contato/Contato';
import Extra from './pages/Extra/Extra';
import NotFound from './pages/NotFound/NotFound';


function App() {
  return (

   <BrowserRouter>

   <NavBar />
   <main style={{ minHeight: '80vh', padding : '20px'}}>
    <Routes>

    <Route path="/" element={<Home />} />
    <Route path="/Sobre" element={<Sobre />} />
    <Route path="/Servicos" element={<Servicos />} />
    <Route path="/Contato" element={<Contato />} />
    <Route path="/Extra" element={<Extra />} />
    <Route path="*" element={<NotFound />} />
  
    </Routes>
   </main>
   <Footer />
   </BrowserRouter>
  );
}

export default App;

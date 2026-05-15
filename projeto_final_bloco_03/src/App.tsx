import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DeleteCategoria from './components/deletecategoria/DeleteCategoria'
import Footer from './components/footer/Footer'
import FormCategoria from './components/formcategoria/FormCategoria'
import ListaCategorias from './components/listacategoria/ListaCategoria'
import Navbar from './components/navbar/Navbar'
import Home from './pages/home/home'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<ListaCategorias />} />
          <Route path="/cadastrar-categoria" element={<FormCategoria />} />
          <Route path="/editar-categoria/:id" element={<FormCategoria />} />
          <Route path="/deletar-categoria/:id" element={<DeleteCategoria />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App

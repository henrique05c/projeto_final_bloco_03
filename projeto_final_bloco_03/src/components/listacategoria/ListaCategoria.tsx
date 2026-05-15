import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BeatLoader } from 'react-spinners'
import { buscarTodasCategorias } from '../../services/Service'
import type Categoria from '../../models/Categoria'
import CardCategoria from '../cardcategoria/CardCategoria'

function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [carregando, setCarregando] = useState(true)

  async function buscarCategorias() {
    try {
      setCarregando(true)
      const dados = await buscarTodasCategorias('/categoria')
      setCategorias(dados)
    } catch (error) {
      console.error('Erro ao buscar categorias:', error)
      alert('Não foi possível conectar ao backend. Verifique se ele está rodando em http://localhost:4000')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    buscarCategorias()
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">Categorias</h1>
        <Link
          to="/cadastrar-categoria"
          className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-green-700 transition-colors"
        >
          Nova Categoria
        </Link>
      </div>

      {/* Conteúdo */}
      {carregando ? (
        <div className="flex justify-center py-20">
          <BeatLoader color="#16a34a" size={15} />
        </div>
      ) : categorias.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">Nenhuma categoria cadastrada ainda.</p>
          <Link to="/cadastrar-categoria" className="mt-4 inline-block text-green-600 hover:underline font-semibold">
            Cadastrar a primeira categoria
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categorias.map((categoria) => (
            <CardCategoria key={categoria.id} categoria={categoria} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ListaCategorias

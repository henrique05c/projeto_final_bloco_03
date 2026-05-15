import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Trash, Warning } from '@phosphor-icons/react'
import { BeatLoader } from 'react-spinners'
import { buscarCategoriaPorId, deletarCategoria } from '../../services/Service'
import type Categoria from '../../models/Categoria'

function DeleteCategoria() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [carregando, setCarregando] = useState(false)
  const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: '', descricao: '' })

  async function buscarPorId() {
    try {
      const dados = await buscarCategoriaPorId(`/categoria/${id}`)
      setCategoria(dados)
    } catch (error) {
      console.error('Erro ao buscar categoria:', error)
      alert('Categoria não encontrada.')
      navigate('/categorias')
    }
  }

  useEffect(() => {
    if (id) buscarPorId()
  }, [id])

  async function confirmarDelecao() {
    setCarregando(true)
    try {
      await deletarCategoria(`/categoria/${id}`)
      alert('Categoria deletada com sucesso!')
      navigate('/categorias')
    } catch (error) {
      console.error('Erro ao deletar categoria:', error)
      alert('Não foi possível deletar. Verifique o backend.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center gap-5 text-center">
        <div className="bg-red-100 text-red-500 p-4 rounded-full">
          <Warning size={40} weight="fill" />
        </div>

        <h1 className="text-2xl font-extrabold text-gray-800">Confirmar Exclusão</h1>
        <p className="text-gray-500 text-sm">
          Tem certeza que deseja excluir a categoria abaixo? Esta ação é irreversível.
        </p>

        {/* Card da categoria */}
        <div className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-left">
          <p className="text-xs text-gray-400 font-semibold mb-1">Categoria #{categoria.id}</p>
          <p className="text-base font-bold text-gray-800">{categoria.nome}</p>
          <p className="text-sm text-gray-500 mt-1">{categoria.descricao}</p>
        </div>

        {/* Botões */}
        <div className="flex gap-3 w-full mt-2">
          <button
            onClick={() => navigate('/categoria')}
            className="flex-1 border-2 border-gray-300 text-gray-600 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={confirmarDelecao}
            disabled={carregando}
            className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
          >
            {carregando ? (
              <BeatLoader color="#fff" size={8} />
            ) : (
              <>
                <Trash size={18} />
                Deletar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteCategoria

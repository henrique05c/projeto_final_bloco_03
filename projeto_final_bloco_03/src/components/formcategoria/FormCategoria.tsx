import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BeatLoader from 'react-spinners/BeatLoader'
import { buscarCategoriaPorId, cadastrarCategoria, atualizarCategoria } from '../../services/Service'
import type Categoria from '../../models/Categoria'

function FormCategoria() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const isEdicao = !!id

  const [carregando, setCarregando] = useState(false)
  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    nome: '',
    descricao: '',
  })

  async function buscarPorId(idBuscado: string) {
    try {
      const dados = await buscarCategoriaPorId(`/categoria/${idBuscado}`)
      setCategoria(dados)
    } catch (error) {
      console.error('Erro ao buscar categoria:', error)
      alert('Categoria não encontrada.')
      navigate('/categorias')
    }
  }

  useEffect(() => {
    if (id) {
      buscarPorId(id)
    }
  }, [id])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setCategoria({ ...categoria, [e.target.name]: e.target.value })
  }

  async function submeterFormulario(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setCarregando(true)

    try {
      if (isEdicao) {
        await atualizarCategoria(`/categoria/${id}`, categoria)
        alert('Categoria atualizada com sucesso!')
      } else {
        await cadastrarCategoria('/categoria', categoria)
        alert('Categoria cadastrada com sucesso!')
      }
      navigate('/categorias')
    } catch (error) {
      console.error('Erro ao salvar categoria:', error)
      alert('Ocorreu um erro. Verifique o backend.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
        {isEdicao ? 'Editar Categoria' : 'Nova Categoria'}
      </h1>

      <form onSubmit={submeterFormulario} className="bg-white rounded-2xl shadow-md p-8 flex flex-col gap-5">
        {/* Nome */}
        <div className="flex flex-col gap-1">
          <label htmlFor="nome" className="text-sm font-semibold text-gray-700">
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            required
            value={categoria.nome}
            onChange={atualizarEstado}
            placeholder="Ex: Medicamentos"
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500 transition"
          />
        </div>

        {/* Descrição */}
        <div className="flex flex-col gap-1">
          <label htmlFor="descricao" className="text-sm font-semibold text-gray-700">
            Descrição
          </label>
          <textarea
            id="descricao"
            name="descricao"
            required
            rows={4}
            value={categoria.descricao}
            onChange={atualizarEstado}
            placeholder="Descreva a categoria..."
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500 transition resize-none"
          />
        </div>

        {/* Botões */}
        <div className="flex gap-3 mt-2">
          <button
            type="button"
            onClick={() => navigate('/categoria')}
            className="flex-1 border-2 border-gray-300 text-gray-600 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={carregando}
            className="flex-1 bg-green-600 text-white py-2.5 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
          >
            {carregando ? <BeatLoader color="#fff" size={8} /> : isEdicao ? 'Salvar Alterações' : 'Cadastrar'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default FormCategoria

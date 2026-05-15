import { Link } from 'react-router-dom'
import { PencilSimple, Trash } from '@phosphor-icons/react'
import type Categoria from '../../models/Categoria'

interface CardCategoriaProps {
  categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-3 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full">
          #{categoria.id}
        </span>
      </div>
      <h3 className="text-lg font-bold text-gray-800">{categoria.nome}</h3>
      <p className="text-sm text-gray-500 flex-1">{categoria.descricao}</p>

      <div className="flex gap-3 mt-2">
        <Link
          to={`/editar-categoria/${categoria.id}`}
          className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors"
        >
          <PencilSimple size={16} />
          Editar
        </Link>
        <Link
          to={`/deletar-categoria/${categoria.id}`}
          className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors"
        >
          <Trash size={16} />
          Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardCategoria

import { Pill, ListBullets, PlusCircle } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full bg-green-700 text-white py-20 px-6 flex flex-col items-center text-center gap-6">
        <div className="flex items-center gap-3">
          <Pill size={48} weight="fill" color="rgb(190 242 200)" />
          <h1 className="text-4xl md:text-5xl font-extrabold">Farmacius</h1>
        </div>
        <p className="max-w-xl text-lg text-green-100">
          Sistema de gerenciamento de categorias para a sua farmácia. Simples, rápido e integrado ao seu backend.
        </p>
        <div className="flex gap-4 mt-2">
          <Link
            to="/categorias"
            className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition-colors flex items-center gap-2"
          >
            <ListBullets size={20} />
            Ver Categorias
          </Link>
          <Link
            to="/cadastrar-categoria"
            className="border-2 border-white px-6 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors flex items-center gap-2"
          >
            <PlusCircle size={20} />
            Nova Categoria
          </Link>
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-5xl w-full px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <ListBullets size={36} color="rgb(34 197 94)" />,
            title: 'Listar Categorias',
            desc: 'Visualize todas as categorias cadastradas no sistema.',
            to: '/categorias',
          },
          {
            icon: <PlusCircle size={36} color="rgb(34 197 94)" />,
            title: 'Cadastrar Categoria',
            desc: 'Adicione uma nova categoria com nome e descrição.',
            to: '/cadastrar-categoria',
          },
          {
            icon: <Pill size={36} color="rgb(34 197 94)" />,
            title: 'Gestão Completa',
            desc: 'Edite ou exclua categorias existentes com facilidade.',
            to: '/categorias',
          },
        ].map((card) => (
          <Link
            key={card.title}
            to={card.to}
            className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            {card.icon}
            <h2 className="text-xl font-bold text-gray-800">{card.title}</h2>
            <p className="text-gray-500 text-sm">{card.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}

export default Home

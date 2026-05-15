import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold hover:text-green-200 transition-colors">
          <span className="text-2xl">💊</span>
          <span>FarmaReact</span>
        </Link>

        {/* Links */}
        <ul className="flex items-center gap-6 text-sm font-medium">
          <li>
            <Link to="/" className="hover:text-green-200 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link to="/categorias" className="hover:text-green-200 transition-colors">
              Categorias
            </Link>
          </li>
          <li>
            <Link
              to="/cadastrar-categoria"
              className="bg-white text-green-700 px-4 py-2 rounded-full font-semibold hover:bg-green-100 transition-colors"
            >
              Nova Categoria
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
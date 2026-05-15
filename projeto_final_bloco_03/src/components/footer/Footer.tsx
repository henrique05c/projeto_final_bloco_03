import { GithubLogo, LinkedinLogo, Pill } from '@phosphor-icons/react'

function Footer() {
  return (
    <footer className="bg-green-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2 text-lg font-bold">
          <Pill size={24} weight="fill" />
          <span>FarmaReact</span>
        </div>

        {/* Texto */}
        <p className="text-sm text-green-200 text-center">
          &copy; {new Date().getFullYear()} FarmaReact — Todos os direitos reservados
        </p>

        {/* Redes */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-green-300 transition-colors"
          >
            <GithubLogo size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-green-300 transition-colors"
          >
            <LinkedinLogo size={24} />
          </a>
        </div>
      </div>
    </footer>
  )
}
 
export default Footer
import { NavLink, Outlet } from 'react-router-dom';

export default function LayoutPortal() {
  const linkClass = ({ isActive }) =>
    `flex-1 py-3 px-4 text-center text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-white text-base-text border-b-2 border-dark-blue'
        : 'text-base-text/50 hover:text-base-text/50 '
    }`;

  return (
    <div className="min-h-screen bg-background/30 p-4 md:p-21">
      <div className="max-w-2xl mx-auto bg-white rounded-xl border-background/40 border-x shadow-md. overflow-hidden">
        <header className=" bg-blue/35 text-dark-blue p-14 flex items-center justify-center gap-2 shadow-xs">
        <img src="/livro-didatico.png" alt="Livro Didático" className="mx-auto w-25 h-25" ></img>
          <h1 className="text-5xl text-center leading-tight">Portal Pedagógico</h1>
        </header>

        <nav aria-label="Áreas do portal" className="flex border-b border-blue/10 bg-blue/20">
          <NavLink to="/professores" className={linkClass}>
            Área do Professor
          </NavLink>
          <NavLink to="/coordenacao" className={linkClass}>
            Área da Coordenação
          </NavLink>
        </nav>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

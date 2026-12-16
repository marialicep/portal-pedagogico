import { NavLink, Outlet } from 'react-router-dom';

export default function LayoutPortal() {
  const linkClass = ({ isActive }) =>
    `flex-1 py-3 px-4 text-center text-lg font-semibold transition-colors ${
      isActive
        ? 'bg-background/10 text-tinta border-b-2 border-dark'
        : 'text-tinta/50 hover:text-tinta/70 '
    }`;

  return (
    <div className="min-h-screen bg-background p-4 md:p-11">
      <div className="max-w-2xl mx-auto bg-white rounded-sm border-background border-2 overflow-hidden shadow-md">
        <header className=" bg-background-dark text-tinta p-12 flex items-center justify-center gap-6 shadow-xs">
        <img src="/livro-didatico.png" alt="Livro Didático" className="w-25 h-25" ></img>
        <h1 className="text-5xl text-center text-shadow-md">Portal Pedagógico</h1>
        </header>

        <nav aria-label="Áreas do portal" className="flex border-b border-dark/10 bg-background/10">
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

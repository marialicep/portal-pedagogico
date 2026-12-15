import { NavLink, Outlet } from 'react-router-dom';

export default function LayoutPortal() {
  const linkClass = ({ isActive }) =>
    `flex-1 py-3 px-4 text-center text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-white text-emerald-700 border-b-2 border-emerald-700'
        : 'text-slate-600 hover:text-slate-900'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <header className="bg-emerald-700 text-white p-6">
          <h1 className="text-2xl font-bold">Portal Pedagógico - Fundamental II</h1>
          <p className="text-emerald-100 text-sm mt-1">
            Envio de documentos e comunicados da coordenação
          </p>
        </header>

        <nav aria-label="Áreas do portal" className="flex border-b border-slate-200 bg-slate-100">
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

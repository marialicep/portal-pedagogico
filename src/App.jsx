import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LayoutPortal from './components/LayoutPortal';
import AreaProfessores from './pages/AreaProfessores';
import AreaCoordenacao from './pages/AreaCoordenacao';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutPortal />}>
          <Route index element={<Navigate to="/professores" replace />} />
          <Route path="professores" element={<AreaProfessores />} />
          <Route path="coordenacao" element={<AreaCoordenacao />} />
          <Route path="*" element={<Navigate to="/professores" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom';
import BarraNavegacion from './components/navbar';
import Home from './components/Home';
import Implementacion from './components/Implementacion';
import { DataProvider } from './services/DataProvider';

export default function App() {
  return (
    <>
      <BarraNavegacion />
      <DataProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/Home" replace />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Implementacion" element={<Implementacion />} />
        </Routes>
      </DataProvider>
    </>
  );
}
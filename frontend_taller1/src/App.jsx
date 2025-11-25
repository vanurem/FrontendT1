import { Routes, Route, Navigate } from 'react-router-dom';
import BarraNavegacion from './components/navbar';
import Home from './components/Home';
import Implementacion from './components/Implementacion';

export default function App() {
  return (
    <>
      <BarraNavegacion />
      <Routes>
        <Route path="/" element={<Navigate to="/Home" replace />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Implementacion" element={<Implementacion />} />
      </Routes>
    </>
  );
}
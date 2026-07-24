import { useState } from 'react';
import Inicio from './Inicio';
import Productos from './Productos';
import Proveedores from './Proveedores';
import Clientes from './Clientes';
import Compras from './Compras';

export default function App() {
  const [vistaActual, setVistaActual] = useState('inicio');

  // Función para manejar la navegación entre vistas
  const navegarA = (vista) => {
    setVistaActual(vista);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      {/* Renderizado condicional de vistas */}
      {vistaActual === 'inicio' && (
        <Inicio onNavegar={navegarA} />
      )}

      {vistaActual === 'productos' && (
        <div className="p-8 max-w-7xl mx-auto">
          <button 
            onClick={() => navegarA('inicio')} 
            className="mb-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 border border-slate-700 cursor-pointer shadow-sm"
          >
            ← Volver al Menú Principal
          </button>
          <Productos />
        </div>
      )}

      {vistaActual === 'proveedores' && (
        <div className="p-8 max-w-7xl mx-auto">
          <button 
            onClick={() => navegarA('inicio')} 
            className="mb-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 border border-slate-700 cursor-pointer shadow-sm"
          >
            ← Volver al Menú Principal
          </button>
          <Proveedores />
        </div>
      )}

      {vistaActual === 'clientes' && (
        <div className="p-8 max-w-7xl mx-auto">
          <button 
            onClick={() => navegarA('inicio')} 
            className="mb-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 border border-slate-700 cursor-pointer shadow-sm"
          >
            ← Volver al Menú Principal
          </button>
          <Clientes />
        </div>
      )}

      {vistaActual === 'compras' && (
        <div className="p-8 max-w-7xl mx-auto">
          <button 
            onClick={() => navegarA('inicio')} 
            className="mb-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 border border-slate-700 cursor-pointer shadow-sm"
          >
            ← Volver al Menú Principal
          </button>
          <Compras />
        </div>
      )}
    </div>
  );
}
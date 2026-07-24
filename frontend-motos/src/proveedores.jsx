import { useState, useEffect } from 'react';

export default function Proveedores({ onVolver }) {
  const [proveedores, setProveedores] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [idEditando, setIdEditando] = useState(null);
  const [formProveedor, setFormProveedor] = useState({
    nombre_proveedor: '',
    telefono: '',
    direccion: ''
  });

  const cargarDatos = async () => {
    try {
      const res = await fetch('http://127.0.0.1:3000/api/proveedores');
      const data = await res.json();
      setProveedores(data);
    } catch (err) {
      console.error("Error al conectar con el servidor:", err);
      alert("No se pudo conectar al servidor backend en el puerto 3000");
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    setFormProveedor({ ...formProveedor, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = idEditando 
        ? `http://127.0.0.1:3000/api/proveedores/${idEditando}`
        : 'http://127.0.0.1:3000/api/proveedores';
      
      const method = idEditando ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formProveedor)
      });
      
      if (res.ok) {
        alert(idEditando ? '¡Proveedor modificado con éxito!' : '¡Proveedor registrado con éxito!');
        limpiarFormulario();
        cargarDatos();
      } else {
        const errorText = await res.text();
        console.error("Detalle del error del backend:", errorText);
        alert(`Error al guardar: ${errorText || res.statusText}`);
      }
    } catch (error) {
      console.error('Error de red:', error);
      alert('Error de conexión con el servidor backend.');
    }
  };

  const iniciarEdicion = (prov) => {
    setIdEditando(prov.id_proveedor);
    setFormProveedor({
      nombre_proveedor: prov.nombre_proveedor,
      telefono: prov.telefono,
      direccion: prov.direccion
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const limpiarFormulario = () => {
    setIdEditando(null);
    setFormProveedor({ nombre_proveedor: '', telefono: '', direccion: '' });
  };

  const eliminarProveedor = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este proveedor?')) return;
    
    try {
      const res = await fetch(`http://127.0.0.1:3000/api/proveedores/${id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        alert('Proveedor eliminado correctamente');
        cargarDatos();
      } else {
        const errorText = await res.text();
        alert(`Error al eliminar el proveedor: ${errorText || res.statusText}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión con el servidor backend.');
    }
  };

  const proveedoresFiltrados = proveedores.filter((prov) => {
    const texto = busqueda.toLowerCase();
    const nombre = prov.nombre_proveedor ? prov.nombre_proveedor.toLowerCase() : '';
    const telefono = prov.telefono ? prov.telefono.toLowerCase() : '';
    const direccion = prov.direccion ? prov.direccion.toLowerCase() : '';
    const idProv = String(prov.id_proveedor);

    return nombre.includes(texto) || telefono.includes(texto) || direccion.includes(texto) || idProv.includes(texto);
  });

  return (
    <div className="space-y-8">
      
      {/* Header / Barra Superior */}
      <div className="bg-slate-900/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1 flex items-center gap-4">
          {onVolver && (
            <button
              onClick={onVolver}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm border border-slate-700 cursor-pointer"
            >
              ← Volver al Panel
            </button>
          )}
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold text-emerald-400 tracking-wide uppercase mb-1">
              <span>🏭 Alianzas y Contactos</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Gestión de Proveedores</h1>
            <p className="text-xs md:text-sm text-slate-400">Control y administración de distribuidores comerciales conectados a MySQL</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="bg-slate-950 border border-slate-800 px-5 py-3 rounded-2xl text-center shadow-inner">
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Socios</span>
            <span className="text-lg font-extrabold text-emerald-400">{proveedores.length}</span>
          </div>
          <button
            onClick={cargarDatos}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all text-xs flex items-center gap-2 cursor-pointer border border-emerald-500/30"
          >
            <span>🔄 Sincronizar</span>
          </button>
        </div>
      </div>

      {/* Grid Principal: Formulario + Listado */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Columna Izquierda: Formulario */}
        <div className="lg:col-span-4">
          <div className="bg-slate-900/80 rounded-3xl shadow-lg border border-slate-800/80 p-7 space-y-6 sticky top-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="text-emerald-400">{idEditando ? '✏️' : '+'}</span> 
                {idEditando ? 'Editar Proveedor' : 'Registrar Proveedor'}
              </h2>
              {idEditando && (
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                  Editando #{idEditando}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Nombre / Empresa</label>
                <input 
                  type="text" 
                  name="nombre_proveedor" 
                  value={formProveedor.nombre_proveedor} 
                  onChange={handleChange} 
                  required 
                  placeholder="Ej. MotoPartes Global"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Teléfono</label>
                <input 
                  type="text" 
                  name="telefono" 
                  value={formProveedor.telefono} 
                  onChange={handleChange} 
                  required 
                  placeholder="Ej. 555-0192-837"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Dirección</label>
                <input 
                  type="text" 
                  name="direccion" 
                  value={formProveedor.direccion} 
                  onChange={handleChange} 
                  required 
                  placeholder="Ej. Av. Central #102, Bodega 4"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button 
                  type="submit" 
                  className={`w-full font-bold py-3.5 px-4 rounded-xl text-white transition-all text-xs tracking-wide uppercase cursor-pointer border ${
                    idEditando 
                      ? 'bg-amber-600 hover:bg-amber-500 border-amber-500/30 shadow-lg shadow-amber-600/20' 
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border-emerald-400/20 shadow-lg shadow-emerald-600/20'
                  }`}
                >
                  {idEditando ? 'Guardar Cambios' : 'Guardar Proveedor'}
                </button>

                {idEditando && (
                  <button 
                    type="button" 
                    onClick={limpiarFormulario} 
                    className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3 px-4 rounded-xl transition-all text-xs border border-slate-700 cursor-pointer"
                  >
                    Cancelar Edición
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Columna Derecha: Tabla y Buscador */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900/80 rounded-3xl shadow-lg border border-slate-800/80 p-7 space-y-6">
            
            {/* Cabecera de la tabla y buscador */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-bold text-white">Directorio Comercial</h2>
                <p className="text-xs text-slate-400 mt-0.5">Lista interactiva de proveedores activos</p>
              </div>

              <div className="w-full sm:w-72">
                <input 
                  type="text"
                  placeholder="🔍 Buscar proveedor..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            {/* Tabla Estilizada */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Proveedor</th>
                    <th className="py-3 px-4">Teléfono</th>
                    <th className="py-3 px-4">Dirección</th>
                    <th className="py-3 px-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                  {Array.isArray(proveedoresFiltrados) && proveedoresFiltrados.length > 0 ? (
                    proveedoresFiltrados.map((prov) => (
                      <tr key={prov.id_proveedor} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-4 px-4 font-bold text-slate-400">#{prov.id_proveedor}</td>
                        <td className="py-4 px-4 font-medium text-white">{prov.nombre_proveedor}</td>
                        <td className="py-4 px-4 text-emerald-400 font-mono">{prov.telefono}</td>
                        <td className="py-4 px-4 text-slate-400 max-w-xs truncate">{prov.direccion}</td>
                        <td className="py-4 px-4 text-center space-x-2">
                          <button 
                            onClick={() => iniciarEdicion(prov)}
                            className="bg-slate-800 hover:bg-slate-700 text-amber-400 p-2 rounded-lg border border-slate-700 cursor-pointer transition-colors" 
                            title="Editar proveedor"
                          >
                            ✏️
                          </button>
                          <button 
                            onClick={() => eliminarProveedor(prov.id_proveedor)}
                            className="bg-slate-800 hover:bg-slate-700 text-rose-400 p-2 rounded-lg border border-slate-700 cursor-pointer transition-colors" 
                            title="Eliminar proveedor"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-12 text-slate-500 text-xs italic">
                        No se encontraron proveedores que coincidan con la búsqueda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="pt-4 border-t border-slate-800 text-right text-[11px] text-slate-500">
              Base de datos conectada a MySQL (XAMPP)
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
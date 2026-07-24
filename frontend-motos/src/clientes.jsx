import { useState, useEffect } from 'react';

export default function Clientes({ onVolver }) {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [idEditando, setIdEditando] = useState(null);
  const [formCliente, setFormCliente] = useState({
    nombre_cliente: '',
    telefono: '',
    correo: ''
  });

  const cargarDatos = async () => {
    try {
      const res = await fetch('http://127.0.0.1:3000/api/clientes');
      const data = await res.json();
      setClientes(data);
    } catch (err) {
      console.error("Error al conectar con el servidor:", err);
      alert("No se pudo conectar al servidor backend en el puerto 3000");
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    setFormCliente({ ...formCliente, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = idEditando 
        ? `http://127.0.0.1:3000/api/clientes/${idEditando}`
        : 'http://127.0.0.1:3000/api/clientes';
      
      const method = idEditando ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formCliente)
      });
      
      if (res.ok) {
        alert(idEditando ? '¡Cliente modificado con éxito!' : '¡Cliente registrado con éxito!');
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

  const iniciarEdicion = (cliente) => {
    setIdEditando(cliente.id_cliente);
    setFormCliente({
      nombre_cliente: cliente.nombre_cliente,
      telefono: cliente.telefono,
      correo: cliente.correo
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const limpiarFormulario = () => {
    setIdEditando(null);
    setFormCliente({ nombre_cliente: '', telefono: '', correo: '' });
  };

  const eliminarCliente = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este cliente?')) return;
    
    try {
      const res = await fetch(`http://127.0.0.1:3000/api/clientes/${id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        alert('Cliente eliminado correctamente');
        cargarDatos();
      } else {
        const errorText = await res.text();
        alert(`Error al eliminar el cliente: ${errorText || res.statusText}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión con el servidor backend.');
    }
  };

  const clientesFiltrados = clientes.filter((cli) => {
    const texto = busqueda.toLowerCase();
    const nombre = cli.nombre_cliente ? cli.nombre_cliente.toLowerCase() : '';
    const telefono = cli.telefono ? cli.telefono.toLowerCase() : '';
    const correo = cli.correo ? cli.correo.toLowerCase() : '';
    const idCli = String(cli.id_cliente);

    return nombre.includes(texto) || telefono.includes(texto) || correo.includes(texto) || idCli.includes(texto);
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
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-bold text-purple-400 tracking-wide uppercase mb-1">
              <span>👥 Cartera y Compradores</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Gestión de Clientes</h1>
            <p className="text-xs md:text-sm text-slate-400">Control y administración de clientes registrados en MySQL</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="bg-slate-950 border border-slate-800 px-5 py-3 rounded-2xl text-center shadow-inner">
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Clientes</span>
            <span className="text-lg font-extrabold text-purple-400">{clientes.length}</span>
          </div>
          <button
            onClick={cargarDatos}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-purple-600/20 transition-all text-xs flex items-center gap-2 cursor-pointer border border-purple-500/30"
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
                <span className="text-purple-400">{idEditando ? '✏️' : '+'}</span> 
                {idEditando ? 'Editar Cliente' : 'Registrar Cliente'}
              </h2>
              {idEditando && (
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                  Editando #{idEditando}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Nombre del Cliente</label>
                <input 
                  type="text" 
                  name="nombre_cliente" 
                  value={formCliente.nombre_cliente} 
                  onChange={handleChange} 
                  required 
                  placeholder="Ej. Carlos Pérez"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Teléfono</label>
                <input 
                  type="text" 
                  name="telefono" 
                  value={formCliente.telefono} 
                  onChange={handleChange} 
                  required 
                  placeholder="Ej. 555-9876-543"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Correo Electrónico</label>
                <input 
                  type="email" 
                  name="correo" 
                  value={formCliente.correo} 
                  onChange={handleChange} 
                  required 
                  placeholder="Ej. carlos@email.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button 
                  type="submit" 
                  className={`w-full font-bold py-3.5 px-4 rounded-xl text-white transition-all text-xs tracking-wide uppercase cursor-pointer border ${
                    idEditando 
                      ? 'bg-amber-600 hover:bg-amber-500 border-amber-500/30 shadow-lg shadow-amber-600/20' 
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border-purple-400/20 shadow-lg shadow-purple-600/20'
                  }`}
                >
                  {idEditando ? 'Guardar Cambios' : 'Guardar Cliente'}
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
                <h2 className="text-base font-bold text-white">Directorio de Clientes</h2>
                <p className="text-xs text-slate-400 mt-0.5">Lista interactiva de compradores activos</p>
              </div>

              <div className="w-full sm:w-72">
                <input 
                  type="text"
                  placeholder="🔍 Buscar cliente..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            {/* Tabla Estilizada */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Cliente</th>
                    <th className="py-3 px-4">Teléfono</th>
                    <th className="py-3 px-4">Correo</th>
                    <th className="py-3 px-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                  {Array.isArray(clientesFiltrados) && clientesFiltrados.length > 0 ? (
                    clientesFiltrados.map((cli) => (
                      <tr key={cli.id_cliente} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-4 px-4 font-bold text-slate-400">#{cli.id_cliente}</td>
                        <td className="py-4 px-4 font-medium text-white">{cli.nombre_cliente}</td>
                        <td className="py-4 px-4 text-purple-400 font-mono">{cli.telefono}</td>
                        <td className="py-4 px-4 text-slate-400">{cli.correo}</td>
                        <td className="py-4 px-4 text-center space-x-2">
                          <button 
                            onClick={() => iniciarEdicion(cli)}
                            className="bg-slate-800 hover:bg-slate-700 text-amber-400 p-2 rounded-lg border border-slate-700 cursor-pointer transition-colors" 
                            title="Editar cliente"
                          >
                            ✏️
                          </button>
                          <button 
                            onClick={() => eliminarCliente(cli.id_cliente)}
                            className="bg-slate-800 hover:bg-slate-700 text-rose-400 p-2 rounded-lg border border-slate-700 cursor-pointer transition-colors" 
                            title="Eliminar cliente"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-12 text-slate-500 text-xs italic">
                        No se encontraron clientes que coincidan con la búsqueda.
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
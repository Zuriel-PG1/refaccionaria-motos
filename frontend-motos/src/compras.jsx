import { useState, useEffect } from 'react';

export default function Compras({ onVolver }) {
  const [compras, setCompras] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  
  const [idCliente, setIdCliente] = useState('');
  const [fechaCompra, setFechaCompra] = useState('');
  const [carrito, setCarrito] = useState([]);
  
  const [productoSeleccionado, setProductoSeleccionado] = useState('');
  const [cantidadSeleccionada, setCantidadSeleccionada] = useState(1);

  const cargarDatos = async () => {
    try {
      const resComp = await fetch('http://127.0.0.1:3000/api/compras');
      const dataComp = await resComp.json();
      setCompras(Array.isArray(dataComp) ? dataComp : []);

      const resCli = await fetch('http://127.0.0.1:3000/api/clientes');
      const dataCli = await resCli.json();
      setClientes(Array.isArray(dataCli) ? dataCli : []);

      const resProd = await fetch('http://127.0.0.1:3000/api/productos');
      const dataProd = await resProd.json();
      setProductos(Array.isArray(dataProd) ? dataProd : []);
    } catch (err) {
      console.error("Error al conectar con el servidor:", err);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const agregarAlCarrito = () => {
    if (!productoSeleccionado) {
      alert("Por favor selecciona un producto");
      return;
    }
    if (cantidadSeleccionada <= 0) {
      alert("La cantidad debe ser mayor a 0");
      return;
    }

    const prodInfo = productos.find(p => String(p.id_producto) === String(productoSeleccionado));
    if (!prodInfo) return;

    const indexExistente = carrito.findIndex(item => String(item.id_producto) === String(productoSeleccionado));
    
    if (indexExistente >= 0) {
      const nuevoCarrito = [...carrito];
      nuevoCarrito[indexExistente].cantidad += Number(cantidadSeleccionada);
      setCarrito(nuevoCarrito);
    } else {
      setCarrito([...carrito, {
        id_producto: prodInfo.id_producto,
        nombre_refaccion: prodInfo.nombre_refaccion,
        precio: Number(prodInfo.precio),
        cantidad: Number(cantidadSeleccionada)
      }]);
    }

    setProductoSeleccionado('');
    setCantidadSeleccionada(1);
  };

  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = carrito.filter((_, i) => i !== index);
    setCarrito(nuevoCarrito);
  };

  const calcularTotalGeneral = () => {
    return carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idCliente) {
      alert("Por favor selecciona un cliente");
      return;
    }
    if (carrito.length === 0) {
      alert("El carrito está vacío. Agrega al menos un producto.");
      return;
    }
    if (!fechaCompra) {
      alert("Por favor selecciona la fecha de compra");
      return;
    }

    try {
      let exitoso = true;
      let mensajeErrorServidor = '';

      for (const item of carrito) {
        const bodyData = {
          id_cliente: Number(idCliente),
          id_producto: Number(item.id_producto),
          cantidad: Number(item.cantidad),
          precio_compra: Number(item.precio),
          fecha_compra: fechaCompra
        };

        const res = await fetch('http://127.0.0.1:3000/api/compras', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyData)
        });

        if (!res.ok) {
          exitoso = false;
          mensajeErrorServidor = await res.text();
          break;
        }
      }

      if (exitoso) {
        alert('¡Compra(s) registrada(s) con éxito!');
        limpiarFormulario();
        cargarDatos();
      } else {
        alert(`Error del servidor: ${mensajeErrorServidor || 'Revisa la terminal de Node.js'}`);
      }
    } catch (error) {
      console.error('Error de red:', error);
      alert('Error de conexión con el servidor backend.');
    }
  };

  const limpiarFormulario = () => {
    setIdCliente('');
    setFechaCompra('');
    setCarrito([]);
    setProductoSeleccionado('');
    setCantidadSeleccionada(1);
  };

  const eliminarCompra = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este registro?')) return;
    
    try {
      const res = await fetch(`http://127.0.0.1:3000/api/compras/${id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        alert('Registro eliminado correctamente');
        cargarDatos();
      } else {
        alert('Error al eliminar el registro');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const comprasFiltradas = compras.filter((comp) => {
    const texto = busqueda.toLowerCase();
    const cliente = comp.nombre_cliente ? comp.nombre_cliente.toLowerCase() : '';
    const producto = comp.nombre_refaccion ? comp.nombre_refaccion.toLowerCase() : '';
    const idComp = String(comp.id_compra);

    return cliente.includes(texto) || producto.includes(texto) || idComp.includes(texto);
  });

  return (
    <div className="space-y-8">
      {/* Encabezado */}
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
              <span>🛒 Registro de Compras</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Gestión de Compras</h1>
            <p className="text-xs md:text-sm text-slate-400">Control de transacciones vinculadas a clientes en MySQL</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="bg-slate-950 border border-slate-800 px-5 py-3 rounded-2xl text-center shadow-inner">
            <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Registros</span>
            <span className="text-lg font-extrabold text-emerald-400">{compras.length}</span>
          </div>
          <button
            onClick={cargarDatos}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all text-xs flex items-center gap-2 cursor-pointer border border-emerald-500/30"
          >
            <span>🔄 Sincronizar</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Formulario y Carrito */}
        <div className="lg:col-span-5">
          <div className="bg-slate-900/80 rounded-3xl shadow-lg border border-slate-800/80 p-7 space-y-6 sticky top-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="text-emerald-400">+</span> Registrar Nueva Compra
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Cliente</label>
                <select 
                  value={idCliente} 
                  onChange={(e) => setIdCliente(e.target.value)} 
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                >
                  <option value="">Seleccione un cliente</option>
                  {clientes.map((cli) => (
                    <option key={cli.id_cliente} value={cli.id_cliente}>
                      {cli.nombre_cliente || cli.nombre || `Cliente #${cli.id_cliente}`}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Fecha de Compra</label>
                <input 
                  type="date" 
                  value={fechaCompra} 
                  onChange={(e) => setFechaCompra(e.target.value)} 
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 space-y-3">
                <span className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Agregar Productos al Carrito</span>
                
                <div className="space-y-2">
                  <select 
                    value={productoSeleccionado} 
                    onChange={(e) => setProductoSeleccionado(e.target.value)} 
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    <option value="">Seleccione refacción...</option>
                    {productos.map((prod) => (
                      <option key={prod.id_producto} value={prod.id_producto}>
                        {prod.nombre_refaccion} (${Number(prod.precio).toFixed(2)})
                      </option>
                    ))}
                  </select>

                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      min="1"
                      value={cantidadSeleccionada} 
                      onChange={(e) => setCantidadSeleccionada(e.target.value)} 
                      placeholder="Cant."
                      className="w-24 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 text-center font-bold"
                    />
                    <button 
                      type="button"
                      onClick={agregarAlCarrito}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold px-4 py-2 rounded-xl text-xs transition-colors border border-slate-700 cursor-pointer"
                    >
                      + Añadir a la lista
                    </button>
                  </div>
                </div>
              </div>

              {/* TABLA PROFESIONAL DEL CARRITO */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Productos Seleccionados</span>
                {carrito.length === 0 ? (
                  <p className="text-xs text-slate-500 italic py-3 text-center bg-slate-950/30 rounded-xl border border-slate-800/50">
                    No hay productos agregados todavía.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-900/90 border-b border-slate-800 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Refacción</th>
                          <th className="py-2.5 px-3 text-center">Cant.</th>
                          <th className="py-2.5 px-3 text-right">Precio Unit.</th>
                          <th className="py-2.5 px-3 text-right">Subtotal</th>
                          <th className="py-2.5 px-3 text-center">Quitar</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                        {carrito.map((item, index) => (
                          <tr key={index} className="hover:bg-slate-900/50 transition-colors">
                            <td className="py-2.5 px-3 font-medium text-white">{item.nombre_refaccion}</td>
                            <td className="py-2.5 px-3 text-center font-bold text-emerald-400">{item.cantidad}</td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-400">${item.precio.toFixed(2)}</td>
                            <td className="py-2.5 px-3 text-right font-mono text-emerald-400 font-bold">${(item.cantidad * item.precio).toFixed(2)}</td>
                            <td className="py-2.5 px-3 text-center">
                              <button 
                                type="button" 
                                onClick={() => eliminarDelCarrito(index)}
                                className="text-rose-400 hover:text-rose-300 font-bold p-1 rounded hover:bg-slate-800 cursor-pointer transition-colors"
                                title="Eliminar ítem"
                              >
                                ✕
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {carrito.length > 0 && (
                <div className="bg-emerald-950/30 border border-emerald-500/30 p-4 rounded-2xl flex justify-between items-center">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Total a Pagar:</span>
                  <span className="text-lg font-extrabold font-mono text-emerald-400">
                    ${calcularTotalGeneral().toFixed(2)}
                  </span>
                </div>
              )}

              <div className="pt-2">
                <button 
                  type="submit" 
                  className="w-full font-bold py-3.5 px-4 rounded-xl text-white transition-all text-xs tracking-wide uppercase cursor-pointer border bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border-emerald-400/20 shadow-lg shadow-emerald-600/20"
                >
                  Registrar Venta Completa
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Historial de Compras (Tabla Principal Profesional) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/80 rounded-3xl shadow-lg border border-slate-800/80 p-7 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-bold text-white">Historial de Compras</h2>
                <p className="text-xs text-slate-400 mt-0.5">Registro general y clientes asociados</p>
              </div>

              <div className="w-full sm:w-64">
                <input 
                  type="text"
                  placeholder="🔍 Buscar cliente o producto..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/90 border-b border-slate-800 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                    <th className="py-3.5 px-4">ID</th>
                    <th className="py-3.5 px-4">Cliente</th>
                    <th className="py-3.5 px-4">Refacción</th>
                    <th className="py-3.5 px-4 text-center">Cant.</th>
                    <th className="py-3.5 px-4 text-right">Costo Unit.</th>
                    <th className="py-3.5 px-4 text-right">Subtotal</th>
                    <th className="py-3.5 px-4 text-center">Fecha</th>
                    <th className="py-3.5 px-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                  {Array.isArray(comprasFiltradas) && comprasFiltradas.length > 0 ? (
                    comprasFiltradas.map((comp) => {
                      const subtotal = Number(comp.cantidad || 0) * Number(comp.precio_compra || 0);
                      const fechaFormateada = comp.fecha_compra ? comp.fecha_compra.split('T')[0] : '';

                      return (
                        <tr key={comp.id_compra} className="hover:bg-slate-900/60 transition-colors">
                          <td className="py-4 px-4 font-bold text-slate-400">#{comp.id_compra}</td>
                          <td className="py-4 px-4 font-semibold text-white">{comp.nombre_cliente || comp.nombre || `Cliente #${comp.id_cliente}`}</td>
                          <td className="py-4 px-4 text-slate-300">{comp.nombre_refaccion || 'Producto desconocido'}</td>
                          <td className="py-4 px-4 text-center font-bold bg-slate-900/30 text-emerald-400">{comp.cantidad}</td>
                          <td className="py-4 px-4 text-right font-mono text-slate-400">${Number(comp.precio_compra || 0).toFixed(2)}</td>
                          <td className="py-4 px-4 text-right font-mono font-bold text-emerald-400">${subtotal.toFixed(2)}</td>
                          <td className="py-4 px-4 text-center text-slate-400">{fechaFormateada}</td>
                          <td className="py-4 px-4 text-center">
                            <button 
                              onClick={() => eliminarCompra(comp.id_compra)}
                              className="bg-slate-900 hover:bg-slate-800 text-rose-400 p-2 rounded-xl border border-slate-800 cursor-pointer transition-colors shadow-sm"
                              title="Eliminar registro"
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center py-12 text-slate-500 text-xs italic">
                        No se encontraron registros que coincidan con la búsqueda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="pt-2 border-t border-slate-800 text-right text-[11px] text-slate-500">
              Base de datos conectada a MySQL (XAMPP)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
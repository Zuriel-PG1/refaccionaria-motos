import { useState, useEffect } from 'react';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({
    id_proveedor: '',
    nombre_refaccion: '',
    precio: '',
    fecha_ingreso: ''
  });

  const obtenerProductos = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/productos');
      const data = await response.json();
      setProductos(data);
    } catch (error) {
      console.error('Error al conectar con el servidor:', error);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      
      if (response.ok) {
        alert('¡Producto registrado con éxito!');
        setForm({ id_proveedor: '', nombre_refaccion: '', precio: '', fecha_ingreso: '' });
        obtenerProductos();
      } else {
        alert('Error al registrar el producto');
      }
    } catch (error) {
      console.error('Error en la petición:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Gestión de Refacciones (Productos)
      </h1>

      {/* Formulario de Registro */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 font-medium mb-2">ID Proveedor:</label>
          <input 
            type="number" 
            name="id_proveedor" 
            value={form.id_proveedor} 
            onChange={handleChange} 
            required 
            className="w-full border border-gray-300 p-2 rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Nombre de la Refacción:</label>
          <input 
            type="text" 
            name="nombre_refaccion" 
            value={form.nombre_refaccion} 
            onChange={handleChange} 
            required 
            className="w-full border border-gray-300 p-2 rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Precio ($):</label>
          <input 
            type="number" 
            step="0.01" 
            name="precio" 
            value={form.precio} 
            onChange={handleChange} 
            required 
            className="w-full border border-gray-300 p-2 rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Fecha de Ingreso:</label>
          <input 
            type="date" 
            name="fecha_ingreso" 
            value={form.fecha_ingreso} 
            onChange={handleChange} 
            required 
            className="w-full border border-gray-300 p-2 rounded"
          />
        </div>
        <div className="md:col-span-2">
          <button type="submit" className="w-full bg-blue-600 text-white font-bold p-2 rounded hover:bg-blue-700 transition">
            Registrar Refacción
          </button>
        </div>
      </form>

      {/* Tabla de Productos */}
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Lista de Refacciones en Stock</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Proveedor</th>
              <th className="p-3 border">Refacción</th>
              <th className="p-3 border">Precio</th>
              <th className="p-3 border">Ingreso</th>
            </tr>
          </thead>
          <tbody>
            {productos.length > 0 ? (
              productos.map((prod) => (
                <tr key={prod.id_producto} className="hover:bg-gray-50">
                  <td className="p-3 border">{prod.id_producto}</td>
                  <td className="p-3 border">{prod.id_proveedor}</td>
                  <td className="p-3 border">{prod.nombre_refaccion}</td>
                  <td className="p-3 border">${prod.precio}</td>
                  <td className="p-3 border">{new Date(prod.fecha_ingreso).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-500">No hay productos registrados todavía.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
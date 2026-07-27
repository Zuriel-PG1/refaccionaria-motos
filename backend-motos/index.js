import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración de la conexión a la base de datos de XAMPP
const db = mysql.createConnection({
    host: process.env.DB_HOST || process.env.MYSQLHOST,
    user: process.env.DB_USER || process.env.MYSQLUSER,
    password: process.env.DB_PASSWORD || process.env.MYSQLPASSWORD,
    database: process.env.DB_NAME || process.env.MYSQLDATABASE,
    port: process.env.DB_PORT || process.env.MYSQLPORT || 28263
});

// Conectar a MySQL con el estilo visual solicitado
db.connect((err) => {
  if (err) {
    console.error('❌ Error conectando a la base de datos:', err);
    return;
  }
  console.log('✅ Conectado exitosamente a la base de datos refaccionaria_motos en XAMPP');
});

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor de la refaccionaria funcionando correctamente.');
});

// ==================== RUTAS DE PRODUCTOS ====================

// 1. Obtener todos los productos (con JOIN para traer el ID y nombre del proveedor)
app.get('/api/productos', (req, res) => {
  const query = `
    SELECT p.id_producto, p.id_proveedor, p.nombre_refaccion, p.precio, p.fecha_ingreso, pr.nombre_proveedor 
    FROM productos p
    JOIN proveedores pr ON p.id_proveedor = pr.id_proveedor
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener productos:', err);
      return res.status(500).json({ error: 'Error en el servidor' });
    }
    res.json(results);
  });
});

// 2. Registrar un nuevo producto
app.post('/api/productos', (req, res) => {
  const { id_proveedor, nombre_refaccion, precio, fecha_ingreso } = req.body;
  const query = 'INSERT INTO productos (id_proveedor, nombre_refaccion, precio, fecha_ingreso) VALUES (?, ?, ?, ?)';
  
  db.query(query, [id_proveedor, nombre_refaccion, precio, fecha_ingreso], (err, results) => {
    if (err) {
      console.error('Error al registrar producto:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Producto registrado con éxito', id: results.insertId });
  });
});

// 3. Modificar un producto existente
app.put('/api/productos/:id', (req, res) => {
  const { id } = req.params;
  const { id_proveedor, nombre_refaccion, precio, fecha_ingreso } = req.body;
  const query = 'UPDATE productos SET id_proveedor = ?, nombre_refaccion = ?, precio = ?, fecha_ingreso = ? WHERE id_producto = ?';
  
  db.query(query, [id_proveedor, nombre_refaccion, precio, fecha_ingreso, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar producto:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Producto actualizado con éxito' });
  });
});

// 4. Eliminar un producto
app.delete('/api/productos/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM productos WHERE id_producto = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar producto:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Producto eliminado con éxito' });
  });
});

// ==================== RUTAS DE PROVEEDORES ====================

// 1. Obtener todos los proveedores
app.get('/api/proveedores', (req, res) => {
  const query = 'SELECT * FROM proveedores';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener proveedores:', err);
      return res.status(500).json({ error: 'Error en el servidor' });
    }
    res.json(results);
  });
});

// 2. Registrar un nuevo proveedor
app.post('/api/proveedores', (req, res) => {
  const { nombre_proveedor, telefono, direccion } = req.body;
  const query = 'INSERT INTO proveedores (nombre_proveedor, telefono, direccion) VALUES (?, ?, ?)';
  
  db.query(query, [nombre_proveedor, telefono, direccion], (err, results) => {
    if (err) {
      console.error('Error al registrar proveedor:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Proveedor registrado con éxito', id: results.insertId });
  });
});

// 3. Modificar un proveedor existente
app.put('/api/proveedores/:id', (req, res) => {
  const { id } = req.params;
  const { nombre_proveedor, telefono, direccion } = req.body;
  const query = 'UPDATE proveedores SET nombre_proveedor = ?, telefono = ?, direccion = ? WHERE id_proveedor = ?';
  
  db.query(query, [nombre_proveedor, telefono, direccion, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar proveedor:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Proveedor actualizado con éxito' });
  });
});

// 4. Eliminar un proveedor
app.delete('/api/proveedores/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM proveedores WHERE id_proveedor = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar proveedor:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Proveedor eliminado con éxito' });
  });
});

// ==================== RUTAS DE CLIENTES ====================

// 1. Obtener todos los clientes
app.get('/api/clientes', (req, res) => {
  const query = 'SELECT * FROM clientes';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener clientes:', err);
      return res.status(500).json({ error: 'Error en el servidor' });
    }
    res.json(results);
  });
});

// 2. Registrar un nuevo cliente
app.post('/api/clientes', (req, res) => {
  const { nombre_cliente, telefono, correo } = req.body;
  const query = 'INSERT INTO clientes (nombre_cliente, telefono, correo) VALUES (?, ?, ?)';
  
  db.query(query, [nombre_cliente, telefono, correo], (err, results) => {
    if (err) {
      console.error('Error al registrar cliente:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Cliente registrado con éxito', id: results.insertId });
  });
});

// 3. Modificar un cliente existente
app.put('/api/clientes/:id', (req, res) => {
  const { id } = req.params;
  const { nombre_cliente, telefono, correo } = req.body;
  const query = 'UPDATE clientes SET nombre_cliente = ?, telefono = ?, correo = ? WHERE id_cliente = ?';
  
  db.query(query, [nombre_cliente, telefono, correo, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar cliente:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Cliente actualizado con éxito' });
  });
});

// 4. Eliminar un cliente
app.delete('/api/clientes/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM clientes WHERE id_cliente = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar cliente:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Cliente eliminado con éxito' });
  });
});

// ==================== RUTAS DE COMPRAS ====================

// 1. Obtener todas las compras (con JOIN para mostrar nombres de clientes y productos)
app.get('/api/compras', (req, res) => {
  const query = `
    SELECT c.id_compra, c.id_cliente, c.id_producto, cl.nombre_cliente, pr.nombre_refaccion, c.cantidad, c.precio_compra, c.fecha_compra 
    FROM compras c
    JOIN clientes cl ON c.id_cliente = cl.id_cliente
    JOIN productos pr ON c.id_producto = pr.id_producto
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener compras:', err);
      return res.status(500).json({ error: 'Error en el servidor' });
    }
    res.json(results);
  });
});

// 2. Registrar una nueva compra (Soporta múltiples productos en bloque)
app.post('/api/compras', (req, res) => {
  const { id_cliente, fecha_compra, items } = req.body;

  if (items && Array.isArray(items) && items.length > 0) {
    const values = items.map(item => [id_cliente, item.id_producto, item.cantidad, item.precio_compra, fecha_compra]);
    const query = 'INSERT INTO compras (id_cliente, id_producto, cantidad, precio_compra, fecha_compra) VALUES ?';

    db.query(query, [values], (err, results) => {
      if (err) {
        console.error('Error al registrar compras múltiples:', err);
        return res.status(500).send(err.sqlMessage || err.message);
      }
      res.json({ mensaje: 'Compras registradas con éxito', totalInsertados: results.affectedRows });
    });
  } else {
    const { id_producto, cantidad, precio_compra } = req.body;
    const query = 'INSERT INTO compras (id_cliente, id_producto, cantidad, precio_compra, fecha_compra) VALUES (?, ?, ?, ?, ?)';
    
    db.query(query, [id_cliente, id_producto, cantidad, precio_compra, fecha_compra], (err, results) => {
      if (err) {
        console.error('Error al registrar compra:', err);
        return res.status(500).send(err.sqlMessage || err.message);
      }
      res.json({ mensaje: 'Compra registrada con éxito', id: results.insertId });
    });
  }
});

// 3. Modificar una compra existente
app.put('/api/compras/:id', (req, res) => {
  const { id } = req.params;
  const { id_cliente, fecha_compra, items, id_producto, cantidad, precio_compra } = req.body;
  
  const prodId = items && items[0] ? items[0].id_producto : id_producto;
  const cant = items && items[0] ? items[0].cantidad : cantidad;
  const precio = items && items[0] ? items[0].precio_compra : precio_compra;

  const query = 'UPDATE compras SET id_cliente = ?, id_producto = ?, cantidad = ?, precio_compra = ?, fecha_compra = ? WHERE id_compra = ?';
  
  db.query(query, [id_cliente, prodId, cant, precio, fecha_compra, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar compra:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Compra actualizada con éxito' });
  });
});

// 4. Eliminar una compra
app.delete('/api/compras/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM compras WHERE id_compra = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar compra:', err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.json({ mensaje: 'Compra eliminada con éxito' });
  });
});

// Iniciar servidor forzado estrictamente en el puerto 3000
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
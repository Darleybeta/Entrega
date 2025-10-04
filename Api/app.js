import express from "express"; 
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// ================== CONEXIÓN MYSQL ==================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",        
  password: "",        
  database: "inventario_db"
});

db.connect((err) => {
  if (err) {
    console.error("❌ ", err);
    return;
  }
  console.log("✅");
});

// ================== USUARIOS ==================
app.post("/api/usuarios/login", (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  db.query(
    "SELECT * FROM usuarios WHERE usuario=? AND contraseña=?",
    [usuario, contraseña],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Error en login", detalle: err });
      }

      if (results.length > 0) {
        const user = results[0];
        res.json({ success: true, message: "Login exitoso", usuario: user.usuario, rol: user.rol });
      } else {
        res.status(401).json({ success: false, message: "Usuario o contraseña incorrectos" });
      }
    }
  );
});

// ================== PRODUCTOS ==================
// Listar productos
app.get("/api/productos", (req, res) => {
  db.query("SELECT * FROM productos", (err, results) => {
    if (err) return res.status(500).json({ error: "Error al obtener productos", detalle: err });
    res.json(results);
  });
});

// Crear producto
app.post("/api/productos", (req, res) => {
  const { nombre, stock, umbral } = req.body;
  db.query(
    "INSERT INTO productos (nombre, stock, umbral) VALUES (?, ?, ?)",
    [nombre, stock, umbral],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Error al crear producto", detalle: err });
      res.json({ id: result.insertId, nombre, stock, umbral });
    }
  );
});

// Actualizar producto
app.put("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, stock, umbral } = req.body;
  db.query(
    "UPDATE productos SET nombre=?, stock=?, umbral=? WHERE id=?",
    [nombre, stock, umbral, id],
    (err) => {
      if (err) return res.status(500).json({ error: "Error al actualizar producto", detalle: err });
      res.json({ success: true, message: "Producto actualizado", data: { id, nombre, stock, umbral } });
    }
  );
});

// Eliminar producto
app.delete("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM productos WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Error al eliminar producto", detalle: err });
    res.json({ success: true, message: "Producto eliminado" });
  });
});

// ================== REPORTES ==================
// Inventario completo
app.get("/api/reportes/inventario", (req, res) => {
  db.query("SELECT * FROM productos", (err, results) => {
    if (err) return res.status(500).json({ error: "Error al obtener inventario", detalle: err });
    res.json(results);
  });
});

// Productos con stock bajo
app.get("/api/reportes/stock-bajo", (req, res) => {
  db.query("SELECT * FROM productos WHERE stock <= umbral", (err, results) => {
    if (err) return res.status(500).json({ error: "Error al obtener stock bajo", detalle: err });
    res.json(results);
  });
});

// Productos en riesgo (stock cerca del umbral)
app.get("/api/reportes/en-riesgo", (req, res) => {
  db.query("SELECT * FROM productos WHERE stock > umbral AND stock <= umbral + 5", (err, results) => {
    if (err) return res.status(500).json({ error: "Error al obtener productos en riesgo", detalle: err });
    res.json(results);
  });
});

// ================== PEDIDOS ==================
// Crear pedido
app.post("/api/pedidos", (req, res) => {
  const { producto_id, cantidad } = req.body;
  db.query(
    "INSERT INTO pedidos (producto_id, cantidad) VALUES (?, ?)",
    [producto_id, cantidad],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Error al crear pedido", detalle: err });
      res.json({ id: result.insertId, producto_id, cantidad, estado: "pendiente" });
    }
  );
});

// Listar pedidos
app.get("/api/pedidos", (req, res) => {
  db.query(
    `SELECT p.id, pr.nombre AS producto, p.cantidad, p.estado, p.fecha
     FROM pedidos p
     JOIN productos pr ON p.producto_id = pr.id`,
    (err, results) => {
      if (err) return res.status(500).json({ error: "Error al obtener pedidos", detalle: err });
      res.json(results);
    }
  );
});

// Marcar pedido como recibido (actualiza stock)
app.put("/api/pedidos/:id/recibir", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM pedidos WHERE id=?", [id], (err, pedidos) => {
    if (err || pedidos.length === 0)
      return res.status(404).json({ error: "Pedido no encontrado" });

    const pedido = pedidos[0];
    if (pedido.estado === "recibido") {
      return res.json({ message: "El pedido ya fue recibido" });
    }

    // Actualizar stock del producto
    db.query(
      "UPDATE productos SET stock = stock + ? WHERE id=?",
      [pedido.cantidad, pedido.producto_id],
      (err2) => {
        if (err2) return res.status(500).json({ error: "Error al actualizar stock", detalle: err2 });

        // Cambiar estado del pedido
        db.query(
          "UPDATE pedidos SET estado='recibido' WHERE id=?",
          [id],
          (err3) => {
            if (err3) return res.status(500).json({ error: "Error al actualizar pedido", detalle: err3 });
            res.json({ success: true, message: "Pedido recibido y stock actualizado" });
          }
        );
      }
    );
  });
});

// Eliminar pedido
app.delete("/api/pedidos/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM pedidos WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Error al eliminar pedido", detalle: err });
    res.json({ success: true, message: "Pedido eliminado" });
  });
});

// ================== SERVIDOR ==================
app.listen(5000, () => console.log("🚀 Servidor en http://localhost:5000"));

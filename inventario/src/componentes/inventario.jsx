import React, { useState, useEffect } from "react";
import TablaInventario from "./TablaInventario";
import FormularioProducto from "./FormularioProducto";
import Nav from "./nav";
const Inventario = () => {
  const [productos, setProductos] = useState([]);

  // Cargar productos desde el backend
  useEffect(() => {
    fetch("http://localhost:5000/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data));
  }, []);

  // Agregar nuevo producto
  const agregarProducto = (nuevo) => {
    setProductos((prev) => [...prev, nuevo]);
  };

  // Actualizar stock
const actualizarStock = async (id, cantidad) => {
  const producto = productos.find((p) => p.id === id);
  const nuevoStock = Math.max(producto.stock + cantidad, 0);

  try {
    const res = await fetch(`http://localhost:5000/api/productos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...producto, stock: nuevoStock }),
    });

    if (res.ok) {
      // ✅ Actualizamos el state directo, sin esperar que backend devuelva el objeto completo
      setProductos((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, stock: nuevoStock } : p
        )
      );
    }
  } catch (error) {
    console.error("Error al actualizar stock:", error);
  }
};


  // Eliminar producto
  const eliminarProducto = async (id) => {
    await fetch(`http://localhost:5000/api/productos/${id}`, {
      method: "DELETE",
    });
    setProductos((prev) => prev.filter((p) => p.id !== id));  
  };

  return (
    <div>
      <h1>Inventario</h1>
      <FormularioProducto onProductoAgregado={agregarProducto} />
      <TablaInventario
        productos={productos}
        actualizarStock={actualizarStock}
        eliminarProducto={eliminarProducto}
      />
    </div>
  );
};


export default Inventario;

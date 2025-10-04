import React, { useState } from "react";

const FormularioProducto = ({ onProductoAgregado }) => {
  const [nombre, setNombre] = useState("");
  const [stock, setStock] = useState("");
  const [umbral, setUmbral] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevoProducto = { nombre, stock: Number(stock), umbral: Number(umbral) };

    const res = await fetch("http://localhost:5000/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoProducto),
    });

    const data = await res.json();
    onProductoAgregado(data);

    setNombre("");
    setStock("");
    setUmbral("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Agregar producto</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Cantidad inicial"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Mínimo requerido"
        value={umbral}
        onChange={(e) => setUmbral(e.target.value)}
        required
      />
      <button type="submit">Guardar</button>
    </form>
  );
};

export default FormularioProducto;

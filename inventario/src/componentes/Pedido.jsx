import React, { useState, useEffect } from "react";

const Pedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [productoId, setProductoId] = useState("");
  const [cantidad, setCantidad] = useState("");

  // Cargar pedidos y productos
  useEffect(() => {
    fetch("http://localhost:5000/api/pedidos")
      .then((res) => res.json())
      .then((data) => setPedidos(data));

    fetch("http://localhost:5000/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data));
  }, []);

  // Crear pedido
  const crearPedido = async () => {
    const res = await fetch("http://localhost:5000/api/pedidos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ producto_id: productoId, cantidad }),
    });
    const nuevo = await res.json();
    setPedidos([...pedidos, { ...nuevo, producto: productos.find(p => p.id === parseInt(productoId)).nombre }]);
    setProductoId("");
    setCantidad("");
  };

  // Recibir pedido
  const recibirPedido = async (id) => {
    await fetch(`http://localhost:5000/api/pedidos/${id}/recibir`, { method: "PUT" });
    setPedidos(
      pedidos.map((p) =>
        p.id === id ? { ...p, estado: "recibido" } : p
      )
    );
  };

  // Eliminar pedido
  const eliminarPedido = async (id) => {
    await fetch(`http://localhost:5000/api/pedidos/${id}`, { method: "DELETE" });
    setPedidos(pedidos.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h1>📦 Pedidos</h1>

      <div>
        <h2>Nuevo Pedido</h2>
        <select value={productoId} onChange={(e) => setProductoId(e.target.value)}>
          <option value="">Selecciona un producto</option>
          {productos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Cantidad"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
        />
        <button onClick={crearPedido}>Crear</button>
      </div>

      <h2>Lista de Pedidos</h2>
      <ul>
        {pedidos.map((p) => (
          <li key={p.id}>
            {p.producto} - {p.cantidad} unidades - {p.estado} ({p.fecha})
            {p.estado === "pendiente" && (
              <button onClick={() => recibirPedido(p.id)}>Recibir</button>
            )}
            <button onClick={() => eliminarPedido(p.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Pedidos;

import React, { useState, useEffect } from "react";

const Reportes = () => {
  const [inventario, setInventario] = useState([]);
  const [stockBajo, setStockBajo] = useState([]);
  const [enRiesgo, setEnRiesgo] = useState([]);

  // Cargar reportes
  useEffect(() => {
    fetch("http://localhost:5000/api/reportes/inventario")
      .then((res) => res.json())
      .then((data) => setInventario(data));

    fetch("http://localhost:5000/api/reportes/stock-bajo")
      .then((res) => res.json())
      .then((data) => setStockBajo(data));

    fetch("http://localhost:5000/api/reportes/en-riesgo")
      .then((res) => res.json())
      .then((data) => setEnRiesgo(data));
  }, []);

  return (
    <div>
      <h1>Reportes</h1>

      <h2>📦 Inventario Actual</h2>
      <ul>
        {inventario.map((p) => (
          <li key={p.id}>
            {p.nombre} - {p.stock} unidades (mín: {p.umbral})
          </li>
        ))}
      </ul>

      <h2>⚠️ Stock Bajo</h2>
      {stockBajo.length > 0 ? (
        <ul>
          {stockBajo.map((p) => (
            <li key={p.id}>
              {p.nombre} - {p.stock} (mín: {p.umbral})
            </li>
          ))}
        </ul>
      ) : (
        <p> No hay productos con stock bajo</p>
      )}

      <h2>🟡 En Riesgo</h2>
      {enRiesgo.length > 0 ? (
        <ul>
          {enRiesgo.map((p) => (
            <li key={p.id}>
              {p.nombre} - {p.stock} (mín: {p.umbral})
            </li>
          ))}
        </ul>
      ) : (
        <p> No hay productos en riesgo</p>
      )}
    </div>
  );
};

export default Reportes;

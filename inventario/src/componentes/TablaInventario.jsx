import React from "react";
import FilaProducto from "./FilaProducto";
import "./styles/Tabla.css"; 

const TablaInventario = ({ productos, actualizarStock, eliminarProducto }) => {
  return (
    <div className="tabla-container">
      <h2>📦 Inventario de Productos</h2>
      <table className="tabla-inventario">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Mínimo requerido</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.length > 0 ? (
            productos.map((p) => (
              <FilaProducto
                key={p.id}
                producto={p}
                actualizarStock={actualizarStock}
                eliminarProducto={eliminarProducto}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5">No hay productos en el inventario</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TablaInventario;

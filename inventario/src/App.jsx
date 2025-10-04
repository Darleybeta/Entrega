import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Inicio from "./paginas/inicio";
import Inventario from "./componentes/inventario";
import Reportes from "./componentes/reportes";
import Pedidos from "./componentes/Pedido";
import Nav from "./componentes/nav";

function AppWrapper() {
  const location = useLocation();

  const hideNav = location.pathname === "/";

  return (
    <>
      {!hideNav && <Nav />}   
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/reportes" element={<Reportes />} />
        <Route path="/pedidos" element={<Pedidos />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

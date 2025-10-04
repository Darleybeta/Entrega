import '../componentes/styles/Navbar.css'
import { Link } from "react-router-dom";
const Nav=()=>(
    <nav className="navbar">
      <h2 className="logo">Inventario</h2>
      <ul className="nav-links">
        <li><Link to="/inventario">Inventario</Link></li>
        <li><Link to="/reportes">Reportes</Link></li>
        <li><Link to="/pedidos">Pedidos</Link></li>
      </ul>
    </nav>
)
export default Nav  
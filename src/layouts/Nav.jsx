import { Link, useLocation } from "react-router-dom";
import "./estilo.css";

export const Nav = () => {
  const location = useLocation();

  return (
    <aside className="drawer-menu">
      <div className="drawer-header">
        <h3>0192632 yairej Rodriguez -- 0192651 Laura Zambrano</h3>
      </div>
      <nav className="drawer-nav">
        <ul>
          <li>
            <Link to="/products" className={location.pathname === "/products" ? "active" : ""}>
              Productos
            </Link>
          </li>
          <li>
            <Link to="/users" className={location.pathname === "/users" ? "active" : ""}>
              Usuarios
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};
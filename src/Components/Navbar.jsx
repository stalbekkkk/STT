import { Link } from "react-router-dom";

function NavBar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <div className="brand-logo">🍔</div>
          <div>
            <h2>Food Order App</h2>
            <p>delivery service</p>
          </div>
        </Link>

        <nav>
          <Link to="/">Заказ</Link>
          <Link to="/orders">Заказдар</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
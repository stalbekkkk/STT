import { Link } from "react-router-dom";

function NavBar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <h2>Food Order App</h2>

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
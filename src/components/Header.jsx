import { NavLink } from "react-router-dom";
import logo from "../assets/images/logo.svg";

function Header() {
  return (
    <header className="header">
      <img src={logo} alt="Kasa" className="header__logo" />

      <nav className="header__nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "header__link active" : "header__link"
          }
        >
          Accueil
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "header__link active" : "header__link"
          }
        >
          À propos
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
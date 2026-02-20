import "./navigationMenu.css";
import { NavLink } from "react-router-dom";

export const NavigationManu = () => {
  return (
    <nav className="navBar">
      <NavLink to="/" className="textLogo">
        Հայ ազգային պարեր
      </NavLink>

      <div className="navBox">
        <NavLink to="/dances">Պարեր</NavLink>
        <NavLink to="/map">Քարտեզ</NavLink>
        <NavLink to="/favorites">Սիրված պարեր</NavLink>
        <NavLink to="/events">Միջոցառումներ</NavLink>
      </div>
    </nav>
  );
};

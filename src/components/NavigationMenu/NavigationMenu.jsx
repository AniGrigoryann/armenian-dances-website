import "./navigationMenu.css";
import { NavLink } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { useState, useEffect } from "react";

export const NavigationManu = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <nav className="navBar">
      <NavLink to="/" className="textLogo">
        Հայ ազգային պարեր
      </NavLink>

      <div className="navBox">
        <NavLink to="/dances">Պարեր</NavLink>
        <NavLink to="/map">Քարտեզ</NavLink>
        <NavLink to="/events">Միջոցառումներ</NavLink>

        {user && (
          <NavLink to="/profile" className="profileIcon">
            <CgProfile />
          </NavLink>
        )}
      </div>
    </nav>
  );
};

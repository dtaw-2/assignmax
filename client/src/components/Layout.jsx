import { useState, useEffect } from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import Logo from "../assets/Logo.png"
import { useUser } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

// this is the header, navigation, and footer that appear on every page
export default function Layout() {
  const { user } = useUser();
  const { selectTheme, theme } = useTheme();
  const navigate = useNavigate();

  const Logout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
      })
    } catch (err) {
      console.log(err);
    } finally {
       navigate("/logout");
    }
  }

  return (
    <>
      <div className="page">
        <header className="site-header">
          <div className="flex align-center gap-2">
          <Link to="/"><img src={Logo} className="navbar-logo-md" /></Link>
          {user ? (
            <>

              <NavLink className={({ isActive }) => `${isActive ? "active" : ""}`} to="/dashboard" end>Home</NavLink>
            </>
            ) : null}
            </div>
          <nav className="nav flex align-center" aria-label="Main navigation">
            {user ? (
              <>
                <div className="flex align-center gap-2">
                  <button
                    type="button"
                    onClick={selectTheme}
                    aria-label="Toggle"
                  >
                    <i className={
                      theme === "Light"
                        ? "fa-solid fa-sun"
                        : "fa-solid fa-moon"
                    }></i>
                  </button>
                  <button className="danger" onClick={ Logout }><i className="fa-solid fa-right-from-bracket"></i></button>
                </div>
              </>
            ) : (
                <>
                  <div className="flex gap-2">
                    <NavLink className={({ isActive }) => `${isActive ? "active" : ""}`} to="/login" end>Login</NavLink>
                    <NavLink className={({ isActive }) => `${isActive ? "active" : ""}`} to="/register" end>Register</NavLink>
                  </div>
              </>
            )}

        </nav>
      </header>

      <main>
        <Outlet />
        </main>
        <footer><div className="flex center">&copy; 2026 AssignMax. All rights reserved.</div></footer>
      </div>
    </>
  );
}

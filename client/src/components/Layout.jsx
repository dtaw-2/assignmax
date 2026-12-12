import { NavLink, Outlet, Link } from "react-router-dom";
import Logo from "../assets/Logo.png"
import { useUser } from "../context/AuthContext";

// this is the header, navigation, and footer that appear on every page
export default function Layout() {
  const { user } = useUser();
  return (
    <>
      <div className="page">
        <header className="site-header">
          <div className="flex align-center gap-2">
          <Link to="/"><img src={Logo} className="navbar-logo-md" /></Link>
          {user ? (
            <>

                  <NavLink className="text-gray" to="/dashboard" end>Home</NavLink>
            </>
            ) : null}
            </div>
          <nav className="nav flex align-center" aria-label="Main navigation">
            {user ? (
              <>
                  <NavLink to="/settings" end><img className="rounded-xl b-1 navbar-logo-sm" src="data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23E5E5E5%22%2F%3E%3Cpath%20d%3D%22M0%200L400%20400M400%200L0%20400%22%20stroke%3D%22%23555555%22%20stroke-opacity%3D%220.25%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20fill%3D%22%23555555%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20'Segoe%20UI'%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%22100%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22central%22%3E%3Ctspan%20x%3D%2250%25%22%20y%3D%22200.0%22%3ELogo%3C%2Ftspan%3E%3C%2Ftext%3E%3C%2Fsvg%3E" /></NavLink>
              </>
            ) : (
              <>
                <ul>
                  <li>
                    <NavLink to="/login" end>Login</NavLink>
                  </li>
                  <li>
                    <NavLink to="/register" end>Register</NavLink>
                  </li>
                </ul>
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

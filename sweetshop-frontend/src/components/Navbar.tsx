import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path ? "text-pink-400" : "text-slate-300";

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="rounded-xl bg-pink-500/10 p-2">🍬</span>
          <div>
            <p className="text-sm font-semibold tracking-tight">Sweet Shop</p>
            <p className="text-xs text-slate-400">Management System</p>
          </div>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link to="/" className={isActive("/")}>
            Dashboard
          </Link>
          {user?.role === "admin" && (
            <Link to="/admin" className={isActive("/admin")}>
              Admin Panel
            </Link>
          )}
          {!user && (
            <>
              <Link to="/login" className={isActive("/login")}>
                Login
              </Link>
              <Link to="/register" className={isActive("/register")}>
                Register
              </Link>
            </>
          )}
          {user && (
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                {user.username} · {user.role}
              </span>
              <button
                onClick={logout}
                className="text-xs text-slate-400 hover:text-pink-400"
              >
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

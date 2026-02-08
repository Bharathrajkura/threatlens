import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  const linkClass =
    "block px-3 py-2 rounded-lg transition";

  return (
    <div className="w-64 bg-slate-800 p-6 hidden md:flex flex-col justify-between">

      <div>
        <h2 className="text-xl font-bold mb-8 text-white">
          🛡 ThreatLens
        </h2>

        <nav className="flex flex-col gap-3 text-slate-300">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-slate-700 text-white"
                  : "hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/scan"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-slate-700 text-white"
                  : "hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            Scan URL
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-slate-700 text-white"
                  : "hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            History
          </NavLink>

        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="mt-10 text-red-400 hover:text-red-300 text-left"
      >
        Logout
      </button>

    </div>
  );
}

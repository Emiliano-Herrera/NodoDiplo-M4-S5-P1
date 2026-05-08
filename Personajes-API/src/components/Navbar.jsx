import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const linkClass = (path) =>
    location.pathname === path
      ? "text-yellow-400 border-b-2 border-yellow-400 pb-1"
      : "text-gray-400 hover:text-yellow-300 transition-colors pb-1";

  return (
    <nav className="bg-black border-b border-yellow-600/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-yellow-400 font-bold text-xl hover:text-yellow-300 transition-colors"
        >
          {/* Logo de React SVG */}
          <svg
            viewBox="-11.5 -10.23174 23 20.46348"
            className="w-8 h-8"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
            <g stroke="#61dafb" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
          <span>Dragon Ball API</span>
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link to="/" className={linkClass("/")}>
            Inicio
          </Link>
          <Link to="/items" className={linkClass("/items")}>
            Personajes
          </Link>
          <Link to="/items/create" className={linkClass("/items/create")}>
            Nuevo
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

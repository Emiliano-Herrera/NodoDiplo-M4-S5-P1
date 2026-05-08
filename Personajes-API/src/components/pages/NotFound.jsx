import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-6xl font-extrabold text-yellow-400 mb-4">404</h1>
    <p className="text-gray-300 text-xl mb-8">Página no encontrada</p>
    <Link
      to="/"
      className="bg-gray-800 hover:bg-gray-700 text-white py-2 px-6 rounded-lg border border-gray-600"
    >
      Volver al inicio
    </Link>
  </div>
);

export default NotFound;

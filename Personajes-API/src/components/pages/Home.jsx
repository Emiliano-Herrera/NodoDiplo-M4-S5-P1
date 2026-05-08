import { Link } from "react-router-dom";

const Home = () => (
  <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 text-center bg-black">
    <div className="max-w-3xl">
      
      <img
        src="https://logos-world.net/wp-content/uploads/2021/02/Dragon-Ball-Logo-1986-1989.png"
        alt="Dragon Ball Logo"
        className="w-72 sm:w-96 mx-auto mb-8 hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]"
      />

      <p className="text-gray-400 max-w-xl mx-auto mb-12 text-lg leading-relaxed">
        Administrá todos los personajes del universo Dragon Ball. Creá, editá y
        descubrí sus transformaciones más poderosas.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/items"
          className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 text-lg"
        >
          Ver personajes
        </Link>
        <Link
          to="/items/create"
          className="bg-black hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-xl transition-all border border-gray-700 hover:border-yellow-500 hover:text-yellow-400"
        >
          Crear nuevo
        </Link>
      </div>
    </div>
  </div>
);

export default Home;

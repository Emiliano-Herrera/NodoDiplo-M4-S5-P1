import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useItems } from '../../context/ItemContext'
import ItemCard from '../ItemCard'

const ItemList = () => {
  const { items, loading, getItems } = useItems()

  useEffect(() => {
    getItems()
  }, [getItems])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-gray-500 text-lg">Cargando personajes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          {/* Logo de Dragon Ball pequeño */}
          <img 
            src="https://logos-world.net/wp-content/uploads/2021/02/Dragon-Ball-Logo-1986-1989.png" 
            alt="Dragon Ball" 
            className="w-10 h-10 object-contain"
          />
          <div>
            <h2 className="text-3xl font-bold text-yellow-400">Personajes</h2>
            <p className="text-gray-500 mt-1 text-sm">Explorá todos los guerreros del universo Dragon Ball</p>
          </div>
        </div>
        
        <Link
          to="/items/create"
          className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold px-5 py-2.5 rounded-lg transition-colors text-sm flex items-center gap-2"
        >
          {/* Icono de + */}
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Nuevo personaje
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="bg-black border border-gray-800 rounded-2xl p-12 text-center">
          {/* Icono de usuarios */}
          <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-gray-700 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          <p className="text-gray-400 text-lg mb-4">No hay personajes aún</p>
          <Link to="/items/create" className="text-yellow-400 hover:text-yellow-300 transition-colors inline-flex items-center gap-1">
            Creá el primer personaje
            {/* Icono flecha */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ItemList
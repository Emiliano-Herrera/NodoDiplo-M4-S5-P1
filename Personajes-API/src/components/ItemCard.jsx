import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import { useItems } from '../context/ItemContext'

const ItemCard = ({ item }) => {
  const { deleteItem } = useItems()

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: '¿Eliminar personaje?',
      text: `Se borrará a ${item.name} permanentemente`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#4b5563',
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
      background: '#000000',
      color: '#e5e5e5'
    })
    if (result.isConfirmed) {
      await deleteItem(item.id)
    }
  }

  return (
    <div className="bg-black rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 group">
      {/* Imagen más alta con object-cover y object-top (de arriba hacia abajo) */}
      <div className="h-80 overflow-hidden bg-gray-900">
        <img 
          src={item.avatar} 
          alt={item.name} 
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x500/000000/ffd700?text=Sin+Imagen'
          }}
        />
      </div>
      
      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold text-yellow-400 truncate">{item.name}</h3>
        
        <div className="space-y-1">
          <p className="text-gray-400 text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>Raza: {item.race || 'Desconocida'}</span>
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <span>Planeta: {item.planet || 'Desconocido'}</span>
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            <span>Poder: {item.powerLevel?.toLocaleString() || '0'}</span>
          </p>
        </div>

        <div className="flex gap-2 pt-2">
          <Link
            to={`/items/${item.id}`}
            className="flex-1 text-center bg-yellow-600 hover:bg-yellow-500 text-black font-semibold py-2.5 rounded-lg text-sm transition-colors"
          >
            Ver detalle
          </Link>
          <Link
            to={`/items/${item.id}/edit`}
            className="flex-1 text-center bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors border border-gray-700"
          >
            Editar
          </Link>
          <button
            onClick={handleDelete}
            className="flex-1 bg-red-900/50 hover:bg-red-800 text-red-400 hover:text-red-300 font-semibold py-2.5 rounded-lg text-sm transition-colors border border-red-900/30"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ItemCard
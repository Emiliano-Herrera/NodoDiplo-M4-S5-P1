import { useEffect, useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useItems } from '../../context/ItemContext'
import TransformationCard from '../TransformationCard'
import Atropos from 'atropos'
import 'atropos/css'

const ItemDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getItem } = useItems()
  const [character, setCharacter] = useState(null)
  const [loadingDetail, setLoadingDetail] = useState(true)
  const atroposRef = useRef(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoadingDetail(true)
      try {
        const data = await getItem(id)
        setCharacter(data)
      } catch (error) {
        navigate('/items')
      } finally {
        setLoadingDetail(false)
      }
    }
    fetchData()
  }, [id])

  useEffect(() => {
    if (!loadingDetail && character && atroposRef.current) {
      const myAtropos = Atropos({
        el: atroposRef.current,
        activeOffset: 40,
        shadow: true,
        shadowOffset: 50,
        shadowScale: 1.05,
        highlight: true,
        rotateXMax: 10,
        rotateYMax: 10,
        duration: 300,
      })

      return () => {
        myAtropos.destroy()
      }
    }
  }, [loadingDetail, character])

  if (loadingDetail) {
    return (
      <div className="flex justify-center items-center min-h-[80vh] bg-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-gray-500">Cargando personaje...</p>
        </div>
      </div>
    )
  }

  if (!character) {
    return (
      <div className="flex justify-center items-center min-h-[80vh] bg-black">
        <div className="text-center">
          <p className="text-red-400 text-xl mb-4">Personaje no encontrado</p>
          <Link to="/items" className="text-yellow-400 hover:underline">
            ← Volver al listado
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Link to="/items" className="text-yellow-400 hover:text-yellow-300 text-sm mb-6 inline-block transition-colors">
          ← Volver al listado
        </Link>

        <div className="bg-black border border-gray-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8">
          
          {/* CONTENEDOR ATROPOS - Imagen COMPLETA (object-contain) */}
          <div className="w-full md:w-80 h-80 md:h-96 shrink-0 bg-gray-900/50 rounded-xl flex items-center justify-center p-2">
            <div 
              className="atropos my-atropos w-full h-full rounded-xl" 
              ref={atroposRef}
            >
              <div className="atropos-scale">
                <div className="atropos-rotate">
                  <div className="atropos-inner flex items-center justify-center bg-gray-900/30">
                    <img
                      src={character.avatar}
                      alt={character.name}
                      className="w-full h-full object-contain rounded-xl p-4"
                      data-atropos-offset="3"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x400/000000/ffd700?text=Sin+Imagen'
                      }}
                    />
                    
                    <div 
                      className="absolute inset-0 bg-linear-to-tr from-yellow-400/0 via-yellow-400/10 to-yellow-400/0 rounded-xl pointer-events-none"
                      data-atropos-offset="5"
                      data-atropos-opacity="0;0.3"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Información del personaje */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-bold text-yellow-400">{character.name}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${character.isAlive ? 'bg-green-900/50 text-green-400 border border-green-700' : 'bg-red-900/50 text-red-400 border border-red-700'}`}>
                {character.isAlive ? 'VIVO' : 'MUERTO'}
              </span>
              {character.isCanon && (
                <span className="px-3 py-1 bg-blue-900/50 text-blue-400 rounded-full text-xs font-bold border border-blue-700">CANON</span>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <p className="text-gray-400"><span className="text-gray-600">Género:</span> {character.gender || 'Desconocido'}</p>
              <p className="text-gray-400"><span className="text-gray-600">Raza:</span> {character.race || 'Desconocida'}</p>
              <p className="text-gray-400"><span className="text-gray-600">Planeta:</span> {character.planet || 'Desconocido'}</p>
              <p className="text-gray-400"><span className="text-gray-600">Afiliación:</span> {character.affiliation || 'Ninguna'}</p>
              <p className="text-gray-400"><span className="text-gray-600">Nivel de poder:</span> {character.powerLevel?.toLocaleString() || '0'}</p>
              <p className="text-gray-400"><span className="text-gray-600">1ra Aparición:</span> {character.firstAppearance || 'Desconocida'}</p>
            </div>
            
            {character.description && (
              <div className="mt-4 bg-gray-900/50 rounded-xl p-4 border border-gray-800">
                <p className="text-gray-500 text-sm mb-1">Descripción</p>
                <p className="text-gray-300 text-sm leading-relaxed">{character.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Técnicas */}
        {character.techniques && character.techniques.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 inline-block mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
              Técnicas
            </h2>
            <div className="flex flex-wrap gap-2">
              {character.techniques.map((tech, idx) => (
                <span key={idx} className="bg-black text-gray-300 px-4 py-2 rounded-lg text-sm border border-gray-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Transformaciones */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 inline-block mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 3 21 3 21 8"></polyline>
              <line x1="4" y1="20" x2="21" y2="3"></line>
              <polyline points="21 16 21 21 16 21"></polyline>
              <line x1="15" y1="15" x2="21" y2="21"></line>
              <line x1="4" y1="4" x2="9" y2="9"></line>
            </svg>
            Transformaciones
          </h2>
          {character.transformations && character.transformations.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {character.transformations.map((trans, idx) => (
                <TransformationCard key={idx} name={trans} />
              ))}
            </div>
          ) : (
            <div className="bg-black border border-gray-800 rounded-xl p-8 text-center">
              <p className="text-gray-500">Este personaje no tiene transformaciones registradas.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ItemDetail
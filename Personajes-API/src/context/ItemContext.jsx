import { createContext, useContext, useState, useCallback } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const ItemContext = createContext()
const API_URL = 'https://69f6d45ca72f01a951b98d7f.mockapi.io/db/v1/characters'

export const useItems = () => {
  const context = useContext(ItemContext)
  if (!context) throw new Error('useItems debe usarse dentro de ItemProvider')
  return context
}

export const ItemProvider = ({ children }) => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)

  const getItems = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await axios.get(API_URL)
      setItems(data)
    } catch {
      toast.error('Error al cargar los personajes')
    } finally {
      setLoading(false)
    }
  }, [])

  const getItem = async (id) => {
    try {
      const { data } = await axios.get(`${API_URL}/${id}`)
      return data
    } catch (error) {
      console.error('Error al obtener personaje:', error)
      toast.error('Personaje no encontrado')
      throw error
    }
  }

  const createItem = async (characterData) => {
    try {
      const { data } = await axios.post(API_URL, characterData)
      toast.success('Personaje creado correctamente')
      await getItems()
      return data
    } catch {
      toast.error('Error al crear el personaje')
      throw new Error('Error al crear')
    }
  }

  const updateItem = async (id, characterData) => {
    try {
      const { data } = await axios.put(`${API_URL}/${id}`, characterData)
      toast.success('Personaje actualizado')
      await getItems()
      return data
    } catch {
      toast.error('Error al actualizar')
      throw new Error('Error al actualizar')
    }
  }

  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      toast.success('Personaje eliminado')
      await getItems()
    } catch {
      toast.error('Error al eliminar')
      throw new Error('Error al eliminar')
    }
  }

  return (
    <ItemContext.Provider value={{ items, loading, getItems, getItem, createItem, updateItem, deleteItem }}>
      {children}
    </ItemContext.Provider>
  )
}
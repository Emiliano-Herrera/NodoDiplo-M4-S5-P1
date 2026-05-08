import { BrowserRouter } from 'react-router-dom'
import { ItemProvider } from './context/ItemContext'
import AppRouter from './router/AppRouter'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <BrowserRouter>
      <ItemProvider>
        <AppRouter />
        <ToastContainer theme="dark" position="bottom-right" autoClose={3000} />
      </ItemProvider>
    </BrowserRouter>
  )
}

export default App
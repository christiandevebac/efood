import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cart from './components/Cart'
import Home from './pages/Home'
import Perfil from './pages/Perfil'
import { store } from './store'
import { GlobalCss } from './styles'

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <GlobalCss />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurante/:id" element={<Perfil />} />
        </Routes>
        <Cart />
      </BrowserRouter>
    </Provider>
  )
}

export default App


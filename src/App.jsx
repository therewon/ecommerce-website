import './App.css'
import Main from './components/Main'
import { CartProvider } from './context/CartContext'
import { Routes, Route } from 'react-router-dom'
import Cart from './components/Cart'
import ProductDetail from './components/ProductDetail'
import NotFound from './components/NotFound'
import Layout from './Layout'
import LoginPage from './components/LoginPage'
import SignPage from './components/SignPage'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'


function App() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <CartProvider>
      <Toaster position='top-center' />
      <Routes>
        <Route path='/' element={<Layout searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>}>
          <Route index element={<Main searchTerm={searchTerm} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
          <Route path='/login' element={<LoginPage />}/>
          <Route path='/signin' element={<SignPage />}/>
          <Route path='/about' element={<AboutPage />}/>
          <Route path='/contact' element={<ContactPage />}/>
        </Route>
      </Routes>
    </CartProvider>
  )
}

export default App

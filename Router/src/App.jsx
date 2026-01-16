import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Componets/Pages/Home'
import About from './Componets/Pages/About'
import Contact from './Componets/Pages/Contact'
import './app.css'
import Navbar from './Componets/Pages/Navbar'
import Product from './Componets/Pages/Product'

function App() {
 

  return (
    <div>
   
    <Navbar/>
      <Routes>
     <Route path='/' element={<Home />} />
     <Route path='/about' element={<About />} />
     <Route path='/contact' element={<Contact />} />
     <Route path='/product' element={<Product />} />


    </Routes>
   </div>
    
  )
}

export default App

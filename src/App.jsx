import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route } from 'react-router-dom'
import Services from './pages/Services'
import Carrers from './pages/Carrers'

//import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import Home from './pages/Home'

//import './App.css'
import Navbar from './Components/Navbar'

function App() {
  

  return (
    <>
      <div>
        <Navbar />
         <Routes>
       <Route path='/' element={<Home />} />

        <Route path='/service' element={<Services />} />
         <Route path='/carrer' element={<Carrers/>} />
         <Route path='/contact' element={<Contact />} />

         <Route path='/contact' element={<Contact />} />



        </Routes>

   
        </div>
    </>
  )
}

export default App

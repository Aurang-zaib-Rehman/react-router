import React from 'react'
import Navbar from './Components/Navbar'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import Contact from './Components/Contact'
import Services from './Components/Services'
import About from './Components/About'
import Home from './Components/home'
import Footer from './Components/Footer'

function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App

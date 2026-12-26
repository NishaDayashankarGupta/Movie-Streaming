import React from 'react'
import { Route , Routes } from 'react-router-dom'

import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import GenrePage from './Pages/GenrePage/GenrePage'
import MovieDetails from './Pages/MovieDetails/MovieDetails'
import Wishlist from './Pages/Wishlist/Wishlist'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/movie/:id' element={<MovieDetails/>} />
      <Route path='/genre/:id/:name' element={<GenrePage/>} />
      <Route path='/wishlist' element={<Wishlist/>}/>
    </Routes>
       
    </>
  )
}

export default App
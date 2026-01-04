import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'
import Contact from './pages/Contact'
import Team from './pages/Team'
import Product from './pages/Product'
import Man from './pages/Man'
import Women from './pages/Women'
import ProductData from './pages/ProductData'
import ProductDetails from './pages/ProductDetails'
import RenderData from './components/RenderData'


const App = () => {
  return (
    <main>
      <Navbar />
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/about/team' element={<Team />} />
          <Route path='/contact' element={<Contact />} />

          <Route path='/product' element={<Product />} />
          {/* <Route path='/product/man' element={<Man />} />
          <Route path='/product/women' element={<Man />} /> */}

          <Route path='/product/man' element={<RenderData name="Man Page" data = {[]} />} />
          <Route path='/product/women' element={<RenderData name="Women Page" data = {[]} />} />


          <Route path='/product/:id' element={<ProductData />} />
          <Route path='/product/:id/details' element={<ProductDetails />} />
          
          <Route path='/*' element={<RenderData name="404 | Page not Found" data={[]} />} />
          
          
      </Routes>
    </main>
  )
}

export default App

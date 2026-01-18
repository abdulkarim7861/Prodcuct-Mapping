import { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Categories from './component/Categories'
import Hero from './component/HeRo'

function App() {
  const products = [
  { id: 1, name: "Smart Watch", price: "$99" },
  { id: 2, name: "Headphones", price: "$59" },
  { id: 3, name: "Shoes", price: "$79" },
  { id: 4, name: "Backpack", price: "$49" },
];

  return (
  <>
    <Navbar/>
    <Hero/>
    <h1 className="products-heading">Products</h1>
    <section className='product-cards'>

      {
        products.map((items)=>{
          return( 
          <div className='product-details'>
            <h2>{items.name}</h2>
            <h4>{items.price}</h4>
          </div>)
        })
      }
    </section>
    <Categories/>
    <Footer/>
  </>
  );
}

export default App

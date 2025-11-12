import React from 'react'
import Hero from '../components/sections/Hero'
import Categories from '../components/sections/Categories'
import Products from '../components/sections/Products'
import Features from '../components/sections/Features'
import Testimonials from '../components/sections/Testimonials'
import Newsletter from '../components/sections/Newsletter'
import About from '../components/sections/About'

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Features />
      <Categories />
      <Products 
        title="New Arrivals"
        subtitle="Discover our latest collection fresh off the runway"
      />
      <Products 
        title="Bestsellers"
        subtitle="Shop our most loved products by thousands of customers"
        filter="bestsellers"
      />
      <Testimonials />
      <About />
      <Newsletter />
    </div>
  )
}

export default Home
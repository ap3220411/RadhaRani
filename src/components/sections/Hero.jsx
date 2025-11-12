import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section 
      className="relative bg-cover bg-center bg-no-repeat py-20 md:py-32"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80)'
      }}
    >
      <div className="container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Your Online Shopping Destination
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          Discover the latest trends in women's fashion, accessories, and more. 
          Shop now and get exclusive deals!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/shop" className="btn-primary inline-block">
            Shop Now
          </Link>
          <Link to="/about" className="btn-secondary inline-block">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
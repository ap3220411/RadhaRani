import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
              alt="About Radharani Ecommerce"
              className="rounded-2xl shadow-xl w-full h-auto"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-dark mb-6">About Radharani Ecommerce</h2>
            <p className="text-gray-600 mb-4 text-lg leading-relaxed">
              Welcome to Radharani Ecommerce, your premier online shopping destination for 
              women's fashion and lifestyle products. We are committed to offering the latest 
              trends in clothing, accessories, footwear, and beauty products at affordable prices.
            </p>
            <p className="text-gray-600 mb-4 text-lg leading-relaxed">
              Our mission is to empower women through fashion and help them express their 
              unique style with confidence. We carefully curate our collections to ensure 
              quality, style, and value for our customers.
            </p>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              With a focus on customer satisfaction, we provide a seamless shopping experience, 
              secure payment options, and prompt delivery services across India.
            </p>
            <Link to="/about" className="btn-primary inline-block">
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
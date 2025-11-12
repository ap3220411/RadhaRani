import React from 'react'
import { Link } from 'react-router-dom'

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Clothing',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1472&q=80',
      description: 'Latest fashion trends'
    },
    {
      id: 2,
      name: 'Footwear',
      image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      description: 'Comfortable & stylish'
    },
    {
      id: 3,
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1476&q=80',
      description: 'Complete your look'
    },
    {
      id: 4,
      name: 'Beauty',
      image: 'https://images.unsplash.com/photo-1556227834-09f1de7a7bfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      description: 'Beauty essentials'
    }
  ]

  return (
    <section className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <h2 className="section-title">Shop By Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div key={category.id} className="card-hover bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-dark mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <Link 
                  to="/shop" 
                  className="btn-primary inline-block text-sm py-2 px-4"
                >
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
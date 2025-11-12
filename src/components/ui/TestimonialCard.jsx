import React from 'react'

const TestimonialCard = ({ testimonial, index }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${
          i < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      ></i>
    ))
  }

  return (
    <div 
      className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
        testimonial.featured ? 'border-2 border-primary-200 relative' : 'border border-gray-100'
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {testimonial.featured && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
            Featured
          </span>
        </div>
      )}
      
      {/* Rating */}
      <div className="flex space-x-1 mb-4">
        {renderStars(testimonial.rating)}
      </div>
      
      {/* Content */}
      <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
        "{testimonial.content}"
      </p>
      
      {/* Author */}
      <div className="flex items-center space-x-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-primary-200"
        />
        <div>
          <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
          <p className="text-gray-500 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
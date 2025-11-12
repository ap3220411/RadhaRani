import React from 'react'
import TestimonialCard from '../ui/TestimonialCard'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Fashion Blogger',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      content: 'The quality of products at Radharani is exceptional! I\'ve been shopping here for months and every piece has exceeded my expectations.',
      featured: true
    },
    {
      id: 2,
      name: 'Anjali Patel',
      role: 'Working Professional',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      content: 'Fast delivery and amazing customer service. The return process was hassle-free when I needed to exchange a size.',
      featured: false
    },
    {
      id: 3,
      name: 'Riya Mehta',
      role: 'College Student',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 4,
      content: 'Affordable fashion that doesn\'t compromise on quality. Perfect for students on a budget!',
      featured: false
    },
    {
      id: 4,
      name: 'Sanjana Reddy',
      role: 'Model',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      rating: 5,
      content: 'As a model, I\'m very particular about fabric quality. Radharani never disappoints! Their collections are always on trend.',
      featured: true
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our lovely customers have to say 
            about their shopping experience with Radharani.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-gradient">50K+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-gradient">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-gradient">10K+</div>
            <div className="text-gray-600">Products Sold</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-gradient">28</div>
            <div className="text-gray-600">Cities Served</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
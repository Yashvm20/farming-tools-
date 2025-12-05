import React from 'react';
import { Users, Target, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[400px] flex items-center justify-center">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071")',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            filter: 'brightness(0.6)'
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About TravelMERN</h1>
          <p className="text-xl max-w-2xl mx-auto">We are passionate about connecting people with the world's most amazing places.</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-4xl font-bold text-gray-900 mb-2">50k+</h3>
            <p className="text-gray-600">Happy Travelers</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md">
            <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-4xl font-bold text-gray-900 mb-2">100+</h3>
            <p className="text-gray-600">Destinations</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md">
            <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-4xl font-bold text-gray-900 mb-2">15</h3>
            <p className="text-gray-600">Years Experience</p>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2010, TravelMERN started with a simple idea: to make travel accessible, easy, and unforgettable for everyone. What began as a small group of friends exploring mountains has grown into a global community of wanderers.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe that travel is the only thing you buy that makes you richer. Our team of expert guides and travel planners work tirelessly to curate experiences that go beyond the ordinary tourist trails.
            </p>
          </div>
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1000" 
              alt="Team working" 
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
import React, { useState } from 'react';
import { Fish, Star, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const FreshwaterFish = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Fish' },
    { id: 'beginner', name: 'Beginner Friendly' },
    { id: 'community', name: 'Community Fish' },
    { id: 'advanced', name: 'Advanced' }
  ];

  const fishCollection = [
    {
      name: 'Guppies',
      category: 'beginner',
      description: 'Colorful, hardy fish perfect for beginners. Active swimmers that breed easily.',
      care: 'Easy',
      tankSize: '10+ gallons',
      image: 'https://images.unsplash.com/photo-1576806021995-9f68eb39f10b?w=600&q=80'
    },
    {
      name: 'Neon Tetras',
      category: 'beginner',
      description: 'Stunning blue and red stripes. Peaceful schooling fish that thrive in groups.',
      care: 'Easy',
      tankSize: '10+ gallons',
      image: 'https://images.unsplash.com/photo-1578313097818-dfe8d38aa758?w=600&q=80'
    },
    {
      name: 'African Cichlids',
      category: 'advanced',
      description: 'Vibrant colors and bold personalities. Active and territorial species.',
      care: 'Moderate',
      tankSize: '30+ gallons',
      image: 'https://images.unsplash.com/photo-1610906745360-921a9e9f2215?w=600&q=80'
    },
    {
      name: 'Betta Fish',
      category: 'beginner',
      description: 'Beautiful flowing fins in stunning colors. Low maintenance solo fish.',
      care: 'Easy',
      tankSize: '5+ gallons',
      image: 'https://images.unsplash.com/photo-1648289204056-df5fe7d30caa?w=600&q=80'
    },
    {
      name: 'Angelfish',
      category: 'community',
      description: 'Elegant and graceful. Peaceful in the right tank setup with proper companions.',
      care: 'Moderate',
      tankSize: '20+ gallons',
      image: 'https://images.unsplash.com/photo-1578313097818-dfe8d38aa758?w=600&q=80'
    },
    {
      name: 'Corydoras Catfish',
      category: 'beginner',
      description: 'Bottom dwellers that help keep tanks clean. Peaceful and social.',
      care: 'Easy',
      tankSize: '10+ gallons',
      image: 'https://images.unsplash.com/photo-1576806021995-9f68eb39f10b?w=600&q=80'
    }
  ];

  const weeklyArrivals = [
    'German Blue Rams - Limited quantity',
    'Premium Grade Cardinal Tetras',
    'Albino Corydoras - New shipment',
    'Super Red Bristlenose Plecos',
    'Koi Angelfish - Show quality'
  ];

  const filteredFish = selectedCategory === 'all' 
    ? fishCollection 
    : fishCollection.filter(fish => fish.category === selectedCategory);

  const handleCallNow = () => {
    window.location.href = 'tel:+16469984707';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Fish className="w-10 h-10 text-cyan-400" />
              <Badge className="bg-cyan-600 text-white border-0">Premium Selection</Badge>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Freshwater Fish Collection</h1>
            <p className="text-xl text-slate-200 mb-8">
              Healthy, vibrant fish from trusted suppliers. Expert care advice for beginners and enthusiasts alike.
            </p>
          </div>
        </div>
      </section>

      {/* This Week's Arrivals */}
      <section className="py-12 bg-cyan-600 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">🆕 This Week's Fresh Arrivals</h2>
              <p className="text-cyan-100">New shipments just landed! Call for availability</p>
            </div>
            <Button 
              onClick={handleCallNow}
              className="bg-white text-cyan-600 hover:bg-slate-100 font-semibold px-8 py-6 text-lg whitespace-nowrap"
            >
              Call for Stock
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {weeklyArrivals.map((arrival, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{arrival}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category.id 
                    ? 'bg-cyan-600 text-white hover:bg-cyan-700' 
                    : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-300'
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Fish Collection */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFish.map((fish, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-slate-200">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={fish.image} 
                    alt={fish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={`${
                      fish.care === 'Easy' ? 'bg-emerald-600' : 'bg-amber-600'
                    } text-white border-0`}>
                      {fish.care} Care
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-slate-900">{fish.name}</h3>
                  <p className="text-slate-600 mb-4">{fish.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Min. Tank Size:</span>
                      <span className="font-semibold text-slate-900">{fish.tankSize}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Care Level:</span>
                      <span className="font-semibold text-slate-900">{fish.care}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Care Tips */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Info className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
              <h2 className="text-4xl font-bold mb-4 text-slate-900">Freshwater Fish Care Tips</h2>
              <p className="text-xl text-slate-600">Essential knowledge for healthy, happy fish</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-slate-900">Tank Cycling</h3>
                  <p className="text-slate-600">
                    Always cycle your tank for 4-6 weeks before adding fish. This establishes beneficial bacteria 
                    that process waste and keep your water safe.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-slate-900">Water Parameters</h3>
                  <p className="text-slate-600">
                    Test your water weekly. Most freshwater fish thrive in pH 6.5-7.5, with temperature 
                    between 75-80°F. Bring us a water sample for free testing!
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-slate-900">Feeding Schedule</h3>
                  <p className="text-slate-600">
                    Feed small amounts 1-2 times daily. Remove uneaten food after 5 minutes to maintain 
                    water quality. Variety is key for optimal health.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-slate-900">Tank Maintenance</h3>
                  <p className="text-slate-600">
                    Change 25% of water weekly. Clean decorations monthly. Never replace all water at once 
                    or over-clean your filter to preserve beneficial bacteria.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Questions About Our Fish?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Our knowledgeable staff is here to help you choose the perfect fish for your aquarium
          </p>
          <Button 
            onClick={handleCallNow}
            size="lg"
            className="bg-cyan-600 hover:bg-cyan-700 text-white text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-cyan-600/50 transition-all duration-300 hover:scale-105"
          >
            Call (646) 998-4707
          </Button>
        </div>
      </section>
    </div>
  );
};

export default FreshwaterFish;

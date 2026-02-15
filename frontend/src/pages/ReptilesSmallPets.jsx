import React from 'react';
import { Bird, Rabbit, Scale } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const ReptilesSmallPets = () => {
  const categories = [
    {
      title: 'Birds',
      icon: <Bird className="w-12 h-12" />,
      description: 'Beautiful, social companions with vibrant personalities',
      animals: ['Parakeets', 'Cockatiels', 'Canaries', 'Finches'],
      supplies: ['Cages & Habitats', 'Premium Bird Food', 'Toys & Perches', 'Health Supplements']
    },
    {
      title: 'Small Mammals',
      icon: <Rabbit className="w-12 h-12" />,
      description: 'Adorable, low-maintenance pets perfect for families',
      animals: ['Hamsters', 'Guinea Pigs', 'Rabbits', 'Gerbils'],
      supplies: ['Cages & Bedding', 'Nutritious Food', 'Exercise Wheels', 'Chew Toys']
    },
    {
      title: 'Reptiles',
      icon: <Scale className="w-12 h-12" />,
      description: 'Fascinating exotic pets with unique care requirements',
      animals: ['Bearded Dragons', 'Leopard Geckos', 'Ball Pythons', 'Turtles'],
      supplies: ['Terrariums', 'Heat & UV Lighting', 'Substrates', 'Live & Frozen Food']
    }
  ];

  const careTips = [
    {
      category: 'Birds',
      tips: [
        'Provide spacious cages with horizontal bars for climbing',
        'Offer varied diet including seeds, pellets, and fresh vegetables',
        'Allow supervised out-of-cage time daily for exercise',
        'Keep away from drafts, fumes, and temperature extremes'
      ]
    },
    {
      category: 'Small Mammals',
      tips: [
        'Clean cages weekly with pet-safe cleaners',
        'Provide hiding spots and enrichment activities',
        'Handle gently and consistently to build trust',
        'Regular vet checkups for dental and health monitoring'
      ]
    },
    {
      category: 'Reptiles',
      tips: [
        'Maintain proper temperature gradients and humidity',
        'Use appropriate UVB lighting for species requirements',
        'Research species-specific dietary needs carefully',
        'Provide adequate space and environmental enrichment'
      ]
    }
  ];

  const handleCallNow = () => {
    window.location.href = 'tel:+16469984707';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Reptiles & Small Pets</h1>
            <p className="text-xl text-slate-200 mb-8">
              From feathered friends to scaled companions, find everything you need for your exotic and small pets.
            </p>
            <Button 
              onClick={handleCallNow}
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-amber-600/50 transition-all duration-300 hover:scale-105"
            >
              Check Current Availability
            </Button>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="relative -mt-12 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1611246718510-b87307002e10?w=1200&q=80" 
              alt="Beautiful Bird"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Our Pet Selection</h2>
            <p className="text-xl text-slate-600">Quality animals and expert care advice</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-slate-200">
                <CardContent className="p-8">
                  <div className="text-amber-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">{category.title}</h3>
                  <p className="text-slate-600 mb-6">{category.description}</p>
                  
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-slate-900 mb-2">Available Animals:</p>
                    <ul className="space-y-1">
                      {category.animals.map((animal, idx) => (
                        <li key={idx} className="text-slate-600 text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                          {animal}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-slate-200">
                    <p className="text-sm font-semibold text-slate-900 mb-2">Supplies Available:</p>
                    <ul className="space-y-1">
                      {category.supplies.map((supply, idx) => (
                        <li key={idx} className="text-slate-600 text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                          {supply}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Care Tips Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Essential Care Tips</h2>
            <p className="text-xl text-slate-600">Proper care for happy, healthy pets</p>
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {careTips.map((section, index) => (
              <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-3">
                    <span className="w-10 h-10 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    {section.category} Care
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {section.tips.map((tip, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-slate-50 p-4 rounded-lg">
                        <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600">{tip}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-slate-900">Why Choose The Pet Store?</h2>
              <p className="text-xl text-slate-600">Your neighborhood experts in exotic pet care</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-amber-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-slate-900">Healthy Animals</h3>
                  <p className="text-slate-600">
                    We source from reputable breeders and ensure all animals are healthy, well-socialized, 
                    and ready for their new homes.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-slate-900">Expert Guidance</h3>
                  <p className="text-slate-600">
                    Our knowledgeable staff provides honest advice on care requirements, ensuring you're 
                    prepared for your new pet.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-cyan-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-slate-900">Complete Supplies</h3>
                  <p className="text-slate-600">
                    From habitats to food to enrichment toys, we carry everything you need in one 
                    convenient location.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-slate-900">Ongoing Support</h3>
                  <p className="text-slate-600">
                    Questions after your purchase? We're here to help! Stop by or call us anytime for 
                    care advice.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your New Companion?</h2>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Visit us today to meet our animals and get expert advice on finding the perfect pet for your family
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={handleCallNow}
              size="lg"
              className="bg-white text-amber-900 hover:bg-slate-100 text-lg px-8 py-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              Call (646) 998-4707
            </Button>
            <Button 
              onClick={() => window.open('https://maps.google.com/?q=1954+3rd+Ave,+New+York,+NY+10029', '_blank')}
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white text-lg px-8 py-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105"
            >
              Visit Us Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReptilesSmallPets;

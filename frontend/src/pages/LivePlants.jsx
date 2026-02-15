import React from 'react';
import { Leaf, Lightbulb, Droplets, Sun } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const LivePlants = () => {
  const plantCategories = [
    {
      title: 'Beginner-Friendly Plants',
      description: 'Hardy plants that thrive with minimal care',
      plants: [
        {
          name: 'Java Fern',
          difficulty: 'Easy',
          lighting: 'Low to Medium',
          description: 'Hardy plant that grows attached to driftwood or rocks. Perfect for beginners.',
          benefits: 'Slow-growing, low maintenance, fish-safe'
        },
        {
          name: 'Anubias',
          difficulty: 'Easy',
          lighting: 'Low',
          description: 'Tough, broad-leafed plant that tolerates almost any condition.',
          benefits: 'Extremely hardy, great for low-tech tanks'
        },
        {
          name: 'Amazon Sword',
          difficulty: 'Easy',
          lighting: 'Medium',
          description: 'Large rosette plant that creates a stunning centerpiece.',
          benefits: 'Fast-growing, excellent water purifier'
        }
      ]
    },
    {
      title: 'Aquascaping Plants',
      description: 'Create stunning underwater landscapes',
      plants: [
        {
          name: 'Dwarf Hair Grass',
          difficulty: 'Moderate',
          lighting: 'High',
          description: 'Carpeting plant that creates lush green lawns in your aquarium.',
          benefits: 'Beautiful foreground, spreads naturally'
        },
        {
          name: 'Rotala',
          difficulty: 'Moderate',
          lighting: 'Medium to High',
          description: 'Colorful stem plant available in red and green varieties.',
          benefits: 'Adds height and color, fast-growing'
        },
        {
          name: 'Monte Carlo',
          difficulty: 'Moderate',
          lighting: 'Medium to High',
          description: 'Small-leafed carpeting plant for professional-looking aquascapes.',
          benefits: 'Dense carpet formation, vibrant green'
        }
      ]
    },
    {
      title: 'Low-Maintenance Options',
      description: 'Perfect for busy aquarium owners',
      plants: [
        {
          name: 'Java Moss',
          difficulty: 'Easy',
          lighting: 'Low to Medium',
          description: 'Versatile moss that grows on any surface. Great for breeding tanks.',
          benefits: 'No substrate needed, very adaptable'
        },
        {
          name: 'Marimo Moss Balls',
          difficulty: 'Easy',
          lighting: 'Low',
          description: 'Unique spherical algae that requires minimal care.',
          benefits: 'Natural water filter, unique appearance'
        },
        {
          name: 'Hornwort',
          difficulty: 'Easy',
          lighting: 'Medium',
          description: 'Fast-growing floating or planted stem plant.',
          benefits: 'Excellent for removing excess nutrients'
        }
      ]
    }
  ];

  const careTips = [
    {
      icon: <Sun className="w-8 h-8" />,
      title: 'Lighting Requirements',
      description: 'Low light: 1-2 watts/gallon. Medium: 2-3 watts/gallon. High: 3-5 watts/gallon. Use LED lights for energy efficiency and spectrum control.'
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: 'Water Quality',
      description: 'Most plants thrive in pH 6.5-7.5 with moderate hardness. Regular water changes and CO2 supplementation boost growth significantly.'
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Nutrients & Fertilization',
      description: 'Use root tabs for rooted plants and liquid fertilizers for water column feeders. Balance is key to prevent algae growth.'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Substrate Choice',
      description: 'Use aquarium soil or sand with root tabs. Avoid coarse gravel that can damage delicate roots. Depth should be 2-3 inches minimum.'
    }
  ];

  const handleCallNow = () => {
    window.location.href = 'tel:+16469984707';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-10 h-10 text-emerald-400" />
              <Badge className="bg-emerald-600 text-white border-0">Live & Healthy</Badge>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Live Aquarium Plants</h1>
            <p className="text-xl text-slate-200 mb-8">
              Transform your aquarium with beautiful, healthy live plants. From beginner-friendly to advanced aquascaping varieties.
            </p>
            <Button 
              onClick={handleCallNow}
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-emerald-600/50 transition-all duration-300 hover:scale-105"
            >
              Check Plant Availability
            </Button>
          </div>
        </div>
      </section>

      {/* Hero Image Section */}
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="relative -mt-12 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1648289204056-df5fe7d30caa?w=1200&q=80" 
              alt="Beautiful Planted Aquarium"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Plant Categories */}
      {plantCategories.map((category, categoryIndex) => (
        <section key={categoryIndex} className={`py-16 ${categoryIndex % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-slate-900">{category.title}</h2>
              <p className="text-xl text-slate-600">{category.description}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {category.plants.map((plant, plantIndex) => (
                <Card key={plantIndex} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-slate-200">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-slate-900">{plant.name}</h3>
                      <Badge className={`${
                        plant.difficulty === 'Easy' 
                          ? 'bg-emerald-600' 
                          : 'bg-amber-600'
                      } text-white border-0 whitespace-nowrap ml-2`}>
                        {plant.difficulty}
                      </Badge>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                        <Sun className="w-4 h-4" />
                        <span>Lighting: <span className="font-semibold text-slate-900">{plant.lighting}</span></span>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-4">{plant.description}</p>
                    
                    <div className="pt-4 border-t border-slate-200">
                      <p className="text-sm text-slate-500 mb-1">Benefits:</p>
                      <p className="text-sm font-semibold text-emerald-700">{plant.benefits}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Educational Section */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How to Choose the Right Aquarium Plants</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Success with live plants depends on understanding their needs and your tank conditions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {careTips.map((tip, index) => (
              <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-emerald-400 mb-4 flex justify-center">
                    {tip.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{tip.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Water Care Tips */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-slate-900">Lighting & Water Tips for Healthy Plants</h2>
            
            <div className="space-y-8">
              <Card className="border-l-4 border-l-emerald-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">Lighting Duration</h3>
                  <p className="text-slate-600 mb-2">
                    Keep lights on for 8-10 hours daily. Too much light causes algae, too little stunts growth. 
                    Use a timer for consistency.
                  </p>
                  <p className="text-sm text-emerald-700 font-semibold mt-3">
                    💡 Pro Tip: Start with 6 hours and gradually increase to find the sweet spot for your tank.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-cyan-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">CO2 Supplementation</h3>
                  <p className="text-slate-600 mb-2">
                    While not required for all plants, CO2 dramatically improves growth and color. 
                    Pressurized systems work best, but DIY methods can also be effective.
                  </p>
                  <p className="text-sm text-cyan-700 font-semibold mt-3">
                    💡 Pro Tip: Start with easy plants before investing in CO2 equipment.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-teal-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">Pruning & Maintenance</h3>
                  <p className="text-slate-600 mb-2">
                    Trim dead leaves promptly to prevent decay. Regular pruning encourages bushier growth. 
                    Remove algae-covered leaves and clean plant surfaces gently.
                  </p>
                  <p className="text-sm text-teal-700 font-semibold mt-3">
                    💡 Pro Tip: Use sharp aquarium scissors for clean cuts that heal quickly.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-600 border-slate-200">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">Algae Prevention</h3>
                  <p className="text-slate-600 mb-2">
                    Balance light, nutrients, and CO2 to prevent algae. Introduce algae-eating fish or shrimp. 
                    Never place tanks in direct sunlight.
                  </p>
                  <p className="text-sm text-emerald-700 font-semibold mt-3">
                    💡 Pro Tip: Fast-growing plants naturally outcompete algae for nutrients.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-emerald-900 to-teal-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Add Live Plants to Your Aquarium?</h2>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Visit us today and our plant experts will help you choose the perfect plants for your setup
          </p>
          <Button 
            onClick={handleCallNow}
            size="lg"
            className="bg-white text-emerald-900 hover:bg-slate-100 text-lg px-8 py-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            Call (646) 998-4707
          </Button>
        </div>
      </section>
    </div>
  );
};

export default LivePlants;

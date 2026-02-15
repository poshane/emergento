import React from 'react';
import { Phone, MapPin, Star, ArrowRight, Fish, Leaf, Wrench, Award, Clock, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Link } from 'react-router-dom';

const Home = () => {
  const handleCallNow = () => {
    window.location.href = 'tel:+16469984707';
  };

  const handleGetDirections = () => {
    window.open('https://maps.google.com/?q=1954+3rd+Ave,+New+York,+NY+10029', '_blank');
  };

  const features = [
    {
      icon: <Fish className="w-8 h-8" />,
      title: "Premium Freshwater Fish",
      description: "Extensive selection of healthy, vibrant tropical fish from trusted suppliers"
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Live Aquarium Plants",
      description: "Beautiful aquascaping plants for beginners and experienced hobbyists"
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Expert Tank Setup",
      description: "Professional guidance for your first tank or advanced aquascaping projects"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Knowledgeable Staff",
      description: "Friendly experts who care about your pets and aquarium success"
    }
  ];

  const reviews = [
    {
      name: "Maria Rodriguez",
      rating: 5,
      text: "Best fish store in the area! Staff helped me set up my first aquarium and all my fish are thriving."
    },
    {
      name: "James Chen",
      rating: 5,
      text: "Great selection of live plants and fish. Fair prices and excellent customer service."
    },
    {
      name: "Lisa Thompson",
      rating: 5,
      text: "Been coming here for years. Always clean, well-stocked, and the staff knows their stuff!"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1578313097818-dfe8d38aa758?w=1920&q=80" 
            alt="Professional Aquarium"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70"></div>
        </div>
        
        <div className="container mx-auto px-4 z-10 text-white">
          <div className="max-w-3xl">
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 mb-6 animate-fade-in">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-semibold">4.4 Rating</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Users className="w-5 h-5" />
                <span className="font-semibold">320+ Reviews</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Award className="w-5 h-5" />
                <span className="font-semibold">Family-Owned</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-slide-up">
              East Harlem's Trusted <span className="text-cyan-400">Freshwater Fish</span> & Aquarium Specialists
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-slate-200 animate-slide-up-delay">
              Over 300+ 5-Star Reviews. Premium Fish, Live Plants & Expert Tank Setup.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up-delay-2">
              <Button 
                size="lg" 
                onClick={handleCallNow}
                className="bg-cyan-600 hover:bg-cyan-700 text-white text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-cyan-600/50 transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button 
                size="lg" 
                onClick={handleGetDirections}
                variant="outline"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white text-lg px-8 py-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Get Directions
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/70 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Why Choose The Pet Store?</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Your neighborhood experts in freshwater aquariums and pet care
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-slate-200 bg-white"
              >
                <CardContent className="p-6">
                  <div className="mb-4 text-cyan-600 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-slate-900">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Specialties Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Our Specialties</h2>
            <p className="text-xl text-slate-600">Explore our expert services and products</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Freshwater Fish */}
            <Link to="/fish" className="group">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1576806021995-9f68eb39f10b?w=800&q=80" 
                  alt="Freshwater Fish"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Freshwater Fish</h3>
                  <p className="mb-4 text-slate-200">Guppies, Tetras, Cichlids, Bettas & More</p>
                  <div className="flex items-center text-cyan-400 group-hover:gap-3 gap-2 transition-all">
                    <span className="font-semibold">Explore Collection</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Live Plants */}
            <Link to="/plants" className="group">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1648289204056-df5fe7d30caa?w=800&q=80" 
                  alt="Live Aquarium Plants"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Live Plants</h3>
                  <p className="mb-4 text-slate-200">Beautiful Aquascaping Plants for All Levels</p>
                  <div className="flex items-center text-cyan-400 group-hover:gap-3 gap-2 transition-all">
                    <span className="font-semibold">View Plants</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Tank Setup */}
            <Link to="/tank-setup" className="group">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1610906745360-921a9e9f2215?w=800&q=80" 
                  alt="Tank Setup"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Tank Setup</h3>
                  <p className="mb-4 text-slate-200">Professional Guidance & Consultation</p>
                  <div className="flex items-center text-cyan-400 group-hover:gap-3 gap-2 transition-all">
                    <span className="font-semibold">Get Started</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Trusted by 300+ Customers</h2>
            <p className="text-xl text-slate-300">See what our community says</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-200 mb-4 italic">"{review.text}"</p>
                  <p className="font-semibold text-cyan-400">{review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Store Info Section */}
      <section className="py-20 bg-cyan-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <MapPin className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Visit Us</h3>
              <p className="text-cyan-100">1954 3rd Ave<br />New York, NY 10029</p>
            </div>
            <div>
              <Phone className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <a href="tel:+16469984707" className="text-cyan-100 hover:text-white transition-colors text-lg">
                (646) 998-4707
              </a>
            </div>
            <div>
              <Clock className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Store Hours</h3>
              <p className="text-cyan-100">
                Mon–Sat: 10:00 AM – 7:00 PM<br />
                Sunday: 11:00 AM – 5:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Aquarium Journey?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Visit us today and let our experts help you create the perfect aquatic environment
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              onClick={handleCallNow}
              className="bg-cyan-600 hover:bg-cyan-700 text-white text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-cyan-600/50 transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call (646) 998-4707
            </Button>
            <Button 
              size="lg" 
              onClick={handleGetDirections}
              variant="outline"
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white text-lg px-8 py-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Get Directions
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

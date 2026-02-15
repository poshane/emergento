import React, { useState } from 'react';
import { Wrench, CheckCircle, AlertCircle, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

const TankSetup = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Frontend validation
    if (!formData.name || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Show success message
    toast.success('Consultation request received! We\'ll contact you within 24 hours.');
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const services = [
    {
      title: 'Beginner Tank Guidance',
      icon: <CheckCircle className="w-8 h-8" />,
      description: 'First aquarium? We\'ll guide you through choosing the right tank size, selecting compatible fish, and understanding the nitrogen cycle.',
      includes: ['Tank size recommendations', 'Fish compatibility advice', 'Cycling process explained', 'Budget planning']
    },
    {
      title: 'Equipment Recommendations',
      icon: <Wrench className="w-8 h-8" />,
      description: 'Get expert advice on filters, heaters, lighting, and all essential equipment for your specific setup and budget.',
      includes: ['Filter sizing', 'Heater selection', 'Lighting options', 'Substrate choices']
    },
    {
      title: 'Water Care & Testing',
      icon: <AlertCircle className="w-8 h-8" />,
      description: 'Learn proper water maintenance, testing procedures, and how to keep your aquarium parameters stable for healthy fish.',
      includes: ['Free water testing in-store', 'Parameter guidelines', 'Maintenance schedule', 'Problem troubleshooting']
    }
  ];

  const setupSteps = [
    {
      step: '1',
      title: 'Choose Your Tank',
      description: 'Select appropriate tank size based on space, budget, and fish preferences. Larger tanks are actually easier for beginners.'
    },
    {
      step: '2',
      title: 'Install Equipment',
      description: 'Set up filter, heater, lighting, and substrate. We\'ll help you choose quality equipment that fits your needs.'
    },
    {
      step: '3',
      title: 'Cycle Your Tank',
      description: 'Allow 4-6 weeks for beneficial bacteria to establish. This crucial step ensures a safe environment for fish.'
    },
    {
      step: '4',
      title: 'Add Fish Gradually',
      description: 'Start with hardy fish and add slowly over several weeks. Monitor water parameters closely during this phase.'
    }
  ];

  const commonMistakes = [
    {
      mistake: 'Adding Fish Too Soon',
      solution: 'Always cycle your tank for 4-6 weeks before adding fish. Test water parameters to confirm cycling is complete.'
    },
    {
      mistake: 'Overfeeding',
      solution: 'Feed only what fish can consume in 2-3 minutes. Excess food pollutes water and can cause ammonia spikes.'
    },
    {
      mistake: 'Overstocking',
      solution: 'Follow the 1 inch of fish per gallon rule. Research adult sizes before purchasing to avoid overcrowding.'
    },
    {
      mistake: 'Inadequate Filtration',
      solution: 'Choose a filter rated for 2x your tank size. Good filtration is essential for water quality and fish health.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-cyan-900 to-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Wrench className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Professional Aquarium Setup & Guidance</h1>
            <p className="text-xl text-slate-200 mb-8">
              Expert consultation to help you create the perfect aquatic environment. From beginner basics to advanced aquascaping.
            </p>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="relative -mt-12 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1610906745360-921a9e9f2215?w=1200&q=80" 
              alt="Professional Aquarium Setup"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Our Setup Services</h2>
            <p className="text-xl text-slate-600">Comprehensive guidance for aquarium success</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-slate-200">
                <CardContent className="p-8">
                  <div className="text-cyan-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">{service.title}</h3>
                  <p className="text-slate-600 mb-6">{service.description}</p>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-slate-900 mb-2">Includes:</p>
                    {service.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Setup Steps */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Your Aquarium Journey</h2>
            <p className="text-xl text-slate-600">Follow these steps for a successful setup</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {setupSteps.map((item, index) => (
                <Card key={index} className="border-l-4 border-l-cyan-600 border-slate-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-cyan-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2 text-slate-900">{item.title}</h3>
                        <p className="text-slate-600">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <AlertCircle className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Avoid Common Mistakes</h2>
            <p className="text-xl text-slate-600">Learn from the most frequent aquarium setup errors</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {commonMistakes.map((item, index) => (
              <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-bold text-slate-900">{item.mistake}</h3>
                  </div>
                  <div className="flex items-start gap-3 pl-8">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                    <p className="text-slate-600">{item.solution}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Schedule Your Setup Consultation</h2>
              <p className="text-xl text-slate-300">
                Get personalized advice from our aquarium experts. We'll help you every step of the way.
              </p>
            </div>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-white mb-2 block">Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:border-cyan-500 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-white mb-2 block">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="(646) 998-4707"
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:border-cyan-500 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-white mb-2 block">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:border-cyan-500 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-white mb-2 block">Tell Us About Your Project</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="What size tank are you considering? What type of fish interest you? Any specific questions?"
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:border-cyan-500 focus:ring-cyan-500 resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white text-lg py-6 rounded-lg shadow-lg hover:shadow-cyan-600/50 transition-all duration-300 hover:scale-105"
                  >
                    Request Consultation
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-white/10 text-center">
                  <p className="text-slate-300 mb-4">Prefer to call us directly?</p>
                  <Button 
                    onClick={() => window.location.href = 'tel:+16469984707'}
                    variant="outline"
                    size="lg"
                    className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call (646) 998-4707
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-12 bg-cyan-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold mb-2">Free Water Testing Available</h3>
          <p className="text-lg text-cyan-100">
            Bring a water sample to our store for complimentary testing and analysis
          </p>
        </div>
      </section>
    </div>
  );
};

export default TankSetup;

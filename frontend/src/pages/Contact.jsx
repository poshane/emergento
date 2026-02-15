import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { toast } from 'sonner';

const Contact = () => {
  const [emailFormData, setEmailFormData] = useState({
    email: ''
  });

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    
    if (!emailFormData.email) {
      toast.error('Please enter your email address');
      return;
    }

    toast.success('Thanks for subscribing! You\'ll receive our weekly arrivals newsletter.');
    
    setEmailFormData({ email: '' });
  };

  const handleEmailChange = (e) => {
    setEmailFormData({ email: e.target.value });
  };

  const faqs = [
    {
      question: 'Do you offer water testing?',
      answer: 'Yes! We offer FREE water testing in-store. Bring a water sample in a clean container, and we\'ll test it for pH, ammonia, nitrite, nitrate, and other key parameters. We\'ll also provide advice on any adjustments needed.'
    },
    {
      question: 'Do you help with first tank setup?',
      answer: 'Absolutely! Our staff provides comprehensive guidance for first-time aquarium owners. We\'ll help you choose the right tank size, equipment, fish, and walk you through the cycling process. We want your first aquarium experience to be successful!'
    },
    {
      question: 'Do you carry live aquarium plants?',
      answer: 'Yes, we have a great selection of live aquarium plants including beginner-friendly varieties like Java Fern and Anubias, as well as more advanced aquascaping plants. Stock varies, so call ahead if you\'re looking for something specific.'
    },
    {
      question: 'What fish are best for beginners?',
      answer: 'We recommend hardy, peaceful fish like Guppies, Platies, Neon Tetras, and Corydoras Catfish for beginners. These species are forgiving of minor water quality fluctuations and easy to care for. Stop by and we\'ll help you choose compatible fish for your setup.'
    },
    {
      question: 'Do you accept returns or exchanges?',
      answer: 'We want you to be happy with your purchase! For live animals, please bring them back within 24 hours with your receipt and a water sample if there are any issues. For supplies and equipment, we accept returns within 14 days with receipt in original packaging.'
    },
    {
      question: 'Do you have parking nearby?',
      answer: 'Yes! There is street parking available on 3rd Avenue and surrounding streets. We\'re also accessible via public transportation - the 6 train stops at 103rd Street, just a short walk away.'
    }
  ];

  const storeInfo = {
    address: '1954 3rd Ave, New York, NY 10029',
    phone: '(646) 998-4707',
    email: 'info@thepetstoreeharlem.com',
    hours: {
      weekday: 'Monday – Saturday: 10:00 AM – 7:00 PM',
      weekend: 'Sunday: 11:00 AM – 5:00 PM'
    }
  };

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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Visit Us Today</h1>
            <p className="text-xl text-slate-200 mb-8">
              Located in the heart of East Harlem, serving Upper Manhattan and surrounding NYC neighborhoods.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-slate-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-600 transition-colors duration-300">
                  <MapPin className="w-8 h-8 text-cyan-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Visit Us</h3>
                <p className="text-slate-600 mb-4">{storeInfo.address}</p>
                <Button 
                  onClick={() => window.open('https://maps.google.com/?q=1954+3rd+Ave,+New+York,+NY+10029', '_blank')}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white"
                >
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-slate-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600 transition-colors duration-300">
                  <Phone className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Call Us</h3>
                <p className="text-slate-600 mb-4">{storeInfo.phone}</p>
                <Button 
                  onClick={() => window.location.href = 'tel:+16469984707'}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Call Now
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-slate-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-600 transition-colors duration-300">
                  <Clock className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">Store Hours</h3>
                <p className="text-slate-600 text-sm mb-2">{storeInfo.hours.weekday}</p>
                <p className="text-slate-600 text-sm">{storeInfo.hours.weekend}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-slate-900">Find Us on the Map</h2>
            <Card className="overflow-hidden shadow-xl border-slate-200">
              <div className="w-full h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3020.0771234567890!2d-73.94194!3d40.79164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f5d0b0b0b0b0%3A0x0!2s1954%203rd%20Ave%2C%20New%20York%2C%20NY%2010029!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Pet Store Location"
                ></iframe>
              </div>
            </Card>
            <div className="mt-8 text-center">
              <p className="text-slate-600 text-lg mb-4">
                Conveniently located in East Harlem, easily accessible by subway (6 train to 103rd St) or car with street parking available.
              </p>
              <p className="text-sm text-slate-500">
                <strong>Serving:</strong> East Harlem, Upper Manhattan, Harlem, Upper East Side, and surrounding NYC neighborhoods
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Arrivals Newsletter */}
      <section className="py-16 bg-gradient-to-br from-cyan-600 to-teal-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Mail className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">Get Weekly Fish Arrival Updates</h2>
            <p className="text-xl text-cyan-100 mb-8">
              Be the first to know when new fish arrive! Subscribe to our weekly newsletter for arrival notifications and special offers.
            </p>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <Input
                      type="email"
                      name="email"
                      value={emailFormData.email}
                      onChange={handleEmailChange}
                      placeholder="Enter your email address"
                      required
                      className="bg-white/10 border-white/30 text-white placeholder:text-cyan-200 focus:border-white focus:ring-white h-12 text-base"
                    />
                  </div>
                  <Button 
                    type="submit"
                    size="lg"
                    className="bg-white text-cyan-600 hover:bg-slate-100 font-semibold px-8 h-12 whitespace-nowrap"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Subscribe
                  </Button>
                </form>
                <p className="text-sm text-cyan-100 mt-4">
                  We respect your privacy. Unsubscribe anytime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-slate-900">Frequently Asked Questions</h2>
              <p className="text-xl text-slate-600">Got questions? We've got answers!</p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-slate-50 rounded-lg border border-slate-200 px-6"
                >
                  <AccordionTrigger className="text-left text-lg font-semibold text-slate-900 hover:text-cyan-600 transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-12 text-center">
              <Card className="bg-slate-50 border-slate-200">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">Still Have Questions?</h3>
                  <p className="text-slate-600 mb-6">
                    Our friendly staff is here to help! Give us a call or stop by the store.
                  </p>
                  <Button 
                    onClick={() => window.location.href = 'tel:+16469984707'}
                    size="lg"
                    className="bg-cyan-600 hover:bg-cyan-700 text-white"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call (646) 998-4707
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Local SEO Section */}
      <section className="py-12 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold mb-4">Your Neighborhood Pet Store in East Harlem</h3>
          <p className="text-slate-300 max-w-3xl mx-auto">
            Proudly serving East Harlem, Upper Manhattan, Harlem, Spanish Harlem, Upper East Side, and all surrounding 
            New York City neighborhoods with quality pets, aquarium supplies, and expert advice since day one. 
            Stop by and experience the difference of a locally-owned, community-focused pet store.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;

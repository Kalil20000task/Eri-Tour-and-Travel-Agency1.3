import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { MapPin, Clock, Users, Star, ArrowRight } from 'lucide-react';

export function Homepage() {
  const popularPackages = [
    {
      id: 1,
      title: "Uganda Gorilla Trekking Safari",
      destination: "Bwindi Impenetrable Forest, Uganda",
      duration: "5 Days",
      price: "$2,499",
      originalPrice: "$2,899",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1658012756033-f7e3313341c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjB3aWxkbGlmZSUyMGdvcmlsbGElMjBzYWZhcml8ZW58MXx8fHwxNzU1ODQ0Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Experience the magic of mountain gorillas in their natural habitat with expert guides.",
      features: ["Gorilla Permits", "Lodge Stay", "Expert Guide", "All Meals"]
    },
    {
      id: 2,
      title: "East African Wildlife Circuit",
      destination: "Uganda, Kenya & Tanzania",
      duration: "14 Days",
      price: "$4,299",
      originalPrice: "$4,899",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1667209998982-940410cf20e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXN0JTIwYWZyaWNhJTIwc2F2YW5uYSUyMHdpbGRsaWZlfGVufDF8fHx8MTc1NTg0NDc5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Comprehensive wildlife safari across three East African countries with diverse ecosystems.",
      features: ["Big 5 Safari", "Luxury Lodges", "Private Guide", "All Permits"]
    },
    {
      id: 3,
      title: "Rwanda Gorilla & Culture Experience",
      destination: "Volcanoes National Park, Rwanda",
      duration: "7 Days",
      price: "$3,199",
      originalPrice: "$3,699",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1711198609915-9d492fed9a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyd2FuZGElMjBnb3JpbGxhJTIwdHJla2tpbmclMjBtb3VudGFpbnN8ZW58MXx8fHwxNzU1ODQ0Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Combine gorilla trekking with rich Rwandan culture and stunning mountain landscapes.",
      features: ["Gorilla Permits", "Cultural Tours", "Mountain Views", "Premium Hotels"]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[70vh] lg:h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1728398532142-6320e60ebef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBsYW5kc2NhcGUlMjBtb3VudGFpbnMlMjBuYXR1cmV8ZW58MXx8fHwxNzU1ODQ0NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Uganda Mountain Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Discover the Pearl of
              <br />
              <span className="text-yellow-400">Africa</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Experience the untamed beauty of Uganda and East Africa. From mountain gorillas 
              to vast savannas, we bring you closer to Africa's most incredible wildlife and landscapes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/packages">Explore Safaris</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary" asChild>
                <Link to="/contact">Plan My Safari</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold mb-2">1000+</h3>
              <p>Gorilla Permits Arranged</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">15+</h3>
              <p>East African Destinations</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">8+</h3>
              <p>Years Uganda Expertise</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">4.9★</h3>
              <p>Safari Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Safari Packages</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most sought-after East African safari experiences, expertly crafted 
              by our Kampala-based team with deep local knowledge and connections.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularPackages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <ImageWithFallback
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-yellow-500 text-black">
                    Save ${parseInt(pkg.originalPrice.slice(1).replace(',', '')) - parseInt(pkg.price.slice(1).replace(',', ''))}
                  </Badge>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg">{pkg.title}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{pkg.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {pkg.destination}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {pkg.duration}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4">{pkg.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pkg.features.map((feature, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-sm text-muted-foreground line-through">
                        {pkg.originalPrice}
                      </span>
                      <span className="text-2xl font-bold text-primary ml-2">
                        {pkg.price}
                      </span>
                      <span className="text-sm text-muted-foreground">/person</span>
                    </div>
                    <Button size="sm" asChild>
                      <Link to={`/packages/${pkg.id}`}>
                        View Details <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/packages">View All Safaris</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Limited Gorilla Permits Available!</h2>
          <p className="text-xl mb-6">
            Secure your mountain gorilla trekking experience now - only 8 permits per group daily
          </p>
          <p className="mb-8 text-white/90">
            Book 3 months in advance. Permits are limited and sell out quickly.
          </p>
          <Button size="lg" className="bg-yellow-500 text-black hover:bg-yellow-400">
            Reserve Gorilla Permits
          </Button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-accent/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Eri Tour Uganda?</h2>
            <p className="text-muted-foreground">
              Your local East African safari experts based in the heart of Kampala
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Local Expertise</h3>
              <p className="text-muted-foreground text-sm">
                Based in Kampala with deep knowledge of Uganda and East Africa
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Permit Specialists</h3>
              <p className="text-muted-foreground text-sm">
                Expert handling of gorilla permits and park requirements
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Sustainable Tourism</h3>
              <p className="text-muted-foreground text-sm">
                Supporting local communities and wildlife conservation
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-bold mb-2">Small Group Safaris</h3>
              <p className="text-muted-foreground text-sm">
                Intimate experiences with personalized attention
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
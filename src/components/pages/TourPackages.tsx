import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  ArrowRight, 
  Search,
  Filter,
  Grid3X3,
  List
} from 'lucide-react';

export function TourPackages() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');

  const packages = [
    {
      id: 1,
      title: "Uganda Gorilla Trekking Safari",
      destination: "Bwindi Impenetrable Forest, Uganda",
      duration: "5 Days / 4 Nights",
      price: 2499,
      originalPrice: 2899,
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1658012756033-f7e3313341c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjB3aWxkbGlmZSUyMGdvcmlsbGElMjBzYWZhcml8ZW58MXx8fHwxNzU1ODQ0Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Primate",
      description: "Experience face-to-face encounters with mountain gorillas in their natural habitat in Uganda's ancient rainforest.",
      features: ["Gorilla Permits", "Lodge Accommodation", "Expert Guide", "All Meals", "Airport Transfer"],
      highlights: ["Mountain Gorillas", "Bwindi Forest", "Local Communities", "Bird Watching"]
    },
    {
      id: 2,
      title: "East African Wildlife Circuit",
      destination: "Uganda, Kenya & Tanzania",
      duration: "14 Days / 13 Nights",
      price: 4299,
      originalPrice: 4899,
      rating: 4.8,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1667209998982-940410cf20e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXN0JTIwYWZyaWNhJTIwc2F2YW5uYSUyMHdpbGRsaWZlfGVufDF8fHx8MTc1NTg0NDc5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Wildlife",
      description: "Comprehensive East African safari covering Uganda's primates, Kenya's Masai Mara, and Tanzania's Serengeti.",
      features: ["Multi-Country", "Big 5 Safari", "Luxury Lodges", "Internal Flights", "All Permits"],
      highlights: ["Serengeti Migration", "Masai Mara", "Gorilla Trekking", "Ngorongoro Crater"]
    },
    {
      id: 3,
      title: "Rwanda Gorilla & Culture Experience",
      destination: "Volcanoes National Park, Rwanda",
      duration: "7 Days / 6 Nights",
      price: 3199,
      originalPrice: 3699,
      rating: 4.9,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1711198609915-9d492fed9a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyd2FuZGElMjBnb3JpbGxhJTIwdHJla2tpbmclMjBtb3VudGFpbnN8ZW58MXx8fHwxNzU1ODQ0Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Primate",
      description: "Combine gorilla trekking with rich Rwandan culture and the inspiring story of recovery and conservation.",
      features: ["Gorilla Permits", "Cultural Tours", "Genocide Memorial", "Mountain Views", "Premium Hotels"],
      highlights: ["Mountain Gorillas", "Cultural Immersion", "Kigali City", "Volcanoes Views"]
    },
    {
      id: 4,
      title: "Uganda Murchison Falls Safari",
      destination: "Murchison Falls National Park, Uganda",
      duration: "6 Days / 5 Nights",
      price: 1899,
      originalPrice: 2199,
      rating: 4.7,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1588539689321-4b4f1391058f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBtdXJjaGlzb24lMjBmYWxscyUyMHNhZmFyaXxlbnwxfHx8fDE3NTU4NDQ4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Wildlife",
      description: "Witness the world's most powerful waterfall and abundant wildlife in Uganda's largest national park.",
      features: ["Game Drives", "Boat Safari", "Waterfall Views", "Big 4 Wildlife", "Luxury Lodge"],
      highlights: ["Murchison Falls", "Nile River Safari", "Lions & Elephants", "Shoebill Stork"]
    },
    {
      id: 5,
      title: "Kenya Masai Mara Migration Safari",
      destination: "Masai Mara, Kenya",
      duration: "8 Days / 7 Nights",
      price: 2899,
      originalPrice: 3299,
      rating: 4.8,
      reviews: 145,
      image: "https://images.unsplash.com/photo-1669557676159-943db13d20a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMG1hc2FpJTIwbWFyYSUyMHNhZmFyaXxlbnwxfHx8fDE3NTU4NDQ4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Wildlife",
      description: "Experience the Great Migration and witness millions of wildebeest and zebras crossing the Mara River.",
      features: ["Migration Viewing", "Big 5 Safari", "Masai Culture", "Hot Air Balloon", "Luxury Camps"],
      highlights: ["Great Migration", "River Crossings", "Big 5 Animals", "Masai Villages"]
    },
    {
      id: 6,
      title: "Uganda Chimpanzee & Primate Safari",
      destination: "Kibale Forest & Queen Elizabeth, Uganda",
      duration: "8 Days / 7 Nights",
      price: 2299,
      originalPrice: 2699,
      rating: 4.6,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1637772833269-e196693f73a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWJhbGUlMjBjaGltcGFuemVlJTIwdHJhY2tpbmd8ZW58MXx8ZnwxNzU1ODQ0ODU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Primate",
      description: "Track chimpanzees in Kibale Forest and enjoy wildlife safari in Queen Elizabeth National Park.",
      features: ["Chimpanzee Tracking", "Game Drives", "Boat Safari", "Tree Climbing Lions", "Primate Walk"],
      highlights: ["Chimpanzee Tracking", "Tree-Climbing Lions", "Kazinga Channel", "13 Primate Species"]
    },
    {
      id: 7,
      title: "Tanzania Serengeti & Ngorongoro Safari",
      destination: "Northern Tanzania",
      duration: "9 Days / 8 Nights", 
      price: 3599,
      originalPrice: 4099,
      rating: 4.9,
      reviews: 167,
      image: "https://images.unsplash.com/photo-1560440976-a8a309ea5837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMHNlcmVuZ2V0aSUyMHdpbGRlYmVlc3QlMjBtaWdyYXRpb258ZW58MXx8fHwxNzU1ODQ0ODUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Wildlife",
      description: "Explore Tanzania's iconic Serengeti plains and the incredible Ngorongoro Crater ecosystem.",
      features: ["Serengeti Safari", "Ngorongoro Crater", "Big 5 Viewing", "Migration Tracking", "Luxury Lodges"],
      highlights: ["Endless Plains", "Ngorongoro Crater", "Big 5 Animals", "Olduvai Gorge"]
    },
    {
      id: 8,
      title: "Uganda Cultural & Scenic Tour", 
      destination: "Multiple Regions, Uganda",
      duration: "10 Days / 9 Nights",
      price: 1699,
      originalPrice: 1999,
      rating: 4.5,
      reviews: 56,
      image: "https://images.unsplash.com/photo-1559038241-a7851fa59467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1Z2FuZGElMjBsYWtlJTIwYnVueW9ueWklMjBzY2VuaWN8ZW58MXx8fHwxNzU1ODQ0ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Cultural",
      description: "Discover Uganda's rich culture, scenic lakes, and warm hospitality while supporting local communities.",
      features: ["Cultural Immersion", "Lake Bunyonyi", "Local Communities", "Traditional Crafts", "Scenic Drives"],
      highlights: ["Lake Bunyonyi", "Cultural Villages", "Craft Markets", "Scenic Landscapes"]
    }
  ];

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || pkg.category === categoryFilter;
    const matchesPrice = priceFilter === 'all' || 
                        (priceFilter === 'budget' && pkg.price < 2000) ||
                        (priceFilter === 'mid' && pkg.price >= 2000 && pkg.price < 3500) ||
                        (priceFilter === 'luxury' && pkg.price >= 3500);
    const matchesDuration = durationFilter === 'all' ||
                           (durationFilter === 'short' && parseInt(pkg.duration) <= 7) ||
                           (durationFilter === 'medium' && parseInt(pkg.duration) > 7 && parseInt(pkg.duration) <= 14) ||
                           (durationFilter === 'long' && parseInt(pkg.duration) > 14);

    return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
  });

  const PackageCard = ({ pkg, isListView = false }: { pkg: any, isListView?: boolean }) => (
    <Card className={`overflow-hidden hover:shadow-lg transition-shadow ${isListView ? 'flex' : ''}`}>
      <div className={`relative ${isListView ? 'w-64 flex-shrink-0' : ''}`}>
        <ImageWithFallback
          src={pkg.image}
          alt={pkg.title}
          className={`object-cover ${isListView ? 'w-full h-full' : 'w-full h-48'}`}
        />
        <Badge className="absolute top-4 left-4 bg-yellow-500 text-black">
          Save ${pkg.originalPrice - pkg.price}
        </Badge>
        <Badge className="absolute top-4 right-4 bg-primary/80 text-primary-foreground">
          {pkg.category}
        </Badge>
      </div>
      
      <div className={isListView ? 'flex-1' : ''}>
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <CardTitle className="text-lg">{pkg.title}</CardTitle>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm">{pkg.rating}</span>
              <span className="text-xs text-muted-foreground">({pkg.reviews})</span>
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
          
          {isListView && (
            <div className="mb-4">
              <h4 className="font-medium mb-2">Highlights:</h4>
              <div className="flex flex-wrap gap-1">
                {pkg.highlights.slice(0, 4).map((highlight: string, idx: number) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {highlight}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex flex-wrap gap-2 mb-4">
            {pkg.features.slice(0, isListView ? 4 : 3).map((feature: string, idx: number) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
          </div>

          <div className={`flex justify-between items-center ${isListView ? 'mt-auto' : ''}`}>
            <div>
              <span className="text-sm text-muted-foreground line-through">
                ${pkg.originalPrice.toLocaleString()}
              </span>
              <span className="text-2xl font-bold text-primary ml-2">
                ${pkg.price.toLocaleString()}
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
      </div>
    </Card>
  );

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">East African Safari Packages</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our expertly crafted safari experiences across Uganda, Kenya, Tanzania, and Rwanda. 
            From gorilla trekking to the Great Migration, we bring you the best of East Africa.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-card rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid md:grid-cols-5 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search safaris..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Primate">Primate Tracking</SelectItem>
                <SelectItem value="Wildlife">Wildlife Safari</SelectItem>
                <SelectItem value="Cultural">Cultural Tours</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priceFilter} onValueChange={setPriceFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="budget">Under $2,000</SelectItem>
                <SelectItem value="mid">$2,000 - $3,500</SelectItem>
                <SelectItem value="luxury">$3,500+</SelectItem>
              </SelectContent>
            </Select>

            <Select value={durationFilter} onValueChange={setDurationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Durations</SelectItem>
                <SelectItem value="short">1-7 Days</SelectItem>
                <SelectItem value="medium">8-14 Days</SelectItem>
                <SelectItem value="long">15+ Days</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filteredPackages.length} of {packages.length} safari packages</span>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span>Sort by: Most Popular</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className={`${
          viewMode === 'grid' 
            ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' 
            : 'space-y-6'
        }`}>
          {filteredPackages.map((pkg) => (
            <PackageCard 
              key={pkg.id} 
              pkg={pkg} 
              isListView={viewMode === 'list'} 
            />
          ))}
        </div>

        {filteredPackages.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No safari packages found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search terms
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
                setPriceFilter('all');
                setDurationFilter('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
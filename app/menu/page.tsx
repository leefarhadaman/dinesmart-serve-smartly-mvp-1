'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, MapPin, Star, ArrowRight, QrCode } from 'lucide-react'
import { useRouter } from 'next/navigation'

const mockRestaurants = [
  {
    id: '1',
    name: 'The Urban Kitchen',
    rating: 4.5,
    reviews: 2340,
    location: 'Downtown, City Center',
    cuisines: ['Italian', 'Pizza', 'Burgers'],
    deliveryTime: '30-40 mins',
    image: '/restaurant-interior-kitchen.jpg'
  },
  {
    id: '2',
    name: 'Spice Haven',
    rating: 4.7,
    reviews: 1890,
    location: 'East District',
    cuisines: ['Indian', 'North Indian', 'Mughlai'],
    deliveryTime: '25-35 mins',
    image: '/indian-restaurant-biryani.png'
  },
  {
    id: '3',
    name: 'Dragon Feast',
    rating: 4.6,
    reviews: 1650,
    location: 'Central Plaza',
    cuisines: ['Chinese', 'Asian', 'Noodles'],
    deliveryTime: '20-30 mins',
    image: '/chinese-restaurant-noodles.jpg'
  },
  {
    id: '4',
    name: 'Fresh & Green',
    rating: 4.4,
    reviews: 980,
    location: 'Westside Mall',
    cuisines: ['Salads', 'Vegan', 'Healthy'],
    deliveryTime: '15-25 mins',
    image: '/healthy-salad-bowl-fresh-vegetables.jpg'
  },
  {
    id: '5',
    name: 'Taco Fiesta',
    rating: 4.3,
    reviews: 1120,
    location: 'South Zone',
    cuisines: ['Mexican', 'Tacos', 'Burritos'],
    deliveryTime: '25-35 mins',
    image: '/mexican-tacos-food.jpg'
  },
  {
    id: '6',
    name: 'Bakery & Brunch',
    rating: 4.8,
    reviews: 2100,
    location: 'North Avenue',
    cuisines: ['Cafe', 'Bakery', 'Breakfast'],
    deliveryTime: '10-15 mins',
    image: '/bakery-croissant-coffee-cafe.jpg'
  },
]

export default function MenuPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null)

  const allCuisines = useMemo(
    () => [...new Set(mockRestaurants.flatMap(r => r.cuisines))],
    []
  )

  const filteredRestaurants = useMemo(() => {
    return mockRestaurants.filter(restaurant => {
      const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           restaurant.cuisines.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
                           restaurant.location.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCuisine = selectedCuisine === null || restaurant.cuisines.includes(selectedCuisine)
      return matchesSearch && matchesCuisine
    })
  }, [searchQuery, selectedCuisine])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Button 
            onClick={() => router.back()}
            variant="ghost" 
            className="mb-4"
          >
            ← Back
          </Button>
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Restaurants</h1>
          <p className="text-muted-foreground">Search for your favorite food and restaurants</p>
        </div>
      </header>

      {/* Search & Filter */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <Input
            placeholder="Search restaurants, cuisine, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>

        {/* Cuisine Filter */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">Filter by Cuisine</p>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setSelectedCuisine(null)}
              variant={selectedCuisine === null ? 'default' : 'outline'}
              className={selectedCuisine === null ? 'bg-primary' : ''}
              size="sm"
            >
              All Cuisines
            </Button>
            {allCuisines.map(cuisine => (
              <Button
                key={cuisine}
                onClick={() => setSelectedCuisine(cuisine)}
                variant={selectedCuisine === cuisine ? 'default' : 'outline'}
                className={selectedCuisine === cuisine ? 'bg-primary' : ''}
                size="sm"
              >
                {cuisine}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground">
          Found {filteredRestaurants.length} restaurants
        </p>
      </div>

      {/* Restaurants Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map(restaurant => (
              <Card key={restaurant.id} className="overflow-hidden hover:border-primary/50 transition cursor-pointer group">
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <Badge className="absolute top-3 right-3 bg-primary/90">
                    ⭐ {restaurant.rating}
                  </Badge>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle>{restaurant.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin size={14} />
                    {restaurant.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {restaurant.cuisines.slice(0, 2).map(cuisine => (
                      <Badge key={cuisine} variant="outline" className="text-xs">
                        {cuisine}
                      </Badge>
                    ))}
                    {restaurant.cuisines.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{restaurant.cuisines.length - 2} more
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-sm text-muted-foreground">
                      🕐 {restaurant.deliveryTime}
                    </span>
                    <Button
                      onClick={() => router.push(`/menu/${restaurant.id}`)}
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                    >
                      Order <ArrowRight size={16} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="col-span-full py-12 text-center">
              <p className="text-muted-foreground text-lg">No restaurants found</p>
              <p className="text-sm text-muted-foreground mt-2">Try searching with different keywords</p>
            </Card>
          )}
        </div>
      </div>

      {/* QR Scanner Quick Access */}
      <div className="fixed bottom-6 right-6">
        <Button
          onClick={() => router.push('/qr-scanner')}
          size="lg"
          className="rounded-full shadow-lg bg-primary hover:bg-primary/90 h-16 w-16"
        >
          <QrCode size={24} />
        </Button>
      </div>
    </div>
  )
}

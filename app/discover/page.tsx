'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SearchFilters, type FilterState } from '@/components/search-filters'
import { FoodDiscoveryView } from '@/components/food-discovery-view'
import { useRouter } from 'next/navigation'

// Mock food items data
const mockFoodItems = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, basil, tomato sauce on thin crust',
    price: 350,
    restaurant: 'The Urban Kitchen',
    rating: 4.7,
    reviews: 234,
    image: '/public/margherita-pizza.png',
    tags: ['Pizza', 'Vegetarian', 'Bestseller'],
    badge: 'Popular',
    cuisines: ['Italian', 'Pizza'],
    deliveryTime: 35,
  },
  {
    id: '2',
    name: 'Butter Chicken',
    description: 'Tender chicken in creamy tomato and butter sauce',
    price: 420,
    restaurant: 'Spice Haven',
    rating: 4.8,
    reviews: 567,
    image: '/public/indian-restaurant-biryani.png',
    tags: ['Indian', 'Non-Veg', 'Bestseller'],
    badge: 'Top Rated',
    cuisines: ['Indian', 'North Indian'],
    deliveryTime: 30,
  },
  {
    id: '3',
    name: 'Veggie Burger',
    description: 'Plant-based patty with fresh veggies and special sauce',
    price: 280,
    restaurant: 'Fresh & Green',
    rating: 4.5,
    reviews: 156,
    image: '/public/veggie-burger.png',
    tags: ['Burger', 'Vegan', 'Healthy'],
    cuisines: ['American', 'Burgers'],
    deliveryTime: 20,
  },
  {
    id: '4',
    name: 'Kung Pao Chicken',
    description: 'Stir-fried chicken with peanuts and vegetables',
    price: 320,
    restaurant: 'Dragon Feast',
    rating: 4.6,
    reviews: 312,
    image: '/public/chinese-restaurant-noodles.jpg',
    tags: ['Chinese', 'Non-Veg', 'Spicy'],
    cuisines: ['Chinese', 'Asian'],
    deliveryTime: 25,
  },
  {
    id: '5',
    name: 'Caesar Salad',
    description: 'Crispy lettuce, parmesan cheese, croutons, and dressing',
    price: 250,
    restaurant: 'Fresh & Green',
    rating: 4.4,
    reviews: 189,
    image: '/public/caesar-salad.png',
    tags: ['Salad', 'Vegetarian', 'Healthy'],
    cuisines: ['American', 'Salads'],
    deliveryTime: 15,
  },
  {
    id: '6',
    name: 'Tacos Al Pastor',
    description: 'Traditional Mexican tacos with marinated meat and pineapple',
    price: 280,
    restaurant: 'Taco Fiesta',
    rating: 4.5,
    reviews: 201,
    image: '/public/mexican-tacos-food.jpg',
    tags: ['Mexican', 'Non-Veg', 'Street Food'],
    cuisines: ['Mexican', 'Tacos'],
    deliveryTime: 28,
  },
  {
    id: '7',
    name: 'Croissant & Coffee',
    description: 'Buttery croissant paired with freshly brewed coffee',
    price: 180,
    restaurant: 'Bakery & Brunch',
    rating: 4.8,
    reviews: 423,
    image: '/public/bakery-croissant-coffee-cafe.jpg',
    tags: ['Bakery', 'Cafe', 'Breakfast'],
    badge: 'New',
    cuisines: ['Cafe', 'Bakery'],
    deliveryTime: 12,
  },
  {
    id: '8',
    name: 'Thai Green Curry',
    description: 'Creamy coconut curry with vegetables and jasmine rice',
    price: 380,
    restaurant: 'Dragon Feast',
    rating: 4.7,
    reviews: 267,
    image: '/thai-green-curry.jpg',
    tags: ['Thai', 'Non-Veg', 'Spicy'],
    cuisines: ['Thai', 'Asian'],
    deliveryTime: 32,
  },
]

export default function DiscoverPage() {
  const router = useRouter()
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    rating: null,
    cuisines: [],
    deliveryTime: null,
    vegetarian: false,
    vegan: false,
    deals: false,
  })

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
          <h1 className="text-3xl font-bold text-foreground mb-2">Discover Food</h1>
          <p className="text-muted-foreground">Explore millions of food items from your favorite restaurants</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <SearchFilters onFilterChange={setFilters} />
          </div>

          {/* Food Items */}
          <div className="lg:col-span-3">
            <FoodDiscoveryView items={mockFoodItems} />
          </div>
        </div>
      </div>
    </div>
  )
}

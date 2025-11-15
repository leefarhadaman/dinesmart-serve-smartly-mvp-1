'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { MenuItem } from '@/components/menu-item'
import { MenuCategoryFilter } from '@/components/menu-category-filter'
import { CartSummary } from '@/components/cart-summary'
import { Search, ArrowLeft, Star, MapPin, Clock } from 'lucide-react'
import { useRouter } from 'next/navigation'

// Mock data - replace with real API calls
const mockRestaurant = {
  id: '1',
  name: 'The Urban Kitchen',
  rating: 4.5,
  location: 'Downtown, City Center',
  prepTime: '30-40 mins',
  deliveryTime: '15-20 mins',
  minOrder: 200,
}

const mockMenuItems = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, basil, tomato sauce',
    price: 350,
    category: 'Pizza',
    badge: 'Popular',
    rating: 4.7,
    image: '/margherita-pizza.png'
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    description: 'Loaded with pepperoni and cheese',
    price: 400,
    category: 'Pizza',
    rating: 4.6,
    image: '/pepperoni-pizza.png'
  },
  {
    id: '3',
    name: 'Veggie Burger',
    description: 'Plant-based patty with fresh veggies',
    price: 280,
    category: 'Burgers',
    badge: 'Vegan',
    rating: 4.4,
    image: '/veggie-burger.png'
  },
  {
    id: '4',
    name: 'Classic Burger',
    description: 'Beef patty with lettuce, tomato, onion',
    price: 320,
    category: 'Burgers',
    rating: 4.5,
    image: '/classic-burger.png'
  },
  {
    id: '5',
    name: 'Caesar Salad',
    description: 'Crispy lettuce, parmesan, croutons',
    price: 250,
    category: 'Salads',
    rating: 4.3,
    image: '/caesar-salad.png'
  },
  {
    id: '6',
    name: 'Greek Salad',
    description: 'Feta cheese, olives, tomatoes, cucumber',
    price: 280,
    category: 'Salads',
    rating: 4.4,
    image: '/greek-salad.png'
  },
  {
    id: '7',
    name: 'Iced Tea',
    description: 'Fresh brewed iced tea',
    price: 80,
    category: 'Beverages',
    rating: 4.2,
    image: '/iced-tea.png'
  },
  {
    id: '8',
    name: 'Lemonade',
    description: 'Fresh lime lemonade',
    price: 100,
    category: 'Beverages',
    rating: 4.3,
    image: '/refreshing-lemonade.png'
  },
]

export default function RestaurantMenuPage({ 
  params 
}: { 
  params: { restaurantId: string } 
}) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [cartItems, setCartItems] = useState<Array<{
    id: string
    name: string
    price: number
    quantity: number
  }>>([])

  const categories = useMemo(
    () => [...new Set(mockMenuItems.map(item => item.category))],
    []
  )

  const filteredItems = useMemo(() => {
    return mockMenuItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = activeCategory === null || item.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, activeCategory])

  const handleAddToCart = (item: any, quantity: number) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.id === item.id)
      if (existing) {
        if (quantity === 0) {
          return prev.filter(ci => ci.id !== item.id)
        }
        return prev.map(ci => 
          ci.id === item.id ? { ...ci, quantity } : ci
        )
      } else if (quantity > 0) {
        return [...prev, { id: item.id, name: item.name, price: item.price, quantity }]
      }
      return prev
    })
  }

  const handleRemoveItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId))
  }

  const handleCheckout = () => {
    router.push('/checkout')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button 
            onClick={() => router.back()}
            variant="ghost" 
            size="icon"
          >
            <ArrowLeft size={20} />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground">{mockRestaurant.name}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-primary" />
                <span>{mockRestaurant.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin size={16} />
                <span>{mockRestaurant.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={16} />
                <span>{mockRestaurant.prepTime}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Menu Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="Search for dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <MenuCategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            {/* Menu Items Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {filteredItems.length > 0 ? (
                filteredItems.map(item => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    onAddToCart={handleAddToCart}
                  />
                ))
              ) : (
                <Card className="col-span-full py-12 text-center">
                  <p className="text-muted-foreground">No items found</p>
                </Card>
              )}
            </div>
          </div>

          {/* Cart Sidebar */}
          <div>
            <CartSummary
              items={cartItems}
              onRemoveItem={handleRemoveItem}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

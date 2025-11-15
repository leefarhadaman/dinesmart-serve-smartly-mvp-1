'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FoodItemCard } from '@/components/food-item-card'
import { useRouter } from 'next/navigation'
import { Heart } from 'lucide-react'

// Mock favorite items
const mockFavorites = [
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
    cuisines: ['Italian', 'Pizza'],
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
    cuisines: ['Indian', 'North Indian'],
  },
]

export default function FavoritesPage() {
  const router = useRouter()
  const [favorites, setFavorites] = useState<string[]>(['1', '2'])

  const handleToggleFavorite = (itemId: string) => {
    setFavorites(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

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
          <div className="flex items-center gap-2">
            <Heart className="text-destructive fill-destructive" size={28} />
            <div>
              <h1 className="text-3xl font-bold text-foreground">Your Favorites</h1>
              <p className="text-muted-foreground">{favorites.length} saved items</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {favorites.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockFavorites.map(item => (
              <FoodItemCard
                key={item.id}
                {...item}
                onAddToCart={() => {}}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={favorites.includes(item.id)}
              />
            ))}
          </div>
        ) : (
          <Card className="py-12 text-center">
            <Heart className="mx-auto text-muted-foreground mb-3 opacity-30" size={48} />
            <p className="text-muted-foreground text-lg">No favorite items yet</p>
            <p className="text-sm text-muted-foreground mt-2">Start adding your favorite foods!</p>
            <Button 
              onClick={() => router.push('/discover')}
              className="mt-4 bg-primary hover:bg-primary/90"
            >
              Discover Food
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}

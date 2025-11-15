'use client'

import { useState, useMemo } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FoodItemCard } from '@/components/food-item-card'
import { SearchFilters, type FilterState } from '@/components/search-filters'
import { Search, LayoutGrid, List } from 'lucide-react'

interface FoodItem {
  id: string
  name: string
  description: string
  price: number
  restaurant: string
  rating: number
  reviews: number
  image: string
  tags: string[]
  badge?: string
  cuisines: string[]
  deliveryTime: number
}

interface FoodDiscoveryViewProps {
  items: FoodItem[]
}

export function FoodDiscoveryView({ items }: FoodDiscoveryViewProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    rating: null,
    cuisines: [],
    deliveryTime: null,
    vegetarian: false,
    vegan: false,
    deals: false,
  })
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [favorites, setFavorites] = useState<string[]>([])

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Search filter
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.restaurant.toLowerCase().includes(searchQuery.toLowerCase())

      // Price filter
      const matchesPrice = item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1]

      // Rating filter
      const matchesRating = filters.rating === null || item.rating >= filters.rating

      // Cuisines filter
      const matchesCuisines = filters.cuisines.length === 0 || 
                             filters.cuisines.some(c => item.cuisines.includes(c))

      // Delivery time filter
      const matchesDelivery = filters.deliveryTime === null || item.deliveryTime <= filters.deliveryTime

      // Dietary filters
      const matchesDietary = !filters.vegetarian && !filters.vegan // Simplified for mock data

      return matchesSearch && matchesPrice && matchesRating && matchesCuisines && matchesDelivery && matchesDietary
    })
  }, [items, searchQuery, filters])

  const handleToggleFavorite = (itemId: string) => {
    setFavorites(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
        <Input
          placeholder="Search for food, restaurants, or cuisines..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>

      {/* View Options */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Found {filteredItems.length} items
        </p>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setViewMode('grid')}
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon-sm"
            className={viewMode === 'grid' ? 'bg-primary' : ''}
          >
            <LayoutGrid size={18} />
          </Button>
          <Button
            onClick={() => setViewMode('list')}
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon-sm"
            className={viewMode === 'list' ? 'bg-primary' : ''}
          >
            <List size={18} />
          </Button>
        </div>
      </div>

      {/* Results Grid */}
      {filteredItems.length > 0 ? (
        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}>
          {filteredItems.map(item => (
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
          <p className="text-muted-foreground text-lg">No food items found</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or filters</p>
        </Card>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, RefreshCw, Star, MapPin, Clock, DollarSign, Heart, ShoppingCart } from 'lucide-react'
import { RestaurantDetailModal } from './restaurant-detail-modal'

interface Restaurant {
    id: string
    name: string
    cuisine: string
    rating: number
    reviews: number
    distance: string
    deliveryTime: string
    priceRange: string
    image: string
    dishes: Dish[]
    address: string
    highlights: string[]
    matchedPreferences: string[]
}

interface Dish {
    id: string
    name: string
    description: string
    price: number
    image: string
    tags: string[]
    isVeg: boolean
}

interface ResultsDisplayProps {
    results: Restaurant[]
    preferences: any
    onBack: () => void
    onRegenerate: () => void
}

export function ResultsDisplay({ results, preferences, onBack, onRegenerate }: ResultsDisplayProps) {
    const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
    const [favorites, setFavorites] = useState<string[]>([])

    const toggleFavorite = (id: string) => {
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        )
    }
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <Button
                        onClick={onBack}
                        variant="ghost"
                        className="mb-4 gap-2"
                    >
                        <ChevronLeft size={20} />
                        Back
                    </Button>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                                Your Perfect Matches
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                {results.length} restaurants curated just for you
                            </p>
                        </div>
                        <Button
                            onClick={onRegenerate}
                            variant="outline"
                            className="gap-2"
                        >
                            <RefreshCw size={18} />
                            More Options
                        </Button>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Preferences Summary */}
                <Card className="p-6 mb-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                            <span className="text-xl">✨</span>
                        </div>
                        <h3 className="font-bold text-foreground">Matched to your preferences</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {preferences.mealTypes?.map((meal: string) => (
                            <Badge key={meal} variant="secondary" className="bg-primary/10 text-primary">
                                {meal}
                            </Badge>
                        ))}
                        {preferences.company && (
                            <Badge variant="secondary" className="bg-accent/10 text-accent">
                                {preferences.company}
                            </Badge>
                        )}
                        {preferences.theme && (
                            <Badge variant="secondary" className="bg-primary/10 text-primary">
                                {preferences.theme}
                            </Badge>
                        )}
                        {preferences.mood && (
                            <Badge variant="secondary" className="bg-accent/10 text-accent">
                                {preferences.mood}
                            </Badge>
                        )}
                    </div>
                </Card>

                {/* Restaurant Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                    {results.map((restaurant, idx) => (
                        <Card
                            key={restaurant.id}
                            className="overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg cursor-pointer animate-in fade-in slide-in-from-bottom-4"
                            style={{ animationDelay: `${idx * 100}ms` }}
                            onClick={() => setSelectedRestaurant(restaurant)}
                        >
                            {/* Restaurant Image */}
                            <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                                {restaurant.image ? (
                                    <img
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <span className="text-6xl opacity-40">🍽️</span>
                                    </div>
                                )}

                                {/* Favorite Button */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        toggleFavorite(restaurant.id)
                                    }}
                                    className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:scale-110 transition-transform"
                                >
                                    <Heart
                                        size={20}
                                        className={favorites.includes(restaurant.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                                    />
                                </button>

                                {/* Match Badge */}
                                <div className="absolute top-3 left-3 z-20">
                                    <Badge className="bg-primary text-primary-foreground font-bold">
                                        ✨ AI Match
                                    </Badge>
                                </div>
                            </div>

                            {/* Restaurant Info */}
                            <div className="p-6 space-y-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-foreground mb-2">
                                        {restaurant.name}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center gap-4 text-sm">
                                    <div className="flex items-center gap-1">
                                        <Star className="text-yellow-500 fill-yellow-500" size={16} />
                                        <span className="font-semibold">{restaurant.rating}</span>
                                        <span className="text-muted-foreground">({restaurant.reviews})</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-muted-foreground">
                                        <MapPin size={16} />
                                        <span>{restaurant.distance}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-muted-foreground">
                                        <Clock size={16} />
                                        <span>{restaurant.deliveryTime}</span>
                                    </div>
                                </div>

                                {/* Matched Preferences */}
                                {restaurant.matchedPreferences && restaurant.matchedPreferences.length > 0 && (
                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">Why we picked this</p>
                                        <div className="flex flex-wrap gap-2">
                                            {restaurant.matchedPreferences.map((pref, i) => (
                                                <Badge
                                                    key={i}
                                                    variant="outline"
                                                    className="bg-primary/5 border-primary/30 text-primary text-xs"
                                                >
                                                    ✓ {pref}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Top Dishes Preview */}
                                <div className="space-y-2">
                                    <p className="text-xs font-semibold text-muted-foreground uppercase">Recommended Dishes</p>
                                    <div className="space-y-2">
                                        {restaurant.dishes.slice(0, 2).map((dish) => (
                                            <div key={dish.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                                                <div className="flex-1">
                                                    <p className="font-medium text-sm text-foreground">{dish.name}</p>
                                                    <p className="text-xs text-muted-foreground line-clamp-1">{dish.description}</p>
                                                </div>
                                                <span className="font-bold text-primary ml-2">₹{dish.price}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2 pt-2">
                                    <Button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setSelectedRestaurant(restaurant)
                                        }}
                                        className="flex-1 bg-primary hover:bg-primary/90"
                                    >
                                        View Full Menu
                                    </Button>
                                    <Button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            // Add to cart logic
                                        }}
                                        variant="outline"
                                        size="icon"
                                        className="border-primary/50 hover:bg-primary/10"
                                    >
                                        <ShoppingCart size={18} />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Load More Button */}
                <div className="flex justify-center mt-8">
                    <Button
                        onClick={onRegenerate}
                        variant="outline"
                        size="lg"
                        className="gap-2 border-primary/50 hover:bg-primary/10"
                    >
                        <RefreshCw size={18} />
                        Show Me More Options
                    </Button>
                </div>
            </div>

            {/* Restaurant Detail Modal */}
            {selectedRestaurant && (
                <RestaurantDetailModal
                    restaurant={selectedRestaurant}
                    preferences={preferences}
                    onClose={() => setSelectedRestaurant(null)}
                />
            )}
        </div>
    )
}

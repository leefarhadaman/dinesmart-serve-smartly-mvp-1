'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X, Star, MapPin, Clock, Phone, Heart, ShoppingCart, Leaf } from 'lucide-react'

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

interface RestaurantDetailModalProps {
    restaurant: Restaurant
    preferences: any
    onClose: () => void
}

export function RestaurantDetailModal({ restaurant, preferences, onClose }: RestaurantDetailModalProps) {
    const [cart, setCart] = useState<{ [key: string]: number }>({})

    const addToCart = (dishId: string) => {
        setCart(prev => ({
            ...prev,
            [dishId]: (prev[dishId] || 0) + 1
        }))
    }

    const removeFromCart = (dishId: string) => {
        setCart(prev => {
            const newCart = { ...prev }
            if (newCart[dishId] > 1) {
                newCart[dishId]--
            } else {
                delete newCart[dishId]
            }
            return newCart
        })
    }

    const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
    const totalPrice = restaurant.dishes.reduce((sum, dish) => {
        return sum + (cart[dish.id] || 0) * dish.price
    }, 0)

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-background rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
                {/* Header with Image */}
                <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20">
                    {restaurant.image ? (
                        <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <span className="text-8xl opacity-40">🍽️</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        <X size={20} />
                    </button>

                    {/* Restaurant Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h2 className="text-3xl font-bold mb-2">{restaurant.name}</h2>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                                <Star className="text-yellow-400 fill-yellow-400" size={16} />
                                <span className="font-semibold">{restaurant.rating}</span>
                                <span className="opacity-80">({restaurant.reviews} reviews)</span>
                            </div>
                            <span className="opacity-80">•</span>
                            <span>{restaurant.cuisine}</span>
                            <span className="opacity-80">•</span>
                            <span>{restaurant.priceRange}</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="overflow-y-auto max-h-[calc(90vh-16rem)] p-6 space-y-6">
                    {/* Quick Info */}
                    <div className="grid md:grid-cols-3 gap-4">
                        <Card className="p-4 border border-border">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <MapPin className="text-primary" size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Distance</p>
                                    <p className="font-semibold">{restaurant.distance}</p>
                                </div>
                            </div>
                        </Card>
                        <Card className="p-4 border border-border">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Clock className="text-primary" size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Delivery</p>
                                    <p className="font-semibold">{restaurant.deliveryTime}</p>
                                </div>
                            </div>
                        </Card>
                        <Card className="p-4 border border-border">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Phone className="text-primary" size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Contact</p>
                                    <p className="font-semibold text-sm">Call Now</p>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Why We Picked This */}
                    {restaurant.matchedPreferences && restaurant.matchedPreferences.length > 0 && (
                        <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
                            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                                <span className="text-xl">✨</span>
                                Why we picked this for you
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {restaurant.matchedPreferences.map((pref, i) => (
                                    <Badge
                                        key={i}
                                        className="bg-primary/10 text-primary border-primary/30"
                                    >
                                        ✓ {pref}
                                    </Badge>
                                ))}
                            </div>
                        </Card>
                    )}

                    {/* Highlights */}
                    {restaurant.highlights && restaurant.highlights.length > 0 && (
                        <div>
                            <h3 className="font-bold text-foreground mb-3">Highlights</h3>
                            <div className="flex flex-wrap gap-2">
                                {restaurant.highlights.map((highlight, i) => (
                                    <Badge key={i} variant="outline">
                                        {highlight}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Menu */}
                    <div>
                        <h3 className="font-bold text-foreground mb-4 text-xl">Recommended Menu</h3>
                        <div className="space-y-3">
                            {restaurant.dishes.map((dish) => (
                                <Card
                                    key={dish.id}
                                    className="p-4 border border-border hover:border-primary/50 transition-colors"
                                >
                                    <div className="flex gap-4">
                                        {/* Dish Image */}
                                        <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex-shrink-0 overflow-hidden">
                                            {dish.image ? (
                                                <img
                                                    src={dish.image}
                                                    alt={dish.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <span className="text-3xl">🍽️</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Dish Info */}
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h4 className="font-bold text-foreground">{dish.name}</h4>
                                                        {dish.isVeg && (
                                                            <div className="w-5 h-5 border-2 border-green-600 flex items-center justify-center">
                                                                <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                                        {dish.description}
                                                    </p>
                                                </div>
                                                <span className="font-bold text-primary text-lg ml-2">₹{dish.price}</span>
                                            </div>

                                            {/* Tags */}
                                            <div className="flex flex-wrap gap-1 mb-3">
                                                {dish.tags.map((tag, i) => (
                                                    <Badge key={i} variant="secondary" className="text-xs">
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            </div>

                                            {/* Add to Cart */}
                                            {cart[dish.id] ? (
                                                <div className="flex items-center gap-3">
                                                    <div className="flex items-center gap-2 bg-primary/10 rounded-lg px-3 py-1">
                                                        <button
                                                            onClick={() => removeFromCart(dish.id)}
                                                            className="w-6 h-6 rounded bg-primary text-primary-foreground font-bold hover:bg-primary/90"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="font-bold text-primary min-w-[20px] text-center">
                                                            {cart[dish.id]}
                                                        </span>
                                                        <button
                                                            onClick={() => addToCart(dish.id)}
                                                            className="w-6 h-6 rounded bg-primary text-primary-foreground font-bold hover:bg-primary/90"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <span className="text-sm text-muted-foreground">
                                                        ₹{cart[dish.id] * dish.price}
                                                    </span>
                                                </div>
                                            ) : (
                                                <Button
                                                    onClick={() => addToCart(dish.id)}
                                                    size="sm"
                                                    variant="outline"
                                                    className="border-primary/50 hover:bg-primary/10"
                                                >
                                                    <ShoppingCart size={14} className="mr-1" />
                                                    Add to Cart
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer with Cart Summary */}
                {totalItems > 0 && (
                    <div className="border-t border-border p-4 bg-card">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">{totalItems} items</p>
                                <p className="text-2xl font-bold text-primary">₹{totalPrice}</p>
                            </div>
                            <Button
                                size="lg"
                                className="bg-primary hover:bg-primary/90 gap-2"
                            >
                                <ShoppingCart size={20} />
                                Proceed to Checkout
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

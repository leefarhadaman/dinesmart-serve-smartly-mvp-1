'use client'

import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { useState } from 'react'

interface FoodItemCardProps {
  id: string
  name: string
  description: string
  price: number
  restaurant: string
  rating: number
  reviews: number
  image: string
  tags?: string[]
  badge?: string
  onAddToCart: (itemId: string) => void
  onToggleFavorite: (itemId: string) => void
  isFavorite?: boolean
}

export function FoodItemCard({
  id,
  name,
  description,
  price,
  restaurant,
  rating,
  reviews,
  image,
  tags,
  badge,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false
}: FoodItemCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card 
      className="overflow-hidden hover:border-primary/50 transition h-full flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-40 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden group">
        <img
          src={image || '/placeholder.svg'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
        
        {badge && (
          <Badge variant="default" className="absolute top-2 left-2">
            {badge}
          </Badge>
        )}

        <Button
          onClick={() => onToggleFavorite(id)}
          variant="ghost"
          size="icon-sm"
          className="absolute top-2 right-2 bg-background/80 hover:bg-background text-destructive"
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </Button>
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="font-bold text-foreground">{name}</h3>
            <CardDescription className="text-xs mt-1">{restaurant}</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 flex-1">
        <p className="text-sm text-foreground/70 line-clamp-2">{description}</p>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-primary">₹{price}</span>
            <div className="flex items-center gap-1 text-sm">
              <Star size={14} className="text-primary fill-primary" />
              <span>{rating}</span>
              <span className="text-xs text-muted-foreground">({reviews})</span>
            </div>
          </div>
        </div>

        <Button
          onClick={() => onAddToCart(id)}
          className="w-full bg-primary hover:bg-primary/90 mt-2"
          size="sm"
        >
          <ShoppingCart size={16} /> Add
        </Button>
      </CardContent>
    </Card>
  )
}

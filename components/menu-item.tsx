'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Minus } from 'lucide-react'
import { useState } from 'react'

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image?: string
  badge?: string
  rating?: number
}

interface MenuItemProps {
  item: MenuItem
  onAddToCart: (item: MenuItem, quantity: number) => void
}

export function MenuItem({ item, onAddToCart }: MenuItemProps) {
  const [quantity, setQuantity] = useState(0)

  const handleAdd = () => {
    const newQuantity = quantity + 1
    setQuantity(newQuantity)
    onAddToCart(item, newQuantity)
  }

  const handleRemove = () => {
    if (quantity > 0) {
      const newQuantity = quantity - 1
      setQuantity(newQuantity)
      if (newQuantity === 0) {
        onAddToCart(item, 0)
      } else {
        onAddToCart(item, newQuantity)
      }
    }
  }

  return (
    <Card className="overflow-hidden hover:border-primary/50 transition">
      {item.image && (
        <div className="relative h-40 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
          <img 
            src={item.image || "/placeholder.svg"} 
            alt={item.name}
            className="w-full h-full object-cover"
          />
          {item.badge && (
            <Badge variant="default" className="absolute top-2 right-2">
              {item.badge}
            </Badge>
          )}
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg">{item.name}</CardTitle>
            <CardDescription className="line-clamp-2">
              {item.description}
            </CardDescription>
          </div>
          {item.rating && (
            <Badge variant="outline">⭐ {item.rating}</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="text-2xl font-bold text-primary">₹{item.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        {quantity === 0 ? (
          <Button 
            onClick={handleAdd}
            className="w-full bg-primary hover:bg-primary/90"
            size="sm"
          >
            <Plus size={16} /> Add to Cart
          </Button>
        ) : (
          <div className="flex items-center gap-2 w-full">
            <Button
              onClick={handleRemove}
              variant="outline"
              size="icon-sm"
              className="flex-shrink-0"
            >
              <Minus size={16} />
            </Button>
            <div className="flex-1 text-center font-semibold">
              {quantity}
            </div>
            <Button
              onClick={handleAdd}
              variant="default"
              size="icon-sm"
              className="flex-shrink-0 bg-primary hover:bg-primary/90"
            >
              <Plus size={16} />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

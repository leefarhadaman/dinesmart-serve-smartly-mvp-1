'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, X } from 'lucide-react'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface CartSummaryProps {
  items: CartItem[]
  onRemoveItem: (itemId: string) => void
  onCheckout: () => void
}

export function CartSummary({ items, onRemoveItem, onCheckout }: CartSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const deliveryFee = subtotal > 0 ? 40 : 0
  const tax = subtotal > 0 ? subtotal * 0.05 : 0
  const total = subtotal + deliveryFee + tax

  if (items.length === 0) {
    return (
      <Card className="sticky top-24 border border-border">
        <CardHeader>
          <CardTitle>Your Cart</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <ShoppingCart size={48} className="mx-auto text-muted-foreground mb-3 opacity-30" />
          <p className="text-muted-foreground">Your cart is empty</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="sticky top-24 border border-primary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart size={20} />
          Your Cart
        </CardTitle>
        <Badge variant="secondary" className="w-fit">{items.length} items</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-2 bg-card/50 rounded-lg">
              <div className="flex-1">
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.quantity} × ₹{item.price.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm">₹{(item.price * item.quantity).toFixed(2)}</p>
                <Button
                  onClick={() => onRemoveItem(item.id)}
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive hover:text-destructive"
                >
                  <X size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery Fee</span>
            <span>₹{deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tax (5%)</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
            <span>Total</span>
            <span className="text-primary">₹{total.toFixed(2)}</span>
          </div>
        </div>

        <Button 
          onClick={onCheckout}
          className="w-full bg-primary hover:bg-primary/90"
          size="lg"
        >
          Proceed to Checkout
        </Button>
      </CardContent>
    </Card>
  )
}

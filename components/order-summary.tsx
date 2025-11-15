'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface OrderSummaryProps {
  items: CartItem[]
  deliveryFee: number
  taxRate: number
  promoCode?: string
  discount?: number
  onPlaceOrder?: () => void
  isLoading?: boolean
}

export function OrderSummary({ 
  items, 
  deliveryFee, 
  taxRate, 
  promoCode, 
  discount = 0,
  onPlaceOrder,
  isLoading = false
}: OrderSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * taxRate
  const total = subtotal + deliveryFee + tax - discount

  return (
    <Card className="border border-border sticky top-24">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
        <CardDescription>{items.length} items</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Items */}
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {items.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-foreground/70">
                {item.name} × {item.quantity}
              </span>
              <span className="font-medium">₹{(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <Separator className="bg-border" />

        {/* Calculations */}
        <div className="space-y-2 text-sm">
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
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount {promoCode && `(${promoCode})`}</span>
              <span>-₹{discount.toFixed(2)}</span>
            </div>
          )}
        </div>

        <Separator className="bg-border" />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="font-semibold text-foreground">Total Amount</span>
          <span className="text-2xl font-bold text-primary">₹{total.toFixed(2)}</span>
        </div>

        <Button 
          onClick={onPlaceOrder}
          disabled={isLoading || items.length === 0}
          className="w-full bg-primary hover:bg-primary/90 h-12 font-semibold"
        >
          {isLoading ? 'Processing...' : 'Place Order'}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          By placing an order, you agree to our Terms & Conditions
        </p>
      </CardContent>
    </Card>
  )
}

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { DeliveryForm, type DeliveryData } from '@/components/delivery-form'
import { PaymentMethod, type PaymentMethod as PaymentMethodType } from '@/components/payment-method'
import { OrderSummary } from '@/components/order-summary'
import { useRouter } from 'next/navigation'
import { ChevronLeft, CheckCircle } from 'lucide-react'

// Mock cart data
const mockCartItems = [
  { id: '1', name: 'Margherita Pizza', price: 350, quantity: 1 },
  { id: '2', name: 'Caesar Salad', price: 250, quantity: 1 },
  { id: '3', name: 'Coca Cola', price: 80, quantity: 2 },
]

export default function CheckoutPage() {
  const router = useRouter()
  const [deliveryData, setDeliveryData] = useState<DeliveryData | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('card')
  const [isLoading, setIsLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const handlePlaceOrder = async () => {
    if (!deliveryData) {
      alert('Please fill delivery details')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: mockCartItems,
          deliveryData,
          paymentMethod,
          total: 1000, // Mock total
        })
      })

      const data = await response.json()
      if (data.success) {
        setOrderPlaced(true)
        setOrderId(data.order.id)
      } else {
        alert('Order placement failed')
      }
    } catch (error) {
      console.error('Error placing order:', error)
      alert('Failed to place order')
    } finally {
      setIsLoading(false)
    }
  }

  if (orderPlaced && orderId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-full p-8 w-fit mx-auto">
            <CheckCircle size={64} className="text-green-600" />
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-1">Your order has been placed successfully</p>
            <p className="text-sm text-muted-foreground">Order ID: <span className="font-mono font-semibold">{orderId}</span></p>
          </div>

          <div className="bg-card/50 border border-border rounded-lg p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Estimated Delivery</p>
            <p className="text-2xl font-bold text-primary">30-40 minutes</p>
          </div>

          <div className="space-y-2">
            <Button 
              onClick={() => router.push(`/order/${orderId}`)}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Track Order
            </Button>
            <Button 
              onClick={() => router.push('/')}
              variant="outline"
              className="w-full border-border hover:border-primary/50"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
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
            className="mb-4 gap-2"
          >
            <ChevronLeft size={20} />
            Back to Menu
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Forms */}
          <div className="lg:col-span-2 space-y-6">
            <DeliveryForm onSubmit={setDeliveryData} />
            <PaymentMethod onSelect={setPaymentMethod} />
          </div>

          {/* Summary */}
          <div>
            <OrderSummary
              items={mockCartItems}
              deliveryFee={40}
              taxRate={0.05}
              onPlaceOrder={handlePlaceOrder}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

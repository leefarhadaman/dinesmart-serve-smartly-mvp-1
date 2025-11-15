'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { MapPin, Clock, Phone, ChevronLeft, CheckCircle, Truck } from 'lucide-react'

export default function OrderTrackingPage({ params }: { params: { orderId: string } }) {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button 
            onClick={() => router.back()}
            variant="ghost"
            className="mb-4 gap-2"
          >
            <ChevronLeft size={20} />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Track Order</h1>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Order Status */}
        <Card className="border border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Order #{params.orderId}</CardTitle>
                <CardDescription>Status: Out for Delivery</CardDescription>
              </div>
              <Badge className="bg-blue-600">In Progress</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Timeline */}
              <div className="space-y-3">
                {[
                  { label: 'Order Confirmed', time: '2:15 PM', completed: true },
                  { label: 'Order Preparing', time: '2:20 PM', completed: true },
                  { label: 'Out for Delivery', time: '2:45 PM', completed: true },
                  { label: 'Arriving Soon', time: '3:15 PM', completed: false },
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-white mb-2 ${
                        step.completed ? 'bg-green-600' : 'bg-primary/50'
                      }`}>
                        {step.completed ? '✓' : idx + 1}
                      </div>
                      {idx < 3 && (
                        <div className={`w-0.5 h-12 ${step.completed ? 'bg-green-600' : 'bg-border'}`} />
                      )}
                    </div>
                    <div className="pt-1">
                      <p className="font-medium text-foreground">{step.label}</p>
                      <p className="text-xs text-muted-foreground">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Details */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle>Delivery Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-foreground">Delivery Address</p>
                <p className="text-sm text-muted-foreground">123 Main Street, Apt 4B</p>
                <p className="text-sm text-muted-foreground">New Delhi, 110001</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="text-primary mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-foreground">Estimated Delivery</p>
                <p className="text-sm text-muted-foreground">3:15 PM - 3:20 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Truck className="text-primary mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-foreground">Delivery Partner</p>
                <p className="text-sm text-muted-foreground">Raj Kumar</p>
                <Button variant="link" className="p-0 h-auto text-primary text-sm mt-1">
                  <Phone size={14} className="mr-1" /> Call Partner
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { name: 'Margherita Pizza', qty: 1, price: 350 },
                { name: 'Caesar Salad', qty: 1, price: 250 },
                { name: 'Coca Cola', qty: 2, price: 80 },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-2 rounded-lg bg-background/50">
                  <span className="text-sm text-foreground">{item.name} × {item.qty}</span>
                  <span className="font-medium text-primary">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

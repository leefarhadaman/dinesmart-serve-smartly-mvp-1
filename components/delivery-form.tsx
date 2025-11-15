'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { MapPin, Clock, Truck } from 'lucide-react'

interface DeliveryFormProps {
  onSubmit?: (data: DeliveryData) => void
}

export interface DeliveryData {
  address: string
  city: string
  pincode: string
  phone: string
  instructions?: string
  deliveryType: 'delivery' | 'pickup'
  deliveryTime: 'asap' | 'scheduled'
}

export function DeliveryForm({ onSubmit }: DeliveryFormProps) {
  const [formData, setFormData] = useState<DeliveryData>({
    address: '123 Main Street, Apt 4B',
    city: 'New Delhi',
    pincode: '110001',
    phone: '+91-9876543210',
    instructions: '',
    deliveryType: 'delivery',
    deliveryTime: 'asap',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = () => {
    onSubmit?.(formData)
  }

  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Truck size={20} className="text-primary" />
          Delivery Details
        </CardTitle>
        <CardDescription>Where and when should we deliver?</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Delivery Type */}
        <div>
          <p className="font-semibold text-foreground mb-3">Delivery Type</p>
          <RadioGroup 
            value={formData.deliveryType}
            onValueChange={(value) => setFormData(prev => ({ ...prev, deliveryType: value as 'delivery' | 'pickup' }))}
          >
            <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
              <RadioGroupItem value="delivery" id="delivery" />
              <label htmlFor="delivery" className="flex-1 cursor-pointer">
                <p className="font-medium text-foreground">Home Delivery</p>
                <p className="text-xs text-muted-foreground">Delivered to your address</p>
              </label>
              <Badge variant="outline">₹40</Badge>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
              <RadioGroupItem value="pickup" id="pickup" />
              <label htmlFor="pickup" className="flex-1 cursor-pointer">
                <p className="font-medium text-foreground">Pickup</p>
                <p className="text-xs text-muted-foreground">Pick up from restaurant</p>
              </label>
              <Badge variant="secondary">Free</Badge>
            </div>
          </RadioGroup>
        </div>

        {/* Address (only for delivery) */}
        {formData.deliveryType === 'delivery' && (
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-foreground">Address</label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground">City</label>
                <Input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Pincode</label>
                <Input
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="Enter pincode"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Phone Number</label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Delivery Instructions</label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                placeholder="e.g., Ring bell twice, deliver at back gate"
                className="mt-1 w-full p-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                rows={3}
              />
            </div>
          </div>
        )}

        {/* Delivery Time */}
        <div>
          <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Clock size={18} /> When do you want it?
          </p>
          <RadioGroup 
            value={formData.deliveryTime}
            onValueChange={(value) => setFormData(prev => ({ ...prev, deliveryTime: value as 'asap' | 'scheduled' }))}
          >
            <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
              <RadioGroupItem value="asap" id="asap" />
              <label htmlFor="asap" className="flex-1 cursor-pointer">
                <p className="font-medium text-foreground">ASAP</p>
                <p className="text-xs text-muted-foreground">Estimated: 30-40 minutes</p>
              </label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
              <RadioGroupItem value="scheduled" id="scheduled" />
              <label htmlFor="scheduled" className="flex-1 cursor-pointer">
                <p className="font-medium text-foreground">Schedule for later</p>
                <p className="text-xs text-muted-foreground">Choose your preferred time</p>
              </label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  )
}

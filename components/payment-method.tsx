'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Badge } from '@/components/ui/badge'
import { CreditCard, Wallet, QrCode, Clock } from 'lucide-react'

interface PaymentMethodProps {
  onSelect?: (method: PaymentMethod) => void
}

export type PaymentMethod = 'card' | 'upi' | 'wallet' | 'cod'

export function PaymentMethod({ onSelect }: PaymentMethodProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card')

  const handleSelect = (method: PaymentMethod) => {
    setSelectedMethod(method)
    onSelect?.(method)
  }

  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard size={20} className="text-primary" />
          Payment Method
        </CardTitle>
        <CardDescription>Choose how you want to pay</CardDescription>
      </CardHeader>

      <CardContent>
        <RadioGroup value={selectedMethod} onValueChange={(value) => handleSelect(value as PaymentMethod)}>
          <div className="space-y-3">
            {/* Card Payment */}
            <div 
              onClick={() => handleSelect('card')}
              className="flex items-center space-x-3 p-4 rounded-lg border-2 border-border hover:border-primary/50 cursor-pointer transition"
            >
              <RadioGroupItem value="card" id="card" className="flex-shrink-0" />
              <label htmlFor="card" className="flex-1 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <CreditCard size={16} /> Debit / Credit Card
                    </p>
                    <p className="text-xs text-muted-foreground">Visa, Mastercard, Amex</p>
                  </div>
                  <Badge variant="outline">Secure</Badge>
                </div>
              </label>
            </div>

            {/* UPI Payment */}
            <div 
              onClick={() => handleSelect('upi')}
              className="flex items-center space-x-3 p-4 rounded-lg border-2 border-border hover:border-primary/50 cursor-pointer transition"
            >
              <RadioGroupItem value="upi" id="upi" className="flex-shrink-0" />
              <label htmlFor="upi" className="flex-1 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <QrCode size={16} /> UPI
                    </p>
                    <p className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                  </div>
                  <Badge variant="default" className="bg-green-600">Instant</Badge>
                </div>
              </label>
            </div>

            {/* Wallet */}
            <div 
              onClick={() => handleSelect('wallet')}
              className="flex items-center space-x-3 p-4 rounded-lg border-2 border-border hover:border-primary/50 cursor-pointer transition"
            >
              <RadioGroupItem value="wallet" id="wallet" className="flex-shrink-0" />
              <label htmlFor="wallet" className="flex-1 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <Wallet size={16} /> FoodFlow Wallet
                    </p>
                    <p className="text-xs text-muted-foreground">Balance: ₹450</p>
                  </div>
                  <Badge variant="secondary">Available</Badge>
                </div>
              </label>
            </div>

            {/* Cash on Delivery */}
            <div 
              onClick={() => handleSelect('cod')}
              className="flex items-center space-x-3 p-4 rounded-lg border-2 border-border hover:border-primary/50 cursor-pointer transition"
            >
              <RadioGroupItem value="cod" id="cod" className="flex-shrink-0" />
              <label htmlFor="cod" className="flex-1 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <Clock size={16} /> Cash on Delivery
                    </p>
                    <p className="text-xs text-muted-foreground">Pay when you receive</p>
                  </div>
                  <Badge variant="outline">Available</Badge>
                </div>
              </label>
            </div>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  )
}

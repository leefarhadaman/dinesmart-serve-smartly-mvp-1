'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, CheckCircle, AlertCircle } from 'lucide-react'

interface Order {
  id: string
  customerName: string
  items: string[]
  total: number
  status: 'pending' | 'preparing' | 'ready' | 'completed'
  time: string
}

interface OrderTrackerProps {
  orders: Order[]
}

export function OrderTracker({ orders }: OrderTrackerProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-700'
      case 'preparing':
        return 'bg-blue-500/20 text-blue-700'
      case 'ready':
        return 'bg-green-500/20 text-green-700'
      case 'completed':
        return 'bg-gray-500/20 text-gray-700'
      default:
        return 'bg-gray-500/20 text-gray-700'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <AlertCircle size={16} />
      case 'preparing':
        return <Clock size={16} />
      case 'ready':
        return <CheckCircle size={16} />
      case 'completed':
        return <CheckCircle size={16} />
      default:
        return null
    }
  }

  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle>Live Orders</CardTitle>
        <CardDescription>{orders.length} active orders</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 max-h-96 overflow-y-auto">
        {orders.length > 0 ? (
          orders.map(order => (
            <div key={order.id} className="p-3 rounded-lg bg-card/50 border border-border/50 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">Order #{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">₹{order.total}</p>
                  <p className="text-xs text-muted-foreground">{order.time}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {order.items.slice(0, 2).map((item, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {item}
                  </Badge>
                ))}
                {order.items.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{order.items.length - 2} more
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border/50">
                <Badge className={`flex items-center gap-1 ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Badge>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="text-xs h-7">
                    Update Status
                  </Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No active orders</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

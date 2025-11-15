'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Clock, MapPin, Phone, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react'

interface OrderItem {
  name: string
  quantity: number
  price: number
}

interface Order {
  id: string
  date: string
  restaurant: string
  items: OrderItem[]
  total: number
  status: 'completed' | 'cancelled' | 'pending'
  deliveryAddress: string
  deliveryTime: string
  rating?: number
}

interface OrderHistoryProps {
  orders: Order[]
}

export function OrderHistory({ orders }: OrderHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'cancelled' | 'pending'>('all')

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.restaurant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.includes(searchQuery)
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-700'
      case 'cancelled':
        return 'bg-red-500/20 text-red-700'
      case 'pending':
        return 'bg-blue-500/20 text-blue-700'
      default:
        return 'bg-gray-500/20 text-gray-700'
    }
  }

  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle>Order History</CardTitle>
        <CardDescription>View and manage your past orders</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search and Filter */}
        <div className="space-y-3">
          <Input
            placeholder="Search by restaurant or order ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={() => setFilterStatus('all')}
              variant={filterStatus === 'all' ? 'default' : 'outline'}
              size="sm"
              className={filterStatus === 'all' ? 'bg-primary' : ''}
            >
              All Orders
            </Button>
            <Button
              onClick={() => setFilterStatus('completed')}
              variant={filterStatus === 'completed' ? 'default' : 'outline'}
              size="sm"
              className={filterStatus === 'completed' ? 'bg-green-600' : ''}
            >
              Completed
            </Button>
            <Button
              onClick={() => setFilterStatus('pending')}
              variant={filterStatus === 'pending' ? 'default' : 'outline'}
              size="sm"
              className={filterStatus === 'pending' ? 'bg-blue-600' : ''}
            >
              Pending
            </Button>
            <Button
              onClick={() => setFilterStatus('cancelled')}
              variant={filterStatus === 'cancelled' ? 'default' : 'outline'}
              size="sm"
              className={filterStatus === 'cancelled' ? 'bg-red-600' : ''}
            >
              Cancelled
            </Button>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredOrders.length > 0 ? (
            filteredOrders.map(order => (
              <div key={order.id} className="border border-border/50 rounded-lg overflow-hidden hover:border-primary/50 transition">
                {/* Order Header */}
                <button
                  onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  className="w-full p-4 flex items-center justify-between bg-card/50 hover:bg-card transition text-left"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-foreground">{order.restaurant}</h4>
                      <Badge className={`${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Order #{order.id}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} /> {order.date}
                      </span>
                      <span className="font-semibold text-primary">₹{order.total}</span>
                    </div>
                  </div>
                  {expandedOrder === order.id ? (
                    <ChevronUp size={20} className="text-muted-foreground" />
                  ) : (
                    <ChevronDown size={20} className="text-muted-foreground" />
                  )}
                </button>

                {/* Order Details */}
                {expandedOrder === order.id && (
                  <div className="p-4 border-t border-border/50 space-y-4">
                    {/* Items */}
                    <div>
                      <p className="font-semibold text-foreground mb-2">Items</p>
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm p-1.5 rounded bg-background/50">
                            <span>{item.name} x{item.quantity}</span>
                            <span className="font-medium">₹{(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="space-y-2 pt-2 border-t border-border/50">
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin size={14} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{order.deliveryAddress}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock size={14} className="text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">Delivered at {order.deliveryTime}</span>
                      </div>
                    </div>

                    {/* Rating */}
                    {order.status === 'completed' && (
                      <div className="space-y-2 pt-2 border-t border-border/50">
                        {order.rating ? (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Your Rating:</span>
                            <Badge variant="default">⭐ {order.rating}</Badge>
                          </div>
                        ) : (
                          <Button variant="outline" size="sm" className="w-full text-xs">
                            Rate this order
                          </Button>
                        )}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-2 border-t border-border/50">
                      {order.status === 'completed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 gap-2 border-primary/50 hover:border-primary"
                        >
                          <RotateCcw size={14} /> Reorder
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1 text-xs"
                      >
                        View Receipt
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="py-8 text-center">
              <p className="text-muted-foreground">No orders found</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

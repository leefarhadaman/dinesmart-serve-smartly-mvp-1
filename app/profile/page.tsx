'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProfileForm } from '@/components/profile-form'
import { OrderHistory } from '@/components/order-history'
import { LoyaltyRewards } from '@/components/loyalty-rewards'
import { useRouter } from 'next/navigation'
import { LogOut, Bell, Lock, ChevronLeft } from 'lucide-react'

// Mock data
const mockUserProfile = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+91-9876543210',
  address: '123 Main Street, Apartment 4B',
  city: 'New Delhi',
  pincode: '110001',
}

const mockOrders = [
  {
    id: '1001',
    date: 'Today, 2:30 PM',
    restaurant: 'The Urban Kitchen',
    items: [
      { name: 'Margherita Pizza', quantity: 1, price: 350 },
      { name: 'Coca Cola', quantity: 2, price: 80 },
    ],
    total: 510,
    status: 'completed' as const,
    deliveryAddress: '123 Main Street, Apartment 4B, New Delhi',
    deliveryTime: '2:45 PM',
    rating: 4.5,
  },
  {
    id: '1002',
    date: 'Yesterday, 7:15 PM',
    restaurant: 'Spice Haven',
    items: [
      { name: 'Butter Chicken', quantity: 1, price: 420 },
      { name: 'Naan', quantity: 3, price: 100 },
      { name: 'Lassi', quantity: 2, price: 80 },
    ],
    total: 780,
    status: 'completed' as const,
    deliveryAddress: '123 Main Street, Apartment 4B, New Delhi',
    deliveryTime: '7:45 PM',
  },
  {
    id: '1003',
    date: '2 days ago, 12:30 PM',
    restaurant: 'Fresh & Green',
    items: [
      { name: 'Caesar Salad', quantity: 2, price: 250 },
      { name: 'Fresh Orange Juice', quantity: 2, price: 120 },
    ],
    total: 740,
    status: 'completed' as const,
    deliveryAddress: '123 Main Street, Apartment 4B, New Delhi',
    deliveryTime: '12:50 PM',
  },
  {
    id: '1004',
    date: '3 days ago, 6:00 PM',
    restaurant: 'Dragon Feast',
    items: [
      { name: 'Kung Pao Chicken', quantity: 1, price: 320 },
      { name: 'Fried Rice', quantity: 1, price: 180 },
    ],
    total: 500,
    status: 'cancelled' as const,
    deliveryAddress: '123 Main Street, Apartment 4B, New Delhi',
    deliveryTime: 'N/A',
  },
]

const mockRewards = [
  {
    id: '1',
    title: '20% Off Next Order',
    points: 500,
    description: 'Get 20% discount on your next order',
    icon: '🎟️',
  },
  {
    id: '2',
    title: 'Free Delivery',
    points: 300,
    description: 'Free delivery on orders above ₹500',
    icon: '🚚',
  },
  {
    id: '3',
    title: '₹100 Cashback',
    points: 800,
    description: 'Get ₹100 back on next order',
    icon: '💰',
  },
  {
    id: '4',
    title: 'Premium Membership',
    points: 2000,
    description: '1 month of premium benefits',
    icon: '👑',
  },
]

export default function ProfilePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Button
            onClick={() => router.back()}
            variant="ghost"
            className="mb-4 gap-2"
          >
            <ChevronLeft size={20} />
            Back
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">My Account</h1>
              <p className="text-muted-foreground">Manage your profile and orders</p>
            </div>
            <Button variant="ghost" className="gap-2 text-destructive hover:text-destructive">
              <LogOut size={18} />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 border border-border">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border border-border p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-primary">24</p>
                <p className="text-xs text-muted-foreground mt-2">All time</p>
              </Card>
              <Card className="border border-border p-6">
                <p className="text-sm text-muted-foreground mb-1">Amount Spent</p>
                <p className="text-3xl font-bold text-accent">₹12,450</p>
                <p className="text-xs text-muted-foreground mt-2">All time</p>
              </Card>
              <Card className="border border-border p-6">
                <p className="text-sm text-muted-foreground mb-1">Loyalty Points</p>
                <p className="text-3xl font-bold text-foreground">2,480</p>
                <p className="text-xs text-muted-foreground mt-2">Available</p>
              </Card>
            </div>

            <ProfileForm profile={mockUserProfile} />
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <OrderHistory orders={mockOrders} />
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards">
            <LoyaltyRewards
              points={2480}
              tier="gold"
              pointsToNextTier={520}
              totalTierPoints={5000}
              rewards={mockRewards}
            />
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-4">
            <Card className="border border-border">
              <div className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-foreground">Account Settings</h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50">
                    <div className="flex items-center gap-3">
                      <Bell size={20} className="text-primary" />
                      <div>
                        <p className="font-medium text-foreground">Push Notifications</p>
                        <p className="text-xs text-muted-foreground">Receive order updates</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Manage
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50">
                    <div className="flex items-center gap-3">
                      <Lock size={20} className="text-primary" />
                      <div>
                        <p className="font-medium text-foreground">Password & Security</p>
                        <p className="text-xs text-muted-foreground">Update your password</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Update
                    </Button>
                  </div>
                </div>

                <div className="pt-4 border-t border-border space-y-3">
                  <h4 className="font-semibold text-foreground">Data & Privacy</h4>
                  <div className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start text-left">
                      Download Your Data
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-left">
                      Privacy Policy
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-left text-destructive hover:text-destructive">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

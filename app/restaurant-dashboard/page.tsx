'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { DashboardCard } from '@/components/dashboard-card'
import { MenuManagement } from '@/components/menu-management'
import { OrderTracker } from '@/components/order-tracker'
import { SalesAnalytics } from '@/components/sales-analytics'
import { CostTracking } from '@/components/cost-tracking'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Settings, LogOut, Menu } from 'lucide-react'
import { useRouter } from 'next/navigation'

// Mock data
const mockOrders = [
  {
    id: '1001',
    customerName: 'Raj Kumar',
    items: ['Margherita Pizza', 'Coca Cola'],
    total: 450,
    status: 'preparing' as const,
    time: '5 mins ago',
  },
  {
    id: '1002',
    customerName: 'Priya Singh',
    items: ['Butter Chicken', 'Naan', 'Lassi'],
    total: 680,
    status: 'pending' as const,
    time: '2 mins ago',
  },
  {
    id: '1003',
    customerName: 'Amit Patel',
    items: ['Caesar Salad', 'Iced Tea'],
    total: 330,
    status: 'ready' as const,
    time: '15 mins ago',
  },
]

const mockMenuItems = [
  { id: '1', name: 'Margherita Pizza', category: 'Pizza', price: 350, available: true, ordersToday: 24 },
  { id: '2', name: 'Pepperoni Pizza', category: 'Pizza', price: 400, available: true, ordersToday: 18 },
  { id: '3', name: 'Butter Chicken', category: 'Main Course', price: 420, available: true, ordersToday: 31 },
  { id: '4', name: 'Tandoori Chicken', category: 'Main Course', price: 380, available: false, ordersToday: 0 },
  { id: '5', name: 'Caesar Salad', category: 'Salad', price: 250, available: true, ordersToday: 12 },
]

const mockDailySales = [
  { date: 'Mon', sales: 12500, orders: 42 },
  { date: 'Tue', sales: 13200, orders: 45 },
  { date: 'Wed', sales: 11800, orders: 38 },
  { date: 'Thu', sales: 15600, orders: 52 },
  { date: 'Fri', sales: 18900, orders: 63 },
  { date: 'Sat', sales: 22400, orders: 71 },
  { date: 'Sun', sales: 19800, orders: 65 },
]

const mockTopItems = [
  { name: 'Butter Chicken', sales: 8950 },
  { name: 'Margherita Pizza', sales: 7200 },
  { name: 'Tandoori Paneer', sales: 5650 },
  { name: 'Biryani', sales: 4890 },
  { name: 'Caesar Salad', sales: 3200 },
]

const mockCategoryBreakdown = [
  { name: 'Main Course', value: 45 },
  { name: 'Pizza', value: 25 },
  { name: 'Salad', value: 15 },
  { name: 'Beverages', value: 10 },
  { name: 'Desserts', value: 5 },
]

const mockCosts = [
  { id: '1', name: 'Chicken Breast', quantity: 50, unit: 'kg', costPerUnit: 250, supplier: 'Fresh Farms', lastUpdated: '2 days ago' },
  { id: '2', name: 'Tomato', quantity: 30, unit: 'kg', costPerUnit: 40, supplier: 'Local Market', lastUpdated: '1 day ago' },
  { id: '3', name: 'Cheese', quantity: 20, unit: 'kg', costPerUnit: 450, supplier: 'Dairy Plus', lastUpdated: '3 days ago' },
  { id: '4', name: 'Flour', quantity: 100, unit: 'kg', costPerUnit: 35, supplier: 'Mills Ltd', lastUpdated: '1 week ago' },
]

export default function RestaurantDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')

  const totalOrders = mockOrders.length
  const totalRevenue = mockDailySales.reduce((sum, day) => sum + day.sales, 0)
  const activeOrders = mockOrders.filter(o => o.status !== 'completed').length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">R</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Restaurant Dashboard</h1>
              <p className="text-xs text-muted-foreground">The Urban Kitchen</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <Settings size={20} />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
              <LogOut size={20} />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* KPI Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <DashboardCard
            title="Total Revenue"
            value={`₹${(totalRevenue / 1000).toFixed(1)}K`}
            subtext="Last 7 days"
            trend={{ direction: 'up', percentage: 12 }}
            icon="📊"
          />
          <DashboardCard
            title="Total Orders"
            value={totalOrders}
            subtext="Active & completed"
            trend={{ direction: 'up', percentage: 8 }}
            icon="🛒"
          />
          <DashboardCard
            title="Average Order Value"
            value={`₹${Math.round(totalRevenue / mockDailySales.reduce((sum, d) => sum + d.orders, 0))}`}
            subtext="Per order"
            trend={{ direction: 'up', percentage: 5 }}
            icon="💰"
          />
          <DashboardCard
            title="Active Orders"
            value={activeOrders}
            subtext="Being prepared"
            icon="⏱️"
          />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 border border-border">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="costs">Costs</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <SalesAnalytics
              dailySales={mockDailySales}
              topItems={mockTopItems}
              categoryBreakdown={mockCategoryBreakdown}
            />
          </TabsContent>

          {/* Menu Tab */}
          <TabsContent value="menu">
            <MenuManagement items={mockMenuItems} />
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <OrderTracker orders={mockOrders} />
          </TabsContent>

          {/* Costs Tab */}
          <TabsContent value="costs">
            <CostTracking costs={mockCosts} />
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card className="border border-border mt-8 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="p-6 space-y-4">
            <h3 className="text-lg font-bold text-foreground">Quick Actions</h3>
            <div className="grid md:grid-cols-4 gap-3">
              <Button variant="outline" className="border-border hover:border-primary/50">
                Generate QR Code
              </Button>
              <Button variant="outline" className="border-border hover:border-primary/50">
                Update Menu Prices
              </Button>
              <Button variant="outline" className="border-border hover:border-primary/50">
                View Integrations
              </Button>
              <Button variant="outline" className="border-border hover:border-primary/50">
                Download Reports
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

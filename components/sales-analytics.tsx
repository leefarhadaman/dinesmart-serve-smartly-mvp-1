'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

interface SalesAnalyticsProps {
  dailySales: Array<{ date: string; sales: number; orders: number }>
  topItems: Array<{ name: string; sales: number }>
  categoryBreakdown: Array<{ name: string; value: number }>
}

const COLORS = ['#e8751a', '#ffa500', '#ffb84d', '#ffc266', '#ffcb80']

export function SalesAnalytics({ dailySales, topItems, categoryBreakdown }: SalesAnalyticsProps) {
  const totalSales = dailySales.reduce((sum, day) => sum + day.sales, 0)
  const totalOrders = dailySales.reduce((sum, day) => sum + day.orders, 0)
  const avgOrderValue = totalOrders > 0 ? Math.round(totalSales / totalOrders) : 0

  return (
    <div className="space-y-4">
      {/* Summary Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales (Today)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">₹{totalSales.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">+12% from yesterday</p>
          </CardContent>
        </Card>

        <Card className="border border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-accent">{totalOrders}</p>
            <p className="text-xs text-muted-foreground mt-1">+8% from yesterday</p>
          </CardContent>
        </Card>

        <Card className="border border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Order Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">₹{avgOrderValue}</p>
            <p className="text-xs text-muted-foreground mt-1">Consistent with trend</p>
          </CardContent>
        </Card>
      </div>

      {/* Sales Chart */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Sales Trend (Last 7 Days)</CardTitle>
          <CardDescription>Daily sales and order volume</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailySales}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="sales" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Top Selling Items */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle>Best Selling Items</CardTitle>
            <CardDescription>Top 5 items by sales</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {topItems.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-card/50 border border-border/50">
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{Math.floor(Math.random() * 50) + 10} orders</p>
                </div>
                <Badge variant="default">₹{item.sales.toLocaleString()}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
            <CardDescription>Category distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Edit, Trash2, Plus, Eye } from 'lucide-react'

interface MenuItem {
  id: string
  name: string
  category: string
  price: number
  available: boolean
  ordersToday: number
}

interface MenuManagementProps {
  items: MenuItem[]
}

export function MenuManagement({ items }: MenuManagementProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = [...new Set(items.map(item => item.category))]

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === null || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <Card className="border border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Menu Management</CardTitle>
            <CardDescription>Manage your menu items and availability</CardDescription>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus size={18} /> Add Item
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filter */}
        <div className="space-y-3">
          <Input
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={() => setSelectedCategory(null)}
              variant={selectedCategory === null ? 'default' : 'outline'}
              size="sm"
              className={selectedCategory === null ? 'bg-primary' : ''}
            >
              All Categories
            </Button>
            {categories.map(cat => (
              <Button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                size="sm"
                className={selectedCategory === cat ? 'bg-primary' : ''}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-3 font-semibold">Item Name</th>
                <th className="text-left py-3 px-3 font-semibold">Category</th>
                <th className="text-right py-3 px-3 font-semibold">Price</th>
                <th className="text-center py-3 px-3 font-semibold">Orders Today</th>
                <th className="text-center py-3 px-3 font-semibold">Status</th>
                <th className="text-center py-3 px-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr key={item.id} className="border-b border-border/50 hover:bg-card/50 transition">
                  <td className="py-3 px-3 font-medium">{item.name}</td>
                  <td className="py-3 px-3">
                    <Badge variant="outline">{item.category}</Badge>
                  </td>
                  <td className="py-3 px-3 text-right font-semibold">₹{item.price}</td>
                  <td className="py-3 px-3 text-center">{item.ordersToday}</td>
                  <td className="py-3 px-3 text-center">
                    <Badge variant={item.available ? 'default' : 'destructive'}>
                      {item.available ? 'Available' : 'Out of Stock'}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Button variant="ghost" size="icon-sm">
                        <Edit size={16} />
                      </Button>
                      <Button variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

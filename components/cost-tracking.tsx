'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, TrendingDown } from 'lucide-react'

interface CostItem {
  id: string
  name: string
  quantity: number
  unit: string
  costPerUnit: number
  supplier: string
  lastUpdated: string
}

interface CostTrackingProps {
  costs: CostItem[]
}

export function CostTracking({ costs }: CostTrackingProps) {
  const totalCost = costs.reduce((sum, item) => sum + (item.quantity * item.costPerUnit), 0)
  const avgItemCost = totalCost / costs.length

  return (
    <Card className="border border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Raw Material Cost Tracking</CardTitle>
            <CardDescription>Monitor ingredient expenses</CardDescription>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus size={18} /> Add Item
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Summary */}
        <div className="grid md:grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-xs text-muted-foreground mb-1">Total Monthly Cost</p>
            <p className="text-2xl font-bold text-primary">₹{totalCost.toLocaleString()}</p>
          </div>
          <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
            <p className="text-xs text-muted-foreground mb-1">Avg Item Cost</p>
            <p className="text-2xl font-bold text-accent">₹{Math.round(avgItemCost)}</p>
          </div>
          <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
            <p className="text-xs text-muted-foreground mb-1">Cost Trend</p>
            <p className="text-2xl font-bold text-green-600 flex items-center gap-1">
              <TrendingDown size={20} /> 5%
            </p>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {costs.map(item => (
            <div key={item.id} className="p-3 rounded-lg bg-card/50 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.supplier}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">₹{(item.quantity * item.costPerUnit).toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{item.quantity} {item.unit}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  ₹{item.costPerUnit}/{item.unit}
                </Badge>
                <span className="text-xs text-muted-foreground">Updated {item.lastUpdated}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

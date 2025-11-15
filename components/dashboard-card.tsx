'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface DashboardCardProps {
  title: string
  value: string | number
  subtext?: string
  trend?: {
    direction: 'up' | 'down'
    percentage: number
  }
  icon?: React.ReactNode
}

export function DashboardCard({ title, value, subtext, trend, icon }: DashboardCardProps) {
  return (
    <Card className="border border-border">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          {icon && <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">{icon}</div>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {subtext && <p className="text-xs text-muted-foreground mt-1">{subtext}</p>}
        {trend && (
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend.direction === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {trend.percentage}% {trend.direction === 'up' ? 'increase' : 'decrease'}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

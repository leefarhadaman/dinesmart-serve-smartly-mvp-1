'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Gift, Zap, Star } from 'lucide-react'

interface LoyaltyRewardsProps {
  points: number
  tier: 'bronze' | 'silver' | 'gold' | 'platinum'
  pointsToNextTier: number
  totalTierPoints: number
  rewards: Array<{
    id: string
    title: string
    points: number
    description: string
    icon: string
  }>
}

export function LoyaltyRewards({ points, tier, pointsToNextTier, totalTierPoints, rewards }: LoyaltyRewardsProps) {
  const progressPercent = ((totalTierPoints - pointsToNextTier) / totalTierPoints) * 100

  const getTierColor = (tierType: string) => {
    switch (tierType) {
      case 'bronze':
        return 'text-amber-700 bg-amber-100'
      case 'silver':
        return 'text-slate-700 bg-slate-100'
      case 'gold':
        return 'text-yellow-700 bg-yellow-100'
      case 'platinum':
        return 'text-purple-700 bg-purple-100'
      default:
        return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="space-y-4">
      {/* Main Rewards Card */}
      <Card className="border border-border bg-gradient-to-br from-primary/10 to-accent/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Zap className="text-primary" size={24} />
                Loyalty Rewards
              </CardTitle>
              <CardDescription>Earn points with every order</CardDescription>
            </div>
            <Badge className={`capitalize text-lg py-2 px-4 ${getTierColor(tier)}`}>
              {tier}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Points Display */}
          <div className="bg-background/50 rounded-lg p-4 border border-border/50">
            <p className="text-sm text-muted-foreground mb-1">Available Points</p>
            <p className="text-4xl font-bold text-primary">{points.toLocaleString()}</p>
          </div>

          {/* Progress to Next Tier */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-foreground">Progress to Next Tier</p>
              <p className="text-xs text-muted-foreground">{pointsToNextTier} points remaining</p>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </div>

          {/* Tier Benefits */}
          <div className="grid md:grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-background/50 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground mb-1">2x Points</p>
              <p className="font-semibold text-sm text-primary">Every Order</p>
            </div>
            <div className="p-2 rounded-lg bg-background/50 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground mb-1">Free Delivery</p>
              <p className="font-semibold text-sm text-primary">Unlocked</p>
            </div>
            <div className="p-2 rounded-lg bg-background/50 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground mb-1">Exclusive</p>
              <p className="font-semibold text-sm text-primary">Offers</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Rewards */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift size={20} className="text-primary" />
            Available Rewards
          </CardTitle>
          <CardDescription>Redeem your points for amazing rewards</CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          {rewards.map(reward => (
            <div key={reward.id} className="p-3 rounded-lg bg-card/50 border border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{reward.icon}</div>
                <div>
                  <p className="font-semibold text-foreground">{reward.title}</p>
                  <p className="text-xs text-muted-foreground">{reward.description}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-primary font-semibold">
                {reward.points} pts
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

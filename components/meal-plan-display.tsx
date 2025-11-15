'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Flame, DollarSign, Leaf, ShoppingCart, Edit3 } from 'lucide-react'

export interface MealItem {
  name: string
  description: string
  restaurant?: string
  price: number
  calories?: number
  prepTime?: string
  tags: string[]
}

export interface MealPlanItem {
  mealType: string
  meals: MealItem[]
  totalPrice: number
}

interface MealPlanDisplayProps {
  mealPlan: MealPlanItem[]
  onCustomize?: () => void
  onAddToCart?: (meal: MealItem) => void
}

export function MealPlanDisplay({ mealPlan, onCustomize, onAddToCart }: MealPlanDisplayProps) {
  const totalBudget = mealPlan.reduce((sum, meal) => sum + meal.totalPrice, 0)

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="border-2 border-primary/50 bg-gradient-to-br from-primary/10 to-accent/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            ✨ Your AI-Generated Meal Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Clock className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Meals Planned</p>
                <p className="font-bold">{mealPlan.length} meals</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <DollarSign className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Cost</p>
                <p className="font-bold">₹{totalBudget}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Flame className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Estimated Calories</p>
                <p className="font-bold">~2000 cal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Leaf className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Balanced</p>
                <p className="font-bold">Nutrition</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Meal Cards */}
      <div className="space-y-4">
        {mealPlan.map((mealSection, idx) => (
          <Card key={idx} className="overflow-hidden border border-border hover:border-primary/50 transition">
            <CardHeader className="bg-primary/5 pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  {mealSection.mealType === 'Breakfast' && '🌅'}
                  {mealSection.mealType === 'Brunch' && '☀️'}
                  {mealSection.mealType === 'Lunch' && '🍽️'}
                  {mealSection.mealType === 'Snack' && '🥗'}
                  {mealSection.mealType === 'Dinner' && '🌙'}
                  {mealSection.mealType === 'Late Night' && '🌃'}
                  {mealSection.mealType}
                </CardTitle>
                <Badge variant="secondary">₹{mealSection.totalPrice}</Badge>
              </div>
            </CardHeader>

            <CardContent className="pt-4 space-y-3">
              {mealSection.meals.map((meal, mealIdx) => (
                <div key={mealIdx} className="p-3 rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{meal.name}</h4>
                      {meal.restaurant && (
                        <p className="text-xs text-muted-foreground">from {meal.restaurant}</p>
                      )}
                    </div>
                    <span className="font-bold text-primary">₹{meal.price}</span>
                  </div>

                  <p className="text-sm text-foreground/70 mb-2">{meal.description}</p>

                  <div className="flex items-center flex-wrap gap-2 mb-3">
                    {meal.calories && (
                      <Badge variant="outline" className="text-xs">
                        <Flame size={12} className="mr-1" /> {meal.calories} cal
                      </Badge>
                    )}
                    {meal.prepTime && (
                      <Badge variant="outline" className="text-xs">
                        <Clock size={12} className="mr-1" /> {meal.prepTime}
                      </Badge>
                    )}
                    {meal.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    onClick={() => onAddToCart?.(meal)}
                    variant="outline"
                    size="sm"
                    className="w-full border-primary/50 hover:bg-primary/10"
                  >
                    <ShoppingCart size={16} /> Add to Cart
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={onCustomize}
          variant="outline"
          className="flex-1 border-border hover:border-primary/50"
        >
          <Edit3 size={18} /> Customize Plan
        </Button>
        <Button className="flex-1 bg-primary hover:bg-primary/90">
          <ShoppingCart size={18} /> Add All to Cart
        </Button>
      </div>
    </div>
  )
}

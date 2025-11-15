'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Coffee, Sun, Utensils, Cookie, Moon, Clock } from 'lucide-react'

const MEAL_TYPES = [
    { id: 'breakfast', label: 'Breakfast', icon: Coffee, emoji: '🌅', time: '7-10 AM' },
    { id: 'brunch', label: 'Brunch', icon: Sun, emoji: '☀️', time: '10 AM-12 PM' },
    { id: 'lunch', label: 'Lunch', icon: Utensils, emoji: '🍽️', time: '12-3 PM' },
    { id: 'snacks', label: 'Evening Snacks', icon: Cookie, emoji: '🥗', time: '4-6 PM' },
    { id: 'dinner', label: 'Dinner', icon: Moon, emoji: '🌙', time: '7-10 PM' },
    { id: 'late-dinner', label: 'Late Dinner', icon: Clock, emoji: '🌃', time: '10 PM+' },
]

interface MealTypeStepProps {
    selected: string[]
    onSelect: (types: string[]) => void
    onNext: () => void
}

export function MealTypeStep({ selected, onSelect, onNext }: MealTypeStepProps) {
    const toggleMealType = (id: string) => {
        if (selected.includes(id)) {
            onSelect(selected.filter(t => t !== id))
        } else {
            onSelect([...selected, id])
        }
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    What meals are you planning?
                </h2>
                <p className="text-lg text-muted-foreground">
                    Select one or more meal times
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {MEAL_TYPES.map((meal, idx) => {
                    const Icon = meal.icon
                    const isSelected = selected.includes(meal.id)

                    return (
                        <Card
                            key={meal.id}
                            onClick={() => toggleMealType(meal.id)}
                            className={`p-6 cursor-pointer transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 ${isSelected
                                    ? 'border-2 border-primary bg-primary/10 shadow-lg shadow-primary/20'
                                    : 'border border-border hover:border-primary/50'
                                }`}
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-16 h-16 rounded-xl flex items-center justify-center transition-colors ${isSelected ? 'bg-primary/20' : 'bg-muted'
                                    }`}>
                                    <span className="text-3xl">{meal.emoji}</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-foreground">{meal.label}</h3>
                                    <p className="text-sm text-muted-foreground">{meal.time}</p>
                                </div>
                                {isSelected && (
                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                                        <span className="text-primary-foreground text-lg">✓</span>
                                    </div>
                                )}
                            </div>
                        </Card>
                    )
                })}
            </div>

            <div className="flex justify-center pt-4">
                <Button
                    onClick={onNext}
                    disabled={selected.length === 0}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 h-14 px-12 text-lg"
                >
                    Continue
                </Button>
            </div>
        </div>
    )
}

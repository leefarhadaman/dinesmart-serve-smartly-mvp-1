'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const BUDGET_OPTIONS = [
    { id: 300, label: 'Budget Friendly', emoji: '💰', range: '₹200-400', description: 'Great value meals' },
    { id: 600, label: 'Moderate', emoji: '💵', range: '₹400-800', description: 'Quality dining' },
    { id: 1000, label: 'Premium', emoji: '💎', range: '₹800-1500', description: 'Fine dining experience' },
    { id: 2000, label: 'Luxury', emoji: '👑', range: '₹1500+', description: 'No limits' },
]

interface BudgetStepProps {
    selected: number | null
    onSelect: (budget: number) => void
    onNext: () => void
    onSkip: () => void
}

export function BudgetStep({ selected, onSelect, onNext, onSkip }: BudgetStepProps) {
    const handleSelect = (budget: number) => {
        onSelect(budget)
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    What's your budget?
                </h2>
                <p className="text-lg text-muted-foreground">
                    Per person, per meal
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {BUDGET_OPTIONS.map((option, idx) => {
                    const isSelected = selected === option.id

                    return (
                        <Card
                            key={option.id}
                            onClick={() => handleSelect(option.id)}
                            className={`p-8 cursor-pointer transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 ${isSelected
                                    ? 'border-2 border-primary bg-primary/10 shadow-lg shadow-primary/20'
                                    : 'border border-border hover:border-primary/50'
                                }`}
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            <div className="text-center space-y-4">
                                <div className={`w-20 h-20 rounded-2xl mx-auto flex items-center justify-center transition-colors ${isSelected ? 'bg-primary/20' : 'bg-muted'
                                    }`}>
                                    <span className="text-4xl">{option.emoji}</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-foreground mb-1">{option.label}</h3>
                                    <p className="text-lg text-primary font-semibold mb-2">{option.range}</p>
                                    <p className="text-sm text-muted-foreground">{option.description}</p>
                                </div>
                                {isSelected && (
                                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mx-auto">
                                        <span className="text-primary-foreground text-xl">✓</span>
                                    </div>
                                )}
                            </div>
                        </Card>
                    )
                })}
            </div>

            <div className="flex justify-center gap-4 pt-4">
                <Button
                    onClick={onSkip}
                    variant="outline"
                    size="lg"
                    className="h-14 px-8 text-lg"
                >
                    Skip - Any Budget
                </Button>
                <Button
                    onClick={onNext}
                    disabled={selected === null}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 h-14 px-12 text-lg"
                >
                    Continue
                </Button>
            </div>
        </div>
    )
}

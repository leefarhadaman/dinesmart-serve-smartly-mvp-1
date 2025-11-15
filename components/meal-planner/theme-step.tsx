'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const THEMES = [
    { id: 'indian', label: 'Indian', emoji: '🍛', color: 'from-orange-500 to-red-500' },
    { id: 'italian', label: 'Italian', emoji: '🍝', color: 'from-green-500 to-red-500' },
    { id: 'chinese', label: 'Chinese', emoji: '🥢', color: 'from-red-500 to-yellow-500' },
    { id: 'mexican', label: 'Mexican', emoji: '🌮', color: 'from-yellow-500 to-red-500' },
    { id: 'japanese', label: 'Japanese', emoji: '🍱', color: 'from-red-500 to-pink-500' },
    { id: 'thai', label: 'Thai', emoji: '🍜', color: 'from-green-500 to-yellow-500' },
    { id: 'mediterranean', label: 'Mediterranean', emoji: '🥙', color: 'from-blue-500 to-green-500' },
    { id: 'american', label: 'American', emoji: '🍔', color: 'from-red-500 to-blue-500' },
]

interface ThemeStepProps {
    selected: string
    onSelect: (theme: string) => void
    onNext: () => void
    onSkip: () => void
}

export function ThemeStep({ selected, onSelect, onNext, onSkip }: ThemeStepProps) {
    const handleSelect = (theme: string) => {
        onSelect(theme)
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    What cuisine are you craving?
                </h2>
                <p className="text-lg text-muted-foreground">
                    Pick a theme or skip to let AI surprise you
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {THEMES.map((theme, idx) => {
                    const isSelected = selected === theme.id

                    return (
                        <Card
                            key={theme.id}
                            onClick={() => handleSelect(theme.id)}
                            className={`p-6 cursor-pointer transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 ${isSelected
                                    ? 'border-2 border-primary bg-primary/10 shadow-lg shadow-primary/20'
                                    : 'border border-border hover:border-primary/50'
                                }`}
                            style={{ animationDelay: `${idx * 50}ms` }}
                        >
                            <div className="text-center space-y-3">
                                <div className={`w-16 h-16 rounded-xl mx-auto flex items-center justify-center bg-gradient-to-br ${theme.color} opacity-80`}>
                                    <span className="text-3xl">{theme.emoji}</span>
                                </div>
                                <h3 className="font-bold text-foreground">{theme.label}</h3>
                                {isSelected && (
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mx-auto">
                                        <span className="text-primary-foreground text-sm">✓</span>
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
                    Skip - Surprise Me
                </Button>
                <Button
                    onClick={onNext}
                    disabled={!selected}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 h-14 px-12 text-lg"
                >
                    Continue
                </Button>
            </div>
        </div>
    )
}

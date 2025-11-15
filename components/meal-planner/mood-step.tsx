'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const MOODS = [
    { id: 'healthy', label: 'Healthy & Fresh', emoji: '🥗', description: 'Light and nutritious' },
    { id: 'comfort', label: 'Comfort Food', emoji: '🍕', description: 'Warm and satisfying' },
    { id: 'adventurous', label: 'Adventurous', emoji: '🌶️', description: 'Try something new' },
    { id: 'indulgent', label: 'Indulgent', emoji: '🍰', description: 'Treat yourself' },
    { id: 'quick', label: 'Quick & Easy', emoji: '⚡', description: 'Fast and convenient' },
    { id: 'fancy', label: 'Fine Dining', emoji: '🍷', description: 'Elegant experience' },
]

interface MoodStepProps {
    selected: string
    onSelect: (mood: string) => void
    onNext: () => void
    onSkip: () => void
}

export function MoodStep({ selected, onSelect, onNext, onSkip }: MoodStepProps) {
    const handleSelect = (mood: string) => {
        onSelect(mood)
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    What's your mood?
                </h2>
                <p className="text-lg text-muted-foreground">
                    Help us match your vibe
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {MOODS.map((mood, idx) => {
                    const isSelected = selected === mood.id

                    return (
                        <Card
                            key={mood.id}
                            onClick={() => handleSelect(mood.id)}
                            className={`p-6 cursor-pointer transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 ${isSelected
                                    ? 'border-2 border-primary bg-primary/10 shadow-lg shadow-primary/20'
                                    : 'border border-border hover:border-primary/50'
                                }`}
                            style={{ animationDelay: `${idx * 80}ms` }}
                        >
                            <div className="text-center space-y-3">
                                <div className={`w-16 h-16 rounded-xl mx-auto flex items-center justify-center transition-colors ${isSelected ? 'bg-primary/20' : 'bg-muted'
                                    }`}>
                                    <span className="text-3xl">{mood.emoji}</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">{mood.label}</h3>
                                    <p className="text-xs text-muted-foreground">{mood.description}</p>
                                </div>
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
                    Skip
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

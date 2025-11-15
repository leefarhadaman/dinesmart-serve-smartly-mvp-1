'use client'

import { Card } from '@/components/ui/card'
import { Users, User, Heart, UserPlus } from 'lucide-react'

const COMPANY_OPTIONS = [
    { id: 'solo', label: 'Solo', icon: User, emoji: '🧘', description: 'Just me, myself, and I' },
    { id: 'couple', label: 'Couple', icon: Heart, emoji: '💑', description: 'Romantic dining for two' },
    { id: 'friends', label: 'Friends', icon: UserPlus, emoji: '👥', description: 'Hanging out with the crew' },
    { id: 'family', label: 'Family', icon: Users, emoji: '👨‍👩‍👧‍👦', description: 'Quality family time' },
]

interface CompanyStepProps {
    selected: string
    onSelect: (company: string) => void
}

export function CompanyStep({ selected, onSelect }: CompanyStepProps) {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    Who's joining you?
                </h2>
                <p className="text-lg text-muted-foreground">
                    This helps us suggest the perfect ambiance
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {COMPANY_OPTIONS.map((option, idx) => {
                    const Icon = option.icon
                    const isSelected = selected === option.id

                    return (
                        <Card
                            key={option.id}
                            onClick={() => onSelect(option.id)}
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
                                    <h3 className="text-2xl font-bold text-foreground mb-2">{option.label}</h3>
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
        </div>
    )
}

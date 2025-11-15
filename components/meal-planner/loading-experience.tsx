'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Sparkles, MapPin, Utensils, Search, Brain, CheckCircle } from 'lucide-react'

interface LoadingExperienceProps {
    preferences: any
}

const LOADING_STEPS = [
    { icon: MapPin, text: 'Scanning restaurants in your area...', duration: 2000 },
    { icon: Search, text: 'Analyzing your preferences...', duration: 2500 },
    { icon: Brain, text: 'AI is thinking of perfect matches...', duration: 3000 },
    { icon: Utensils, text: 'Curating your personalized menu...', duration: 2500 },
    { icon: Sparkles, text: 'Almost there! Finalizing suggestions...', duration: 2000 },
]

export function LoadingExperience({ preferences }: LoadingExperienceProps) {
    const [currentStep, setCurrentStep] = useState(0)
    const [completedSteps, setCompletedSteps] = useState<number[]>([])

    useEffect(() => {
        if (currentStep < LOADING_STEPS.length) {
            const timer = setTimeout(() => {
                setCompletedSteps(prev => [...prev, currentStep])
                setCurrentStep(prev => prev + 1)
            }, LOADING_STEPS[currentStep].duration)

            return () => clearTimeout(timer)
        }
    }, [currentStep])

    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4">
            <div className="max-w-2xl w-full space-y-8">
                {/* Animated Logo */}
                <div className="text-center space-y-6">
                    <div className="relative w-32 h-32 mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full animate-pulse opacity-20"></div>
                        <div className="absolute inset-4 bg-gradient-to-br from-primary to-accent rounded-full animate-spin-slow opacity-40"></div>
                        <div className="absolute inset-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                            <Sparkles className="text-primary-foreground animate-pulse" size={40} />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-2">
                            Creating Your Food Journey
                        </h2>
                        <p className="text-muted-foreground">
                            Our AI is working its magic...
                        </p>
                    </div>
                </div>

                {/* Loading Steps */}
                <Card className="p-8 border border-border bg-card/50 backdrop-blur">
                    <div className="space-y-6">
                        {LOADING_STEPS.map((step, idx) => {
                            const Icon = step.icon
                            const isActive = idx === currentStep
                            const isCompleted = completedSteps.includes(idx)

                            return (
                                <div
                                    key={idx}
                                    className={`flex items-center gap-4 transition-all duration-500 ${isActive ? 'scale-105' : isCompleted ? 'opacity-60' : 'opacity-30'
                                        }`}
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${isCompleted
                                            ? 'bg-green-500/20'
                                            : isActive
                                                ? 'bg-primary/20 animate-pulse'
                                                : 'bg-muted'
                                        }`}>
                                        {isCompleted ? (
                                            <CheckCircle className="text-green-600" size={24} />
                                        ) : (
                                            <Icon className={isActive ? 'text-primary animate-bounce' : 'text-muted-foreground'} size={24} />
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <p className={`font-medium transition-colors ${isActive ? 'text-foreground' : 'text-muted-foreground'
                                            }`}>
                                            {step.text}
                                        </p>
                                    </div>

                                    {isActive && (
                                        <div className="flex gap-1">
                                            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </Card>

                {/* Preferences Summary */}
                <Card className="p-6 border border-border/50 bg-card/30">
                    <h3 className="text-sm font-semibold text-muted-foreground mb-3">Your Preferences</h3>
                    <div className="flex flex-wrap gap-2">
                        {preferences.mealTypes.map((meal: string) => (
                            <span key={meal} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                {meal}
                            </span>
                        ))}
                        {preferences.company && (
                            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                                {preferences.company}
                            </span>
                        )}
                        {preferences.theme && (
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                {preferences.theme}
                            </span>
                        )}
                        {preferences.mood && (
                            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                                {preferences.mood}
                            </span>
                        )}
                    </div>
                </Card>

                {/* Fun Facts */}
                <div className="text-center">
                    <p className="text-sm text-muted-foreground italic">
                        💡 Did you know? Our AI analyzes over 1000+ restaurants to find your perfect match!
                    </p>
                </div>
            </div>
        </div>
    )
}

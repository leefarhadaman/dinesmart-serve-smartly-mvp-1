'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Sparkles, MapPin } from 'lucide-react'
import { MealTypeStep } from '@/components/meal-planner/meal-type-step'
import { CompanyStep } from '@/components/meal-planner/company-step'
import { ThemeStep } from '@/components/meal-planner/theme-step'
import { MoodStep } from '@/components/meal-planner/mood-step'
import { BudgetStep } from '@/components/meal-planner/budget-step'
import { LocationStep } from '@/components/meal-planner/location-step'
import { LoadingExperience } from '@/components/meal-planner/loading-experience'
import { ResultsDisplay } from '@/components/meal-planner/results-display'

export interface MealPlannerState {
  mealTypes: string[]
  company: string
  theme: string
  mood: string
  budget: number | null
  location: { lat: number; lng: number; address: string } | null
}

export default function AIMealPlannerPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<any>(null)

  const [state, setState] = useState<MealPlannerState>({
    mealTypes: [],
    company: '',
    theme: '',
    mood: '',
    budget: null,
    location: null,
  })

  const updateState = (updates: Partial<MealPlannerState>) => {
    setState(prev => ({ ...prev, ...updates }))
  }

  const handleNext = () => {
    setStep(prev => prev + 1)
  }

  const handleBack = () => {
    if (step === 0) {
      router.back()
    } else {
      setStep(prev => prev - 1)
    }
  }

  const handleSkip = () => {
    setStep(prev => prev + 1)
  }

  const handleGenerate = async () => {
    setIsLoading(true)

    try {
      const response = await fetch('/api/meal-plan-v2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferences: state })
      })

      const data = await response.json()
      setResults(data.suggestions)
      setStep(7) // Results step
    } catch (error) {
      console.error('Error generating meal plan:', error)
      alert('Failed to generate suggestions. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegenerate = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/meal-plan-v2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferences: state, regenerate: true })
      })

      const data = await response.json()
      setResults(data.suggestions)
    } catch (error) {
      console.error('Error regenerating:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return <LoadingExperience preferences={state} />
  }

  if (step === 7 && results) {
    return (
      <ResultsDisplay
        results={results}
        preferences={state}
        onBack={() => setStep(5)}
        onRegenerate={handleRegenerate}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button
            onClick={handleBack}
            variant="ghost"
            className="mb-4 gap-2"
          >
            <ChevronLeft size={20} />
            Back
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
                <Sparkles className="text-primary" size={28} />
                AI Meal Planner
              </h1>
              <p className="text-muted-foreground mt-1">
                Step {step + 1} of 6
              </p>
            </div>
            {/* Progress Bar */}
            <div className="hidden md:flex items-center gap-2">
              {[0, 1, 2, 3, 4, 5].map((s) => (
                <div
                  key={s}
                  className={`h-2 w-12 rounded-full transition-colors ${s <= step ? 'bg-primary' : 'bg-border'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {step === 0 && (
          <MealTypeStep
            selected={state.mealTypes}
            onSelect={(types) => updateState({ mealTypes: types })}
            onNext={handleNext}
          />
        )}

        {step === 1 && (
          <CompanyStep
            selected={state.company}
            onSelect={(company) => {
              updateState({ company })
              handleNext()
            }}
          />
        )}

        {step === 2 && (
          <ThemeStep
            selected={state.theme}
            onSelect={(theme) => updateState({ theme })}
            onNext={handleNext}
            onSkip={handleSkip}
          />
        )}

        {step === 3 && (
          <MoodStep
            selected={state.mood}
            onSelect={(mood) => updateState({ mood })}
            onNext={handleNext}
            onSkip={handleSkip}
          />
        )}

        {step === 4 && (
          <BudgetStep
            selected={state.budget}
            onSelect={(budget) => updateState({ budget })}
            onNext={handleNext}
            onSkip={handleSkip}
          />
        )}

        {step === 5 && (
          <LocationStep
            location={state.location}
            onLocationSet={(location) => updateState({ location })}
            onGenerate={handleGenerate}
          />
        )}
      </div>
    </div>
  )
}

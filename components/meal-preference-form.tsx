'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { ChefHat, Sparkles } from 'lucide-react'

export interface MealPreferences {
  mealType: string[]
  budget: [number, number]
  mood: string
  theme: string
  occasion: string
  cuisine: string[]
  dietary: string[]
  ingredients?: string
}

interface MealPreferenceFormProps {
  onSubmit: (preferences: MealPreferences) => void
  isLoading?: boolean
}

const MEAL_TYPES = ['Breakfast', 'Brunch', 'Lunch', 'Snack', 'Dinner', 'Late Night']
const MOODS = ['Healthy', 'Comfort Food', 'Adventurous', 'Light', 'Indulgent', 'Quick & Easy']
const THEMES = ['Vegetarian', 'Non-Vegetarian', 'Mixed', 'Seafood', 'Exotic', 'Local']
const OCCASIONS = ['Casual', 'Date Night', 'Family Gathering', 'Party', 'Work Lunch', 'Solo']
const CUISINES = ['Italian', 'Indian', 'Chinese', 'Mexican', 'Thai', 'Japanese', 'Mediterranean', 'American']
const DIETARY = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Low-Carb']

export function MealPreferenceForm({ onSubmit, isLoading = false }: MealPreferenceFormProps) {
  const [preferences, setPreferences] = useState<MealPreferences>({
    mealType: [],
    budget: [200, 1000],
    mood: '',
    theme: '',
    occasion: '',
    cuisine: [],
    dietary: [],
    ingredients: '',
  })

  const handleMealTypeToggle = (type: string) => {
    setPreferences(prev => ({
      ...prev,
      mealType: prev.mealType.includes(type)
        ? prev.mealType.filter(m => m !== type)
        : [...prev.mealType, type]
    }))
  }

  const handleCuisineToggle = (cuisine: string) => {
    setPreferences(prev => ({
      ...prev,
      cuisine: prev.cuisine.includes(cuisine)
        ? prev.cuisine.filter(c => c !== cuisine)
        : [...prev.cuisine, cuisine]
    }))
  }

  const handleDietaryToggle = (dietary: string) => {
    setPreferences(prev => ({
      ...prev,
      dietary: prev.dietary.includes(dietary)
        ? prev.dietary.filter(d => d !== dietary)
        : [...prev.dietary, dietary]
    }))
  }

  const handleSubmit = () => {
    if (preferences.mealType.length === 0 || !preferences.mood || !preferences.theme) {
      alert('Please select meal type, mood, and theme')
      return
    }
    onSubmit(preferences)
  }

  return (
    <div className="space-y-6">
      {/* Meal Type Selection */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChefHat size={20} className="text-primary" />
            What meals do you need?
          </CardTitle>
          <CardDescription>Select one or more meals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-3">
            {MEAL_TYPES.map(meal => (
              <label key={meal} className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-border hover:border-primary/50 transition-colors duration-300">
                <Checkbox
                  checked={preferences.mealType.includes(meal)}
                  onCheckedChange={() => handleMealTypeToggle(meal)}
                />
                <span className="font-medium text-sm">{meal}</span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Mood Selection */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>What's your mood?</CardTitle>
          <CardDescription>Choose the vibe for your meal</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-3">
            {MOODS.map(mood => (
              <button
                key={mood}
                onClick={() => setPreferences(prev => ({ ...prev, mood }))}
                className={`p-3 rounded-lg border-2 transition-colors duration-300 font-medium text-sm ${
                  preferences.mood === mood
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Theme Selection */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>What's the theme?</CardTitle>
          <CardDescription>Pick a cuisine or dining theme</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-3">
            {THEMES.map(theme => (
              <button
                key={theme}
                onClick={() => setPreferences(prev => ({ ...prev, theme }))}
                className={`p-3 rounded-lg border-2 transition-colors duration-300 font-medium text-sm ${
                  preferences.theme === theme
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Budget Selection */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Budget Range</CardTitle>
          <CardDescription>Select your budget per meal</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={preferences.budget}
            onValueChange={(value) => setPreferences(prev => ({
              ...prev,
              budget: [value[0], value[1]]
            }))}
            min={100}
            max={2000}
            step={50}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm font-medium">
            <span>₹{preferences.budget[0]}</span>
            <span>₹{preferences.budget[1]}</span>
          </div>
        </CardContent>
      </Card>

      {/* Occasion Selection */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>What's the occasion?</CardTitle>
          <CardDescription>Select the context for your meal</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-3">
            {OCCASIONS.map(occasion => (
              <button
                key={occasion}
                onClick={() => setPreferences(prev => ({ ...prev, occasion }))}
                className={`p-3 rounded-lg border-2 transition-colors duration-300 font-medium text-sm ${
                  preferences.occasion === occasion
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {occasion}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cuisine Selection */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Preferred Cuisines</CardTitle>
          <CardDescription>Select one or more cuisines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-3">
            {CUISINES.map(cuisine => (
              <label key={cuisine} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg border border-border hover:border-primary/50 transition-colors duration-300">
                <Checkbox
                  checked={preferences.cuisine.includes(cuisine)}
                  onCheckedChange={() => handleCuisineToggle(cuisine)}
                />
                <span className="font-medium text-sm">{cuisine}</span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dietary Preferences */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Dietary Preferences</CardTitle>
          <CardDescription>Any dietary restrictions?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-3">
            {DIETARY.map(diet => (
              <label key={diet} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg border border-border hover:border-primary/50 transition-colors duration-300">
                <Checkbox
                  checked={preferences.dietary.includes(diet)}
                  onCheckedChange={() => handleDietaryToggle(diet)}
                />
                <span className="font-medium text-sm">{diet}</span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Ingredients */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Additional Notes</CardTitle>
          <CardDescription>Any specific ingredients to include or avoid?</CardDescription>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="e.g., Include: mushrooms, Avoid: onions"
            value={preferences.ingredients || ''}
            onChange={(e) => setPreferences(prev => ({ ...prev, ingredients: e.target.value }))}
          />
        </CardContent>
      </Card>

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        disabled={isLoading || preferences.mealType.length === 0}
        className="w-full bg-primary hover:bg-primary/90 h-12 text-base font-semibold"
      >
        <Sparkles size={20} />
        {isLoading ? 'Creating Your AI Meal Plan...' : 'Generate Meal Plan'}
      </Button>
    </div>
  )
}

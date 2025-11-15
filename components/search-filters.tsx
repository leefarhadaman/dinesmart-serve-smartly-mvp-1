'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface SearchFiltersProps {
  onFilterChange: (filters: FilterState) => void
}

export interface FilterState {
  priceRange: [number, number]
  rating: number | null
  cuisines: string[]
  deliveryTime: number | null
  vegetarian: boolean
  vegan: boolean
  deals: boolean
}

const CUISINES = ['Italian', 'Indian', 'Chinese', 'Mexican', 'Japanese', 'Thai', 'French', 'American']
const RATINGS = [4.5, 4.0, 3.5, 3.0]

export function SearchFilters({ onFilterChange }: SearchFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    rating: null,
    cuisines: [],
    deliveryTime: null,
    vegetarian: false,
    vegan: false,
    deals: false,
  })

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    price: true,
    rating: true,
    cuisines: true,
    dietary: true,
    delivery: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)
    onFilterChange(updated)
  }

  const toggleCuisine = (cuisine: string) => {
    const updated = filters.cuisines.includes(cuisine)
      ? filters.cuisines.filter(c => c !== cuisine)
      : [...filters.cuisines, cuisine]
    handleFilterChange({ cuisines: updated })
  }

  const resetFilters = () => {
    const defaultFilters: FilterState = {
      priceRange: [0, 1000],
      rating: null,
      cuisines: [],
      deliveryTime: null,
      vegetarian: false,
      vegan: false,
      deals: false,
    }
    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  return (
    <Card className="border border-border sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Filters</CardTitle>
          <Button 
            onClick={resetFilters}
            variant="ghost"
            size="sm"
            className="text-xs text-primary hover:text-primary"
          >
            Reset
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Price Range */}
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="flex items-center justify-between w-full mb-3 hover:text-primary transition"
          >
            <span className="font-semibold text-sm">Price Range</span>
            {expandedSections.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {expandedSections.price && (
            <div className="space-y-3">
              <Slider
                value={filters.priceRange}
                onValueChange={(value) => handleFilterChange({ priceRange: [value[0], value[1]] })}
                min={0}
                max={1000}
                step={50}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>₹{filters.priceRange[0]}</span>
                <span>₹{filters.priceRange[1]}</span>
              </div>
            </div>
          )}
        </div>

        {/* Rating */}
        <div>
          <button
            onClick={() => toggleSection('rating')}
            className="flex items-center justify-between w-full mb-3 hover:text-primary transition"
          >
            <span className="font-semibold text-sm">Rating</span>
            {expandedSections.rating ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {expandedSections.rating && (
            <div className="space-y-2">
              {RATINGS.map((rating) => (
                <label key={rating} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.rating === rating}
                    onChange={() => handleFilterChange({ rating: filters.rating === rating ? null : rating })}
                    className="rounded"
                  />
                  <span className="text-sm">⭐ {rating}+</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Cuisines */}
        <div>
          <button
            onClick={() => toggleSection('cuisines')}
            className="flex items-center justify-between w-full mb-3 hover:text-primary transition"
          >
            <span className="font-semibold text-sm">Cuisines</span>
            {expandedSections.cuisines ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {expandedSections.cuisines && (
            <div className="space-y-2">
              {CUISINES.map((cuisine) => (
                <label key={cuisine} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={filters.cuisines.includes(cuisine)}
                    onCheckedChange={() => toggleCuisine(cuisine)}
                  />
                  <span className="text-sm">{cuisine}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Dietary */}
        <div>
          <button
            onClick={() => toggleSection('dietary')}
            className="flex items-center justify-between w-full mb-3 hover:text-primary transition"
          >
            <span className="font-semibold text-sm">Dietary</span>
            {expandedSections.dietary ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {expandedSections.dietary && (
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={filters.vegetarian}
                  onCheckedChange={(checked) => handleFilterChange({ vegetarian: !!checked })}
                />
                <span className="text-sm">Vegetarian</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={filters.vegan}
                  onCheckedChange={(checked) => handleFilterChange({ vegan: !!checked })}
                />
                <span className="text-sm">Vegan</span>
              </label>
            </div>
          )}
        </div>

        {/* Delivery */}
        <div>
          <button
            onClick={() => toggleSection('delivery')}
            className="flex items-center justify-between w-full mb-3 hover:text-primary transition"
          >
            <span className="font-semibold text-sm">Delivery Time</span>
            {expandedSections.delivery ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {expandedSections.delivery && (
            <div className="space-y-2">
              {[15, 30, 45, 60].map((time) => (
                <label key={time} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="delivery"
                    checked={filters.deliveryTime === time}
                    onChange={() => handleFilterChange({ deliveryTime: filters.deliveryTime === time ? null : time })}
                    className="rounded"
                  />
                  <span className="text-sm">Under {time} mins</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Deals */}
        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filters.deals}
              onCheckedChange={(checked) => handleFilterChange({ deals: !!checked })}
            />
            <span className="font-semibold text-sm">Show Deals Only</span>
          </label>
        </div>
      </CardContent>
    </Card>
  )
}

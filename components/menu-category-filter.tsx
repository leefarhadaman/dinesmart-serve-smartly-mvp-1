'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface MenuCategoryFilterProps {
  categories: string[]
  activeCategory: string | null
  onCategoryChange: (category: string | null) => void
}

export function MenuCategoryFilter({ 
  categories, 
  activeCategory, 
  onCategoryChange 
}: MenuCategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      <Button
        onClick={() => onCategoryChange(null)}
        variant={activeCategory === null ? 'default' : 'outline'}
        size="sm"
        className={activeCategory === null ? 'bg-primary' : ''}
      >
        All Items
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          onClick={() => onCategoryChange(category)}
          variant={activeCategory === category ? 'default' : 'outline'}
          size="sm"
          className={activeCategory === category ? 'bg-primary' : ''}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { User, Mail, Phone, MapPin, Save } from 'lucide-react'

interface UserProfile {
  name: string
  email: string
  phone: string
  address: string
  city: string
  pincode: string
  avatar?: string
}

interface ProfileFormProps {
  profile: UserProfile
  onSave?: (profile: UserProfile) => void
}

export function ProfileForm({ profile, onSave }: ProfileFormProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(profile)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    onSave?.(formData)
    setIsEditing(false)
  }

  return (
    <Card className="border border-border">
      <CardHeader className="flex items-center justify-between pb-3">
        <div>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Manage your profile details</CardDescription>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
            Edit Profile
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <User size={16} /> Full Name
            </label>
            {isEditing ? (
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            ) : (
              <p className="text-foreground p-2 rounded-lg bg-card/50">{formData.name}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Mail size={16} /> Email
            </label>
            {isEditing ? (
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            ) : (
              <p className="text-foreground p-2 rounded-lg bg-card/50">{formData.email}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Phone size={16} /> Phone Number
            </label>
            {isEditing ? (
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            ) : (
              <p className="text-foreground p-2 rounded-lg bg-card/50">{formData.phone}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <MapPin size={16} /> Pincode
            </label>
            {isEditing ? (
              <Input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Enter pincode"
              />
            ) : (
              <p className="text-foreground p-2 rounded-lg bg-card/50">{formData.pincode}</p>
            )}
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <MapPin size={16} /> Address
            </label>
            {isEditing ? (
              <Input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
              />
            ) : (
              <p className="text-foreground p-2 rounded-lg bg-card/50">{formData.address}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">City</label>
            {isEditing ? (
              <Input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter your city"
              />
            ) : (
              <p className="text-foreground p-2 rounded-lg bg-card/50">{formData.city}</p>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button
              onClick={handleSave}
              className="bg-primary hover:bg-primary/90 gap-2"
            >
              <Save size={16} /> Save Changes
            </Button>
            <Button
              onClick={() => {
                setFormData(profile)
                setIsEditing(false)
              }}
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

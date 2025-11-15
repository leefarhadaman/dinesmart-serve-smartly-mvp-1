'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MapPin, Navigation, Loader2 } from 'lucide-react'

// Popular Indian locations
const INDIAN_LOCATIONS = [
    'Mumbai, Maharashtra', 'Delhi', 'Bangalore, Karnataka', 'Hyderabad, Telangana',
    'Chennai, Tamil Nadu', 'Kolkata, West Bengal', 'Pune, Maharashtra', 'Ahmedabad, Gujarat',
    'Jaipur, Rajasthan', 'Surat, Gujarat', 'Lucknow, Uttar Pradesh', 'Kanpur, Uttar Pradesh',
    'Nagpur, Maharashtra', 'Indore, Madhya Pradesh', 'Thane, Maharashtra', 'Bhopal, Madhya Pradesh',
    'Visakhapatnam, Andhra Pradesh', 'Patna, Bihar', 'Vadodara, Gujarat', 'Ghaziabad, Uttar Pradesh',
    'Ludhiana, Punjab', 'Agra, Uttar Pradesh', 'Nashik, Maharashtra', 'Faridabad, Haryana',
    'Meerut, Uttar Pradesh', 'Rajkot, Gujarat', 'Varanasi, Uttar Pradesh', 'Srinagar, Jammu and Kashmir',
    'Aurangabad, Maharashtra', 'Dhanbad, Jharkhand', 'Amritsar, Punjab', 'Navi Mumbai, Maharashtra',
    'Allahabad, Uttar Pradesh', 'Ranchi, Jharkhand', 'Howrah, West Bengal', 'Coimbatore, Tamil Nadu',
    'Jabalpur, Madhya Pradesh', 'Gwalior, Madhya Pradesh', 'Vijayawada, Andhra Pradesh',
    'Jodhpur, Rajasthan', 'Madurai, Tamil Nadu', 'Raipur, Chhattisgarh', 'Kota, Rajasthan',
    'Chandigarh', 'Guwahati, Assam', 'Hubli-Dharwad, Karnataka', 'Mysore, Karnataka',
    'Tiruchirappalli, Tamil Nadu', 'Bareilly, Uttar Pradesh', 'Aligarh, Uttar Pradesh',
    'Tiruppur, Tamil Nadu', 'Moradabad, Uttar Pradesh', 'Jalandhar, Punjab', 'Bhubaneswar, Odisha',
    'Salem, Tamil Nadu', 'Warangal, Telangana', 'Thiruvananthapuram, Kerala', 'Guntur, Andhra Pradesh',
    'Bikaner, Rajasthan', 'Noida, Uttar Pradesh', 'Jamshedpur, Jharkhand', 'Bhilai, Chhattisgarh',
    'Cuttack, Odisha', 'Kochi, Kerala', 'Nellore, Andhra Pradesh', 'Bhavnagar, Gujarat',
    'Dehradun, Uttarakhand', 'Durgapur, West Bengal', 'Asansol, West Bengal', 'Rourkela, Odisha',
    'Nanded, Maharashtra', 'Kolhapur, Maharashtra', 'Ajmer, Rajasthan', 'Akola, Maharashtra',
    'Gulbarga, Karnataka', 'Jamnagar, Gujarat', 'Ujjain, Madhya Pradesh', 'Siliguri, West Bengal',
    'Jhansi, Uttar Pradesh', 'Ulhasnagar, Maharashtra', 'Jammu, Jammu and Kashmir', 'Mangalore, Karnataka',
    'Erode, Tamil Nadu', 'Belgaum, Karnataka', 'Tirunelveli, Tamil Nadu', 'Udaipur, Rajasthan',
    'Davanagere, Karnataka', 'Kozhikode, Kerala', 'Kurnool, Andhra Pradesh', 'Rajahmundry, Andhra Pradesh',
    'Bokaro, Jharkhand', 'Bellary, Karnataka', 'Patiala, Punjab', 'Agartala, Tripura',
    'Bhagalpur, Bihar', 'Muzaffarnagar, Uttar Pradesh', 'Latur, Maharashtra', 'Dhule, Maharashtra',
    'Rohtak, Haryana', 'Korba, Chhattisgarh', 'Bhilwara, Rajasthan', 'Muzaffarpur, Bihar',
    'Ahmednagar, Maharashtra', 'Mathura, Uttar Pradesh', 'Kollam, Kerala', 'Avadi, Tamil Nadu',
    // Popular Areas
    'Connaught Place, Delhi', 'Karol Bagh, Delhi', 'Saket, Delhi', 'Dwarka, Delhi', 'Rohini, Delhi',
    'Andheri, Mumbai', 'Bandra, Mumbai', 'Powai, Mumbai', 'Juhu, Mumbai', 'Thane West, Mumbai',
    'Koramangala, Bangalore', 'Indiranagar, Bangalore', 'Whitefield, Bangalore', 'HSR Layout, Bangalore', 'Electronic City, Bangalore',
    'Banjara Hills, Hyderabad', 'Hitech City, Hyderabad', 'Gachibowli, Hyderabad', 'Madhapur, Hyderabad', 'Kukatpally, Hyderabad',
    'T Nagar, Chennai', 'Anna Nagar, Chennai', 'Velachery, Chennai', 'Adyar, Chennai', 'Tambaram, Chennai',
    'Salt Lake, Kolkata', 'Park Street, Kolkata', 'Ballygunge, Kolkata', 'New Town, Kolkata', 'Howrah, Kolkata',
    'Viman Nagar, Pune', 'Hinjewadi, Pune', 'Kothrud, Pune', 'Wakad, Pune', 'Baner, Pune',
]

interface LocationStepProps {
    location: { lat: number; lng: number; address: string } | null
    onLocationSet: (location: { lat: number; lng: number; address: string }) => void
    onGenerate: () => void
}

export function LocationStep({ location, onLocationSet, onGenerate }: LocationStepProps) {
    const [isGettingLocation, setIsGettingLocation] = useState(false)
    const [manualAddress, setManualAddress] = useState('')
    const [showSuggestions, setShowSuggestions] = useState(false)

    const handleGetCurrentLocation = () => {
        setIsGettingLocation(true)
        
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords
                    const address = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                    
                    onLocationSet({
                        lat: latitude,
                        lng: longitude,
                        address: `Current Location (${address})`
                    })
                    
                    setIsGettingLocation(false)
                },
                (error) => {
                    console.error('Error getting location:', error)
                    alert('Unable to get your location. Please enter manually.')
                    setIsGettingLocation(false)
                }
            )
        } else {
            alert('Geolocation is not supported by your browser')
            setIsGettingLocation(false)
        }
    }

    const handleManualLocation = (address?: string) => {
        const selectedAddress = address || manualAddress.trim()
        if (selectedAddress) {
            onLocationSet({
                lat: 0,
                lng: 0,
                address: selectedAddress
            })
            setManualAddress('')
            setShowSuggestions(false)
        }
    }

    const filteredSuggestions = useMemo(() => {
        if (!manualAddress || manualAddress.length < 3) return []
        const query = manualAddress.toLowerCase()
        return INDIAN_LOCATIONS.filter(loc => 
            loc.toLowerCase().includes(query)
        ).slice(0, 8)
    }, [manualAddress])

    const handleInputChange = (value: string) => {
        setManualAddress(value)
        setShowSuggestions(value.length >= 3)
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-3">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    Where are you?
                </h2>
                <p className="text-lg text-muted-foreground">
                    We'll find the best restaurants near you
                </p>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
                {/* Current Location Button */}
                <Card className="p-8 border-2 border-dashed border-primary/50 hover:border-primary transition-colors">
                    <div className="text-center space-y-4">
                        <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto flex items-center justify-center">
                            <Navigation className="text-primary" size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-foreground mb-2">Use Current Location</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Get instant recommendations nearby
                            </p>
                        </div>
                        <Button
                            onClick={handleGetCurrentLocation}
                            disabled={isGettingLocation}
                            size="lg"
                            className="bg-primary hover:bg-primary/90 h-12 px-8"
                        >
                            {isGettingLocation ? (
                                <>
                                    <Loader2 className="animate-spin mr-2" size={20} />
                                    Getting Location...
                                </>
                            ) : (
                                <>
                                    <Navigation className="mr-2" size={20} />
                                    Enable Location
                                </>
                            )}
                        </Button>
                    </div>
                </Card>

                {/* Divider */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-background text-muted-foreground">OR</span>
                    </div>
                </div>

                {/* Manual Location Input */}
                <Card className="p-6 border border-border">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-foreground">
                            <MapPin className="text-primary" size={20} />
                            <h3 className="font-bold">Enter Location Manually</h3>
                        </div>
                        <div className="relative">
                            <div className="flex gap-2">
                                <Input
                                    placeholder="Type city or area (e.g., Mumbai, Bangalore, Koramangala)..."
                                    value={manualAddress}
                                    onChange={(e) => handleInputChange(e.target.value)}
                                    onFocus={() => manualAddress.length >= 3 && setShowSuggestions(true)}
                                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                    className="flex-1"
                                    onKeyPress={(e) => e.key === 'Enter' && handleManualLocation()}
                                />
                                <Button
                                    onClick={() => handleManualLocation()}
                                    disabled={!manualAddress.trim()}
                                    variant="outline"
                                >
                                    Set
                                </Button>
                            </div>
                            
                            {/* Suggestions Dropdown */}
                            {showSuggestions && filteredSuggestions.length > 0 && (
                                <Card className="absolute top-full left-0 right-0 mt-2 z-50 max-h-64 overflow-y-auto border border-border shadow-lg bg-background">
                                    <div className="p-2">
                                        {filteredSuggestions.map((suggestion, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleManualLocation(suggestion)}
                                                className="w-full text-left px-4 py-3 hover:bg-primary/10 rounded-lg transition-colors flex items-center gap-3 group"
                                            >
                                                <MapPin size={16} className="text-primary flex-shrink-0" />
                                                <span className="text-sm text-foreground group-hover:text-primary">
                                                    {suggestion}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </Card>
                            )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            💡 Start typing to see suggestions from 100+ Indian cities
                        </p>
                    </div>
                </Card>

                {/* Selected Location Display */}
                {location && (
                    <Card className="p-6 bg-primary/5 border-primary/50 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                                <MapPin className="text-primary" size={20} />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground mb-1">Selected Location</p>
                                <p className="font-semibold text-foreground">{location.address}</p>
                            </div>
                            <Button
                                onClick={() => onLocationSet(null as any)}
                                variant="ghost"
                                size="sm"
                            >
                                Change
                            </Button>
                        </div>
                    </Card>
                )}

                {/* Generate Button */}
                <div className="pt-4">
                    <Button
                        onClick={onGenerate}
                        disabled={!location}
                        size="lg"
                        className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 h-16 text-lg font-bold shadow-lg shadow-primary/30"
                    >
                        ✨ Find My Perfect Meals
                    </Button>
                </div>
            </div>
        </div>
    )
}

'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { QrCode, Search, Sparkles, BarChart3, Zap, Brain } from 'lucide-react'

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-lg shadow-primary/30">
                <Brain className="text-primary-foreground" size={24} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">DINESMART</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-foreground/70 hover:text-primary transition-colors duration-300">Features</a>
              <a href="#ai" className="text-foreground/70 hover:text-primary transition-colors duration-300">AI Meals</a>
              <a href="#restaurant" className="text-foreground/70 hover:text-primary transition-colors duration-300">For Restaurants</a>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" className="text-foreground/70 hover:text-primary">Sign In</Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-24 md:py-40 min-h-screen flex items-center">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 opacity-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 w-fit">
                  <Sparkles size={16} className="text-primary" />
                  <span className="text-sm font-semibold text-primary">Powered by AI</span>
                </div>

                <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                  <span className="text-foreground">Smart </span>
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Food</span>
                  <span className="text-foreground"> at Your </span>
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Door</span>
                </h1>

                <p className="text-xl text-foreground/70 leading-relaxed max-w-lg">
                  Discover personalized meals curated by AI. Scan QR codes to order instantly. Restaurants manage everything in one powerful dashboard.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                <Button
                  size="lg"
                  onClick={() => router.push('/ai-meal-planner')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30 h-14 text-base gap-2 hover:scale-105 transition-transform duration-300"
                >
                  <Sparkles size={20} />
                  Try AI Meal Planner
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => router.push('/restaurant-dashboard')}
                  className="border-foreground/20 hover:bg-foreground/10 h-14 text-base hover:scale-105 transition-transform duration-300"
                >
                  For Restaurants
                </Button>
              </div>

              <div className="flex gap-8 pt-8 text-sm">
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                  <div className="font-bold text-primary text-2xl">50K+</div>
                  <div className="text-foreground/60">Meals Ordered</div>
                </div>
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                  <div className="font-bold text-primary text-2xl">1000+</div>
                  <div className="text-foreground/60">Restaurants</div>
                </div>
              </div>
            </div>

            <div className="relative h-96 md:h-full min-h-96 animate-in fade-in slide-in-from-right-8 duration-1000">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl border border-primary/30 bg-white/5 backdrop-blur-xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center z-10">
                    <div className="mb-6 animate-bounce">
                      <Brain size={80} className="text-primary mx-auto opacity-60" />
                    </div>
                    <p className="text-foreground/60 font-semibold">AI-Powered Intelligence</p>
                    <p className="text-foreground/40 text-sm mt-2">Real-time meal planning</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Why Choose DINESMART</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              The complete platform for food lovers and restaurant owners
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: 'AI Meal Planning', desc: 'Personalized meal suggestions based on mood, budget, and cravings', color: 'from-primary' },
              { icon: QrCode, title: 'QR Code Ordering', desc: 'Scan and order instantly without downloading an app', color: 'from-accent' },
              { icon: Search, title: 'Smart Discovery', desc: 'Find restaurants and dishes tailored to your preferences', color: 'from-primary' },
            ].map((feature) => {
              const IconComp = feature.icon
              return (
                <Card key={feature.title} className="p-8 border-border/50 bg-white/5 backdrop-blur-xl hover:scale-105 transition-transform duration-300 group">
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} to-accent/40 rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-primary/30 group-hover:shadow-xl transition-shadow duration-300`}>
                    <IconComp className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{feature.desc}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section id="ai" className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-background to-accent/5" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 order-2 md:order-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 w-fit">
                  <Sparkles size={16} className="text-primary" />
                  <span className="text-sm font-semibold text-primary">AI POWERED</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Your Personal Meal Curator
                </h2>
              </div>

              <p className="text-lg text-foreground/70 leading-relaxed">
                Tell DINESMART your mood, budget, cuisine preference, and dietary needs. Our advanced AI creates personalized meal itineraries for breakfast, lunch, dinner, and everything in between.
              </p>

              <div className="space-y-4">
                {[
                  'Budget-aware suggestions',
                  'Mood-matched menus',
                  'Dietary preferences',
                  'Nutritional balance',
                  'Variety & discovery',
                  'One-click ordering'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                    <span className="text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                onClick={() => router.push('/ai-meal-planner')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30 h-14 text-base gap-2 hover:scale-105 transition-transform duration-300 w-fit"
              >
                <Sparkles size={20} />
                Explore AI Planner
              </Button>
            </div>

            <div className="relative h-96 order-1 md:order-2 animate-in fade-in slide-in-from-right-8 duration-1000">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl border border-primary/30 bg-white/5 backdrop-blur-xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Sparkles size={80} className="text-primary mx-auto opacity-60 animate-pulse" />
                    <p className="text-foreground/60 font-semibold mt-4">Intelligent Recommendations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Section */}
      <section id="restaurant" className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-96 animate-in fade-in slide-in-from-left-8 duration-1000">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl border border-primary/30 bg-white/5 backdrop-blur-xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 size={80} className="text-primary mx-auto opacity-60" />
                    <p className="text-foreground/60 font-semibold mt-4">Business Intelligence</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Restaurant Owners
                </h2>
                <p className="text-lg text-foreground/70">
                  Everything you need to run a modern restaurant. Manage menus, track analytics, monitor costs, and integrate with multiple platforms.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: QrCode, label: 'QR Menu Management' },
                  { icon: BarChart3, label: 'Sales Analytics' },
                  { icon: Zap, label: 'Dynamic Pricing' },
                  { icon: Brain, label: 'AI Insights' },
                ].map((item) => {
                  const IconComp = item.icon
                  return (
                    <div key={item.label} className="p-4 bg-white/5 backdrop-blur-xl rounded-lg border border-border/50 hover:scale-105 transition-transform duration-300">
                      <IconComp className="text-primary mb-3" size={24} />
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    </div>
                  )
                })}
              </div>

              <Button
                size="lg"
                onClick={() => router.push('/restaurant-dashboard')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30 h-14 text-base gap-2 hover:scale-105 transition-transform duration-300 w-full"
              >
                <Zap size={20} />
                Partner With Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-background to-accent/10" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-white/5 backdrop-blur-xl border border-primary/50 rounded-2xl p-12 md:p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Ready to Transform Your Food Experience?
            </h2>
            <p className="text-lg text-foreground/70 mb-10 max-w-2xl mx-auto">
              Join thousands of users and restaurants already using DINESMART
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => router.push('/discover')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30 h-14 text-base hover:scale-105 transition-transform duration-300"
              >
                Start Ordering Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => router.push('/restaurant-dashboard')}
                className="border-foreground/20 hover:bg-foreground/10 h-14 text-base hover:scale-105 transition-transform duration-300"
              >
                Partner Program
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4 bg-background/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Brain className="text-primary-foreground" size={24} />
                </div>
                <span className="font-bold text-foreground">DINESMART</span>
              </div>
              <p className="text-foreground/60 text-sm">
                AI-powered food ordering and meal planning for the modern world.
              </p>
            </div>
            {[
              { title: 'Product', items: ['Features', 'Pricing', 'AI Planner', 'QR Menus'] },
              { title: 'For Restaurants', items: ['Dashboard', 'Analytics', 'Integration', 'Support'] },
              { title: 'Company', items: ['About', 'Blog', 'Contact', 'Privacy'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-bold text-foreground mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-foreground/60 hover:text-primary transition-colors duration-300 text-sm">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border/50 pt-8 text-center text-sm text-foreground/60">
            <p>&copy; 2025 DINESMART. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

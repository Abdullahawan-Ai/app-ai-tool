'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  Sparkles, 
  Zap, 
  TrendingUp, 
  Users, 
  Play,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export function Hero() {
  const [currentFeature, setCurrentFeature] = useState(0)
  
  const features = [
    {
      icon: Sparkles,
      text: 'AI-Powered Content Generation',
      color: 'from-ai-glow to-ai-neural'
    },
    {
      icon: TrendingUp,
      text: 'Viral Trend Discovery',
      color: 'from-ai-neural to-ai-quantum'
    },
    {
      icon: Zap,
      text: 'Smart Scheduling & Automation',
      color: 'from-ai-quantum to-ai-glow'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [features.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-ai-glow/20 to-ai-neural/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-br from-ai-neural/20 to-ai-quantum/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-ai-quantum/20 to-ai-glow/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Main Headline */}
        <div className="max-w-4xl mx-auto mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent">
              Create Viral Content
            </span>
            <br />
            <span className="bg-gradient-to-r from-ai-glow via-ai-neural to-ai-quantum bg-clip-text text-transparent">
              with AI Intelligence
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl lg:text-2xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Discover trending topics, generate viral-ready content ideas, and schedule posts at optimal times. 
            The AI-powered platform that transforms creators into viral sensations.
          </p>
        </div>

        {/* Feature Rotator */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-center space-x-3 bg-white/10 dark:bg-neutral-900/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20 dark:border-neutral-700/20">
            <div className={`w-8 h-8 bg-gradient-to-r ${features[currentFeature].color} rounded-lg flex items-center justify-center`}>
              <features[currentFeature].icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-medium text-neutral-700 dark:text-neutral-200">
              {features[currentFeature].text}
            </span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-ai-glow to-ai-neural hover:from-ai-glow/90 hover:to-ai-neural/90 text-white text-lg px-8 py-4 h-auto shadow-2xl hover:shadow-ai-glow/25 transition-all duration-300 transform hover:scale-105"
            asChild
          >
            <Link href="/auth/signup">
              Start Creating Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-neutral-300 dark:border-neutral-600 text-lg px-8 py-4 h-auto hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all duration-300"
            asChild
          >
            <Link href="#demo">
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Link>
          </Button>
        </div>

        {/* Social Proof */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>10,000+ Creators</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <span>99.9% Uptime</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-ai-glow" />
              <span>500% Engagement Boost</span>
            </div>
          </div>
        </div>

        {/* Platform Logos */}
        <div className="mt-16">
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">Trusted by creators on</p>
          <div className="flex items-center justify-center space-x-8 opacity-60">
            <div className="text-2xl font-bold text-platforms-youtube">YouTube</div>
            <div className="text-2xl font-bold text-platforms-instagram">Instagram</div>
            <div className="text-2xl font-bold text-platforms-tiktok">TikTok</div>
            <div className="text-2xl font-bold text-platforms-twitter">Twitter</div>
            <div className="text-2xl font-bold text-platforms-facebook">Facebook</div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-10 hidden lg:block">
        <div className="w-32 h-32 bg-gradient-to-br from-ai-glow/30 to-ai-neural/30 rounded-full blur-xl animate-float" />
      </div>
      
      <div className="absolute bottom-1/4 left-10 hidden lg:block">
        <div className="w-24 h-24 bg-gradient-to-br from-ai-neural/30 to-ai-quantum/30 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-neutral-400 dark:border-neutral-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-neutral-400 dark:bg-neutral-500 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
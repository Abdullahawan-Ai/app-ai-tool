'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  TrendingUp, 
  Users,
  CheckCircle
} from 'lucide-react'

const benefits = [
  {
    icon: Zap,
    title: 'Start Creating in Minutes',
    description: 'No complex setup required. Get started with AI content generation immediately.'
  },
  {
    icon: TrendingUp,
    title: 'See Results Fast',
    description: 'Our users typically see engagement improvements within the first week.'
  },
  {
    icon: Users,
    title: 'Join 10,000+ Creators',
    description: 'Be part of a growing community of successful content creators.'
  },
  {
    icon: CheckCircle,
    title: 'Risk-Free Trial',
    description: 'Try all features free for 14 days. No credit card required.'
  }
]

export function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-neutral-900 via-blue-900/20 to-purple-900/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-ai-glow/20 to-ai-neural/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-ai-neural/20 to-ai-quantum/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-ai-quantum/20 to-ai-glow/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main CTA Content */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-ai-glow/20 to-ai-neural/20 rounded-full px-6 py-3 border border-ai-glow/30 mb-8">
            <Sparkles className="w-5 h-5 text-ai-glow" />
            <span className="text-ai-glow font-medium">
              Limited Time: 50% Off First Year
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">
              Ready to Transform Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-ai-glow via-ai-neural to-ai-quantum bg-clip-text text-transparent">
              Content Strategy?
            </span>
          </h2>
          
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Join thousands of creators who have already revolutionized their content creation 
            with AI-powered insights, viral trend discovery, and automated workflows.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-ai-glow to-ai-neural hover:from-ai-glow/90 hover:to-ai-neural/90 text-white text-lg px-8 py-4 h-auto shadow-2xl hover:shadow-ai-glow/25 transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <Link href="/auth/signup">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-white/30 text-white hover:bg-white hover:text-neutral-900 text-lg px-8 py-4 h-auto transition-all duration-300"
              asChild
            >
              <Link href="/demo">
                Watch Demo
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-neutral-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-ai-glow to-ai-neural rounded-xl flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-neutral-300 text-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Social Proof */}
        <div className="text-center">
          <p className="text-neutral-400 mb-4">Trusted by creators from</p>
          <div className="flex items-center justify-center space-x-8 opacity-60">
            <div className="text-xl font-bold text-platforms-youtube">YouTube</div>
            <div className="text-xl font-bold text-platforms-instagram">Instagram</div>
            <div className="text-xl font-bold text-platforms-tiktok">TikTok</div>
            <div className="text-xl font-bold text-platforms-twitter">Twitter</div>
            <div className="text-xl font-bold text-platforms-facebook">Facebook</div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-ai-glow/10 to-ai-neural/10 rounded-full px-8 py-4 border border-ai-glow/20">
            <div className="w-3 h-3 bg-ai-glow rounded-full animate-pulse" />
            <span className="text-ai-glow font-medium text-lg">
              Don't wait - start creating viral content today!
            </span>
            <div className="w-3 h-3 bg-ai-neural rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import { 
  Search, 
  Lightbulb, 
  PenTool, 
  Calendar, 
  BarChart3, 
  TrendingUp,
  ArrowRight
} from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Discover Trends',
    description: 'AI analyzes millions of posts to identify trending topics, viral content patterns, and emerging opportunities across all platforms.',
    color: 'from-ai-glow to-ai-neural',
    features: ['Real-time trend detection', 'Niche-specific insights', 'Viral velocity tracking', 'Competitor analysis']
  },
  {
    icon: Lightbulb,
    title: 'Generate Ideas',
    description: 'Transform trends into viral content ideas with AI-powered brainstorming, hooks, titles, and creative concepts.',
    color: 'from-ai-neural to-ai-quantum',
    features: ['AI idea generation', 'Viral hook creation', 'Title optimization', 'Content variations']
  },
  {
    icon: PenTool,
    title: 'Create Content',
    description: 'Generate scripts, captions, hashtags, and thumbnails optimized for each platform and audience.',
    color: 'from-ai-quantum to-ai-glow',
    features: ['Script generation', 'Caption creation', 'Hashtag research', 'Thumbnail design']
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'AI determines the optimal posting times based on your audience behavior and platform algorithms.',
    color: 'from-ai-glow to-ai-neural',
    features: ['Best-time recommendations', 'Cross-platform sync', 'Automated reminders', 'Conflict detection']
  },
  {
    icon: BarChart3,
    title: 'Track Performance',
    description: 'Monitor your content performance with real-time analytics and AI-powered insights for optimization.',
    color: 'from-ai-neural to-ai-quantum',
    features: ['Real-time metrics', 'Engagement analysis', 'Growth predictions', 'Optimization tips']
  },
  {
    icon: TrendingUp,
    title: 'Scale & Optimize',
    description: 'Use performance data to refine your strategy and scale successful content across platforms.',
    color: 'from-ai-quantum to-ai-glow',
    features: ['Performance insights', 'Strategy optimization', 'Content scaling', 'ROI tracking']
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-neutral-50 dark:bg-neutral-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent">
              How It Works
            </span>
            <br />
            <span className="bg-gradient-to-r from-ai-glow via-ai-neural to-ai-quantum bg-clip-text text-transparent">
              in 6 Simple Steps
            </span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
            From trend discovery to viral success, our AI-powered platform streamlines 
            your entire content creation workflow.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative p-6 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-700 hover:border-ai-glow/50 dark:hover:border-ai-glow/50 transition-all duration-300 hover:shadow-xl hover:shadow-ai-glow/10 hover:-translate-y-1"
            >
              {/* Step Number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-r from-ai-glow to-ai-neural rounded-full flex items-center justify-center text-white font-bold text-sm">
                {index + 1}
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 text-neutral-900 dark:text-white group-hover:text-ai-glow transition-colors duration-300">
                {step.title}
              </h3>
              
              <p className="text-neutral-600 dark:text-neutral-300 mb-4 leading-relaxed">
                {step.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {step.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-neutral-500 dark:text-neutral-400">
                    <div className="w-1.5 h-1.5 bg-ai-glow rounded-full mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Arrow for connection */}
              {index < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 hidden lg:block">
                  <ArrowRight className="w-8 h-8 text-ai-glow/50" />
                </div>
              )}

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-ai-glow/5 to-ai-neural/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-ai-glow/10 to-ai-neural/10 rounded-full px-8 py-4 border border-ai-glow/20">
            <div className="w-3 h-3 bg-ai-glow rounded-full animate-pulse" />
            <span className="text-ai-glow font-medium text-lg">
              Ready to automate your content workflow?
            </span>
            <div className="w-3 h-3 bg-ai-neural rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
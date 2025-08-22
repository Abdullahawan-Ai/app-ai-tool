'use client'

import { 
  Brain, 
  Calendar, 
  TrendingUp, 
  Users, 
  BarChart3, 
  Palette,
  Zap,
  Target,
  Clock,
  Sparkles,
  Shield,
  Globe
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI Content Generation',
    description: 'Generate viral content ideas, scripts, and captions using advanced AI models trained on millions of successful posts.',
    color: 'from-ai-glow to-ai-neural',
    highlights: ['Viral hooks & titles', 'Script outlines', 'Multi-platform captions', 'Trending topic analysis']
  },
  {
    icon: Calendar,
    title: 'Smart Content Calendar',
    description: 'AI-powered scheduling that analyzes your audience behavior and suggests optimal posting times for maximum engagement.',
    color: 'from-ai-neural to-ai-quantum',
    highlights: ['Best-time recommendations', 'Cross-platform sync', 'Automated reminders', 'Conflict detection']
  },
  {
    icon: TrendingUp,
    title: 'Viral Trend Discovery',
    description: 'Real-time trend analysis across all major platforms with predictive insights on what will go viral next.',
    color: 'from-ai-quantum to-ai-glow',
    highlights: ['Live trend feeds', 'Predictive analytics', 'Niche targeting', 'Velocity tracking']
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Built-in collaboration tools for teams to brainstorm, review, and approve content with seamless workflows.',
    color: 'from-ai-glow to-ai-neural',
    highlights: ['Role-based access', 'Comment threads', 'Approval workflows', 'Version history']
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Comprehensive performance tracking with AI-powered insights to optimize your content strategy.',
    color: 'from-ai-neural to-ai-quantum',
    highlights: ['Cross-platform metrics', 'Engagement analysis', 'Growth predictions', 'Competitor benchmarking']
  },
  {
    icon: Palette,
    title: 'AI Brand Kit',
    description: 'Generate consistent brand assets, color palettes, and templates that maintain your unique identity.',
    color: 'from-ai-quantum to-ai-glow',
    highlights: ['Brand palettes', 'Font combinations', 'Logo concepts', 'Template library']
  },
  {
    icon: Zap,
    title: 'Automated Publishing',
    description: 'Schedule and publish content across multiple platforms automatically with smart retry and error handling.',
    color: 'from-ai-glow to-ai-neural',
    highlights: ['Multi-platform posting', 'Smart retry logic', 'Error handling', 'Publishing analytics']
  },
  {
    icon: Target,
    title: 'Audience Intelligence',
    description: 'Deep insights into your audience preferences, behavior patterns, and content consumption habits.',
    color: 'from-ai-neural to-ai-quantum',
    highlights: ['Demographic analysis', 'Behavior tracking', 'Content preferences', 'Engagement patterns']
  },
  {
    icon: Clock,
    title: 'Real-time Monitoring',
    description: 'Live monitoring of your content performance with instant alerts and actionable recommendations.',
    color: 'from-ai-quantum to-ai-glow',
    highlights: ['Live metrics', 'Instant alerts', 'Performance tracking', 'Optimization tips']
  },
  {
    icon: Sparkles,
    title: 'Creative AI Assistant',
    description: 'Your personal AI creative partner that helps brainstorm ideas, refine content, and optimize for virality.',
    color: 'from-ai-glow to-ai-neural',
    highlights: ['Idea brainstorming', 'Content refinement', 'Viral optimization', 'Creative suggestions']
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level security with SOC2 compliance, data encryption, and comprehensive audit trails.',
    color: 'from-ai-neural to-ai-quantum',
    highlights: ['SOC2 compliance', 'Data encryption', 'Audit logging', 'Role-based security']
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Support for multiple languages, regions, and cultural nuances to reach audiences worldwide.',
    color: 'from-ai-quantum to-ai-glow',
    highlights: ['Multi-language support', 'Cultural adaptation', 'Regional trends', 'Global analytics']
  }
]

export function Features() {
  return (
    <section id="features" className="py-20 bg-white dark:bg-neutral-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent">
              Everything You Need to
            </span>
            <br />
            <span className="bg-gradient-to-r from-ai-glow via-ai-neural to-ai-quantum bg-clip-text text-transparent">
              Create Viral Content
            </span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
            From AI-powered content generation to advanced analytics and team collaboration, 
            we've built the most comprehensive platform for content creators.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 hover:border-ai-glow/50 dark:hover:border-ai-glow/50 transition-all duration-300 hover:shadow-xl hover:shadow-ai-glow/10 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 text-neutral-900 dark:text-white group-hover:text-ai-glow transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-neutral-600 dark:text-neutral-300 mb-4 leading-relaxed">
                {feature.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2">
                {feature.highlights.map((highlight, highlightIndex) => (
                  <li key={highlightIndex} className="flex items-center text-sm text-neutral-500 dark:text-neutral-400">
                    <div className="w-1.5 h-1.5 bg-ai-glow rounded-full mr-3 flex-shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-ai-glow/5 to-ai-neural/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-ai-glow/10 to-ai-neural/10 rounded-full px-6 py-3 border border-ai-glow/20">
            <Sparkles className="w-5 h-5 text-ai-glow" />
            <span className="text-ai-glow font-medium">
              Ready to transform your content strategy?
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
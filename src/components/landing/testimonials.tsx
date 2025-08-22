'use client'

import { useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Content Creator',
    company: 'TechTuber',
    avatar: '/avatars/sarah-chen.jpg',
    content: 'This platform has completely transformed my content strategy. The AI suggestions are incredibly accurate, and I\'ve seen a 300% increase in engagement since I started using it.',
    rating: 5,
    platform: 'YouTube',
    followers: '2.4M',
    improvement: '300% engagement boost'
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    role: 'Social Media Manager',
    company: 'Digital Dreams Agency',
    avatar: '/avatars/marcus-rodriguez.jpg',
    content: 'Managing multiple client accounts used to be a nightmare. Now with AI-powered scheduling and trend analysis, I can deliver results that exceed expectations every time.',
    rating: 5,
    platform: 'Multi-platform',
    followers: '15+ clients',
    improvement: '40% time savings'
  },
  {
    id: 3,
    name: 'Emma Thompson',
    role: 'Influencer',
    company: 'Lifestyle & Travel',
    avatar: '/avatars/emma-thompson.jpg',
    content: 'The viral trend discovery feature is game-changing. I\'ve been able to create content that resonates with my audience and has helped me grow from 100K to 500K followers in just 6 months.',
    rating: 5,
    platform: 'Instagram',
    followers: '500K',
    improvement: '400% follower growth'
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Marketing Director',
    company: 'StartupXYZ',
    avatar: '/avatars/david-kim.jpg',
    content: 'We were struggling with content consistency and timing. This platform not only generates amazing ideas but also ensures we post at the perfect times for maximum reach.',
    rating: 5,
    platform: 'LinkedIn',
    followers: '50K',
    improvement: '250% reach increase'
  },
  {
    id: 5,
    name: 'Lisa Wang',
    role: 'TikTok Creator',
    company: 'Fashion & Beauty',
    avatar: '/avatars/lisa-wang.jpg',
    content: 'The AI script generator is incredible. It creates engaging content that perfectly fits TikTok\'s format, and the hashtag suggestions have helped my videos go viral multiple times.',
    rating: 5,
    platform: 'TikTok',
    followers: '800K',
    improvement: '5 viral videos'
  }
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-20 bg-white dark:bg-neutral-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent">
              Loved by
            </span>
            <br />
            <span className="bg-gradient-to-r from-ai-glow via-ai-neural to-ai-quantum bg-clip-text text-transparent">
              Content Creators Worldwide
            </span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
            Join thousands of creators who have transformed their content strategy 
            and achieved viral success with our AI-powered platform.
          </p>
        </div>

        {/* Testimonial Display */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white dark:bg-neutral-800 rounded-full shadow-lg border border-neutral-200 dark:border-neutral-700 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-neutral-600 dark:text-neutral-300" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white dark:bg-neutral-800 rounded-full shadow-lg border border-neutral-200 dark:border-neutral-700 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors duration-200"
            >
              <ChevronRight className="w-6 h-6 text-neutral-600 dark:text-neutral-300" />
            </button>

            {/* Testimonial Card */}
            <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-800 dark:to-neutral-900 rounded-3xl p-8 md:p-12 border border-neutral-200 dark:border-neutral-700">
              {/* Quote Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-ai-glow to-ai-neural rounded-full flex items-center justify-center">
                  <Quote className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="text-center mb-8">
                <p className="text-lg md:text-xl text-neutral-700 dark:text-neutral-200 leading-relaxed italic mb-6">
                  "{currentTestimonial.content}"
                </p>
                
                {/* Rating */}
                <div className="flex justify-center space-x-1 mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              {/* Author Info */}
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-ai-glow to-ai-neural rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {currentTestimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {currentTestimonial.role} at {currentTestimonial.company}
                    </p>
                  </div>
                </div>

                {/* Platform Stats */}
                <div className="text-center md:text-right">
                  <div className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                    Platform: {currentTestimonial.platform}
                  </div>
                  <div className="text-lg font-semibold text-neutral-900 dark:text-white mb-1">
                    {currentTestimonial.followers} followers
                  </div>
                  <div className="text-sm text-ai-glow font-medium">
                    {currentTestimonial.improvement}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? 'bg-ai-glow w-8'
                    : 'bg-neutral-300 dark:bg-neutral-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-ai-glow mb-2">10,000+</div>
            <div className="text-neutral-600 dark:text-neutral-400">Active Creators</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-ai-neural mb-2">500%</div>
            <div className="text-neutral-600 dark:text-neutral-400">Avg. Engagement Boost</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-ai-quantum mb-2">99.9%</div>
            <div className="text-neutral-600 dark:text-neutral-400">Platform Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-ai-glow mb-2">24/7</div>
            <div className="text-neutral-600 dark:text-neutral-400">AI Support</div>
          </div>
        </div>
      </div>
    </section>
  )
}
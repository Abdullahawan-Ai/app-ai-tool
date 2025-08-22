'use client'

import { useState } from 'react'
import { Check, X, Star, Zap, Crown, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started with AI content creation',
    icon: Sparkles,
    color: 'from-ai-glow to-ai-neural',
    features: [
      '5 AI content ideas per month',
      'Basic trend discovery',
      'Simple content calendar',
      'Community support',
      'Basic analytics'
    ],
    limitations: [
      'Limited AI generations',
      'No team collaboration',
      'Basic integrations only',
      'No priority support'
    ],
    cta: 'Get Started Free',
    popular: false
  },
  {
    name: 'Starter',
    price: '$29',
    period: 'per month',
    description: 'Ideal for individual creators and small teams',
    icon: Zap,
    color: 'from-ai-neural to-ai-quantum',
    features: [
      '50 AI content ideas per month',
      'Advanced trend analysis',
      'Smart content scheduling',
      'Multi-platform support',
      'Detailed analytics',
      'Email support',
      'Basic integrations',
      'Content templates'
    ],
    limitations: [
      'No team collaboration',
      'Limited custom branding',
      'Basic competitor analysis'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Professional',
    price: '$99',
    period: 'per month',
    description: 'Perfect for growing creators and marketing teams',
    icon: Crown,
    color: 'from-ai-quantum to-ai-glow',
    features: [
      'Unlimited AI content ideas',
      'Real-time trend monitoring',
      'Advanced scheduling & automation',
      'Team collaboration tools',
      'Advanced analytics & insights',
      'Priority support',
      'Full integrations',
      'Custom branding',
      'Competitor analysis',
      'API access',
      'White-label options'
    ],
    limitations: [
      'No enterprise features',
      'Limited custom AI training'
    ],
    cta: 'Start Free Trial',
    popular: false
  }
]

const addons = [
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations with custom requirements',
    features: [
      'Everything in Professional',
      'Custom AI model training',
      'Dedicated account manager',
      'SLA guarantees',
      'Custom integrations',
      'On-premise deployment',
      'Advanced security features'
    ]
  }
]

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.name === 'Free') return plan.price
    
    if (billingCycle === 'yearly') {
      const monthlyPrice = parseInt(plan.price.replace('$', ''))
      const yearlyPrice = Math.round(monthlyPrice * 12 * 0.8) // 20% discount
      return `$${yearlyPrice}`
    }
    
    return plan.price
  }

  const getPeriod = (plan: typeof plans[0]) => {
    if (plan.name === 'Free') return plan.period
    
    if (billingCycle === 'yearly') {
      return 'per year'
    }
    
    return plan.period
  }

  return (
    <section id="pricing" className="py-20 bg-neutral-50 dark:bg-neutral-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent">
              Simple, Transparent
            </span>
            <br />
            <span className="bg-gradient-to-r from-ai-glow via-ai-neural to-ai-quantum bg-clip-text text-transparent">
              Pricing Plans
            </span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your content creation needs. 
            Start free and scale as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 dark:text-neutral-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative w-16 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-full transition-colors duration-200 ${
                billingCycle === 'yearly' ? 'bg-ai-glow' : ''
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-200 ${
                  billingCycle === 'yearly' ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm ${billingCycle === 'yearly' ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 dark:text-neutral-400'}`}>
              Yearly
              <span className="ml-1 text-ai-glow font-medium">(Save 20%)</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 bg-white dark:bg-neutral-900 rounded-2xl border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                plan.popular
                  ? 'border-ai-glow shadow-ai-glow/20'
                  : 'border-neutral-200 dark:border-neutral-700'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-ai-glow to-ai-neural text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  {plan.description}
                </p>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-neutral-900 dark:text-white">
                    {getPrice(plan)}
                  </span>
                  <span className="text-neutral-600 dark:text-neutral-400 ml-2">
                    {getPeriod(plan)}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-neutral-700 dark:text-neutral-300">{feature}</span>
                  </div>
                ))}
                {plan.limitations.map((limitation, limitationIndex) => (
                  <div key={limitationIndex} className="flex items-center space-x-3">
                    <X className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                    <span className="text-neutral-500 dark:text-neutral-500">{limitation}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full ${
                  plan.popular
                    ? 'bg-gradient-to-r from-ai-glow to-ai-neural hover:from-ai-glow/90 hover:to-ai-neural/90 text-white'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700'
                }`}
                size="lg"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Enterprise Addon */}
        <div className="max-w-2xl mx-auto">
          <div className="text-center p-8 bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-4">{addons[0].name}</h3>
            <p className="text-neutral-300 mb-6">{addons[0].description}</p>
            <div className="text-3xl font-bold mb-6">{addons[0].price}</div>
            <div className="space-y-3 mb-8 text-left max-w-md mx-auto">
              {addons[0].features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-ai-glow flex-shrink-0" />
                  <span className="text-neutral-200">{feature}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-neutral-900">
              Contact Sales
            </Button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Questions about pricing?
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Our team is here to help you choose the right plan.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button variant="outline" size="lg">
              View FAQ
            </Button>
            <Button size="lg" className="bg-gradient-to-r from-ai-glow to-ai-neural hover:from-ai-glow/90 hover:to-ai-neural/90 text-white">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
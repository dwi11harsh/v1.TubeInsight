import React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Check, 
  X, 
  Star, 
  Zap, 
  Crown,
  ArrowRight,
  MessageSquare,
  Download,
  Infinity
} from "lucide-react"

interface PricingProps {
  onNavigate?: (page: string) => void
}

export function Pricing({ onNavigate }: PricingProps) {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for trying out TuebInsights",
      icon: Star,
      gradient: "from-muted to-muted-foreground",
      features: [
        { text: "20 transcript downloads", included: true },
        { text: "5 AI chat sessions", included: true },
        { text: "Basic video analysis", included: true },
        { text: "Community support", included: true },
        { text: "Bulk playlist processing", included: false },
        { text: "Channel-wide downloads", included: false },
        { text: "Advanced AI models", included: false },
        { text: "Priority processing", included: false },
      ],
      cta: "Get Started Free",
      popular: false
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      description: "Unlimited access for power users",
      icon: Zap,
      gradient: "from-primary to-accent",
      features: [
        { text: "Unlimited transcript downloads", included: true },
        { text: "Unlimited AI chat sessions", included: true },
        { text: "Advanced video analysis", included: true },
        { text: "Priority support", included: true },
        { text: "Bulk playlist processing", included: true },
        { text: "Channel-wide downloads", included: true },
        { text: "Advanced AI models", included: true },
        { text: "Priority processing queue", included: true },
      ],
      cta: "Start Pro Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "Tailored solutions for teams",
      icon: Crown,
      gradient: "from-accent to-primary-light",
      features: [
        { text: "Everything in Pro", included: true },
        { text: "Team collaboration tools", included: true },
        { text: "Custom AI training", included: true },
        { text: "API access", included: true },
        { text: "White-label solutions", included: true },
        { text: "Dedicated support", included: true },
        { text: "Custom integrations", included: true },
        { text: "SLA guarantees", included: true },
      ],
      cta: "Contact Sales",
      popular: false
    }
  ]

  const features = [
    {
      category: "Transcript Processing",
      items: [
        { name: "Individual video transcripts", free: true, pro: true },
        { name: "Playlist bulk downloads", free: false, pro: true },
        { name: "Full channel processing", free: false, pro: true },
        { name: "Real-time processing", free: false, pro: true },
      ]
    },
    {
      category: "AI Chat Features",
      items: [
        { name: "Basic chat interactions", free: "5 sessions", pro: "Unlimited" },
        { name: "Advanced AI models", free: false, pro: true },
        { name: "Context awareness", free: false, pro: true },
        { name: "Multi-video conversations", free: false, pro: true },
      ]
    },
    {
      category: "Export & Storage",
      items: [
        { name: "Download limits", free: "20 videos", pro: "Unlimited" },
        { name: "Multiple export formats", free: false, pro: true },
        { name: "Cloud storage", free: "1 GB", pro: "100 GB" },
        { name: "Offline access", free: false, pro: true },
      ]
    }
  ]

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Choose your
              <span className="text-gradient-primary"> perfect plan</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start free and upgrade when you need more power. No hidden fees, 
              cancel anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`
                  relative overflow-hidden
                  ${plan.popular 
                    ? "card-neomorphic ring-2 ring-primary/50 scale-105" 
                    : "card-neomorphic"
                  }
                `}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <div className={`
                      w-16 h-16 mx-auto mb-4 rounded-3xl flex items-center justify-center
                      bg-gradient-to-br ${plan.gradient}
                    `}>
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {plan.description}
                    </p>
                    
                    <div className="mb-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.period !== "contact us" && (
                        <span className="text-muted-foreground ml-1">
                          /{plan.period}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                        className="flex items-center space-x-3"
                      >
                        <div className={`
                          w-5 h-5 rounded-full flex items-center justify-center
                          ${feature.included 
                            ? "bg-success/20 text-success" 
                            : "bg-muted text-muted-foreground"
                          }
                        `}>
                          {feature.included ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <X className="w-3 h-3" />
                          )}
                        </div>
                        <span className={`
                          text-sm
                          ${feature.included 
                            ? "text-foreground" 
                            : "text-muted-foreground line-through"
                          }
                        `}>
                          {feature.text}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    variant={plan.popular ? "neomorphicPrimary" : "neomorphic"}
                    size="lg"
                    className="w-full"
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="px-4 py-20 bg-background-secondary">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Compare all features
            </h2>
            <p className="text-xl text-muted-foreground">
              See exactly what's included in each plan
            </p>
          </motion.div>

          <div className="card-neomorphic overflow-hidden">
            {features.map((category, categoryIndex) => (
              <div key={category.category} className="border-b border-border last:border-b-0">
                <div className="bg-secondary/30 px-6 py-4">
                  <h3 className="font-semibold text-lg">{category.category}</h3>
                </div>
                
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: itemIndex * 0.05 }}
                    className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-border/50 last:border-b-0"
                  >
                    <div className="font-medium">{item.name}</div>
                    <div className="text-center">
                      {typeof item.free === "boolean" ? (
                        item.free ? (
                          <Check className="w-5 h-5 text-success mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          {item.free}
                        </span>
                      )}
                    </div>
                    <div className="text-center">
                      {typeof item.pro === "boolean" ? (
                        item.pro ? (
                          <Check className="w-5 h-5 text-success mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-medium text-primary">
                          {item.pro}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-neomorphic p-12"
          >
            <h2 className="text-3xl font-bold mb-6">
              Start your journey today
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who are already transforming their YouTube experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="neomorphicPrimary"
                size="lg"
                onClick={() => onNavigate?.("home")}
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="neomorphic"
                size="lg"
              >
                Schedule Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
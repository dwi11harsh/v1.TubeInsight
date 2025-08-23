"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Check, Crown, Sparkles, Zap, Star } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoCard, NeoCardContent, NeoCardDescription, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"
import { useAuth } from "@/contexts/auth-context"

interface PricingPlan {
  id: string
  name: string
  price: string
  period: string
  description: string
  features: string[]
  popular?: boolean
  current?: boolean
}

const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started with YouTube transcript analysis",
    features: [
      "Up to 20 video transcripts",
      "5 AI chat conversations",
      "Basic transcript downloads",
      "Standard processing speed",
      "Community support",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$19",
    period: "per month",
    description: "Unlimited access to all features for power users",
    features: [
      "Unlimited video transcripts",
      "Unlimited AI chat conversations",
      "Priority processing speed",
      "Advanced transcript formats",
      "Bulk download capabilities",
      "Priority email support",
      "Early access to new features",
      "Custom AI prompts",
    ],
    popular: true,
  },
]

const faqs = [
  {
    question: "How does the free plan work?",
    answer:
      "The free plan allows you to process up to 20 YouTube videos and have 5 AI chat conversations. It's perfect for trying out the service and light usage.",
  },
  {
    question: "Can I upgrade or downgrade anytime?",
    answer:
      "Yes! You can upgrade to Premium anytime to unlock unlimited features. If you downgrade, you'll keep access until your current billing period ends.",
  },
  {
    question: "What types of YouTube content can I process?",
    answer:
      "You can process individual videos, entire playlists, and channel content. Our system works with any YouTube video that has available captions or transcripts.",
  },
  {
    question: "How accurate are the AI chat responses?",
    answer:
      "Our AI is trained to understand video content and provide accurate, contextual responses based on the actual transcript content. The quality depends on the original video's audio clarity.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "Yes, we offer a 30-day money-back guarantee for Premium subscriptions. If you're not satisfied, contact support for a full refund.",
  },
]

export default function PricingPage() {
  const { user } = useAuth()
  const [selectedPlan, setSelectedPlan] = React.useState<string>("premium")

  const handleUpgrade = (planId: string) => {
    if (planId === "free") return
    // TODO: Implement actual payment processing
    alert("Payment processing would be implemented here!")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8 mb-16"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center neo-card"
          >
            <Crown className="w-10 h-10 text-primary" />
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-heading text-4xl md:text-6xl font-bold tracking-tight"
            >
              Choose Your
              <br />
              <span className="text-primary">Perfect Plan</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Start free and upgrade when you need more power. All plans include our core features with different usage
              limits.
            </motion.p>
          </div>
        </motion.section>

        {/* Current Plan Status */}
        {user && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <NeoCard className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center neo-card">
                    {user.plan === "premium" ? (
                      <Crown className="w-6 h-6 text-primary" />
                    ) : (
                      <Star className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      Current Plan: {user.plan === "premium" ? "Premium" : "Free"}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {user.plan === "premium"
                        ? "You have unlimited access to all features"
                        : `${user.usage.chatsUsed}/5 chats used • ${user.usage.videosProcessed}/20 videos processed`}
                    </p>
                  </div>
                </div>
                {user.plan === "free" && (
                  <NeoButton variant="primary" onClick={() => handleUpgrade("premium")}>
                    Upgrade Now
                  </NeoButton>
                )}
              </div>
            </NeoCard>
          </motion.section>
        )}

        {/* Pricing Cards */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium neo-card">
                      Most Popular
                    </div>
                  </div>
                )}

                <NeoCard
                  className={`h-full p-8 ${
                    plan.popular ? "ring-2 ring-accent shadow-lg scale-105" : ""
                  } ${user?.plan === plan.id ? "bg-primary/5" : ""}`}
                >
                  <NeoCardHeader className="text-center mb-8">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      {plan.id === "premium" ? (
                        <Crown className="w-8 h-8 text-primary" />
                      ) : (
                        <Sparkles className="w-8 h-8 text-primary" />
                      )}
                      <NeoCardTitle className="text-2xl">{plan.name}</NeoCardTitle>
                      {user?.plan === plan.id && (
                        <div className="ml-2 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">Current</div>
                      )}
                    </div>

                    <div className="mb-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>

                    <NeoCardDescription className="text-base">{plan.description}</NeoCardDescription>
                  </NeoCardHeader>

                  <NeoCardContent>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.8 + featureIndex * 0.05 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                          </div>
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <NeoButton
                        variant={plan.popular ? "primary" : "secondary"}
                        size="lg"
                        className="w-full"
                        onClick={() => handleUpgrade(plan.id)}
                        disabled={user?.plan === plan.id}
                      >
                        {user?.plan === plan.id
                          ? "Current Plan"
                          : plan.id === "free"
                            ? "Get Started Free"
                            : "Upgrade to Premium"}
                      </NeoButton>
                    </motion.div>
                  </NeoCardContent>
                </NeoCard>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Feature Comparison */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">Feature Comparison</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">See exactly what's included in each plan</p>
          </div>

          <NeoCard className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-6 font-heading font-semibold">Features</th>
                    <th className="text-center p-6 font-heading font-semibold">Free</th>
                    <th className="text-center p-6 font-heading font-semibold">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Video Transcripts", free: "20", premium: "Unlimited" },
                    { feature: "AI Chat Conversations", free: "5", premium: "Unlimited" },
                    { feature: "Processing Speed", free: "Standard", premium: "Priority" },
                    { feature: "Download Formats", free: "Basic", premium: "Advanced" },
                    { feature: "Bulk Downloads", free: "❌", premium: "✅" },
                    { feature: "Custom AI Prompts", free: "❌", premium: "✅" },
                    { feature: "Priority Support", free: "❌", premium: "✅" },
                    { feature: "Early Access", free: "❌", premium: "✅" },
                  ].map((row, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 1 + index * 0.05 }}
                      className="border-b border-border/50 hover:bg-muted/20"
                    >
                      <td className="p-6 font-medium">{row.feature}</td>
                      <td className="p-6 text-center text-muted-foreground">{row.free}</td>
                      <td className="p-6 text-center text-primary font-medium">{row.premium}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </NeoCard>
        </motion.section>

        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about our pricing and features
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 1.2 + index * 0.1 }}
              >
                <NeoCard className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </NeoCard>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="text-center"
        >
          <NeoCard className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <NeoCardHeader>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Zap className="w-8 h-8 text-primary" />
                <NeoCardTitle className="text-2xl">Ready to Get Started?</NeoCardTitle>
              </div>
              <NeoCardDescription className="text-base">
                Join thousands of users who are already transforming their YouTube experience with TuebInsights
              </NeoCardDescription>
            </NeoCardHeader>
            <NeoCardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <NeoButton variant="primary" size="lg" onClick={() => handleUpgrade("premium")}>
                    <Crown className="w-4 h-4" />
                    Start Premium Trial
                  </NeoButton>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <NeoButton variant="secondary" size="lg" onClick={() => (window.location.href = "/")}>
                    <Sparkles className="w-4 h-4" />
                    Try Free Version
                  </NeoButton>
                </motion.div>
              </div>
            </NeoCardContent>
          </NeoCard>
        </motion.section>
      </main>
    </div>
  )
}

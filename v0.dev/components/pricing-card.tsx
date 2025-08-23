"use client"
import { motion } from "framer-motion"
import { Check, Crown, Sparkles } from "lucide-react"
import { NeoButton } from "@/components/ui/neo-button"
import { NeoCard, NeoCardContent, NeoCardDescription, NeoCardHeader, NeoCardTitle } from "@/components/ui/neo-card"

interface PricingCardProps {
  plan: {
    id: string
    name: string
    price: string
    period: string
    description: string
    features: string[]
    popular?: boolean
    current?: boolean
  }
  onSelect: (planId: string) => void
  disabled?: boolean
}

export function PricingCard({ plan, onSelect, disabled }: PricingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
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
        className={`h-full p-8 transition-all ${
          plan.popular ? "ring-2 ring-accent shadow-lg" : ""
        } ${plan.current ? "bg-primary/5 ring-2 ring-primary" : ""}`}
      >
        <NeoCardHeader className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            {plan.id === "premium" ? (
              <Crown className="w-8 h-8 text-primary" />
            ) : (
              <Sparkles className="w-8 h-8 text-primary" />
            )}
            <NeoCardTitle className="text-2xl">{plan.name}</NeoCardTitle>
            {plan.current && (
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
            {plan.features.map((feature, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-sm">{feature}</span>
              </motion.li>
            ))}
          </ul>

          <NeoButton
            variant={plan.popular ? "primary" : "secondary"}
            size="lg"
            className="w-full"
            onClick={() => onSelect(plan.id)}
            disabled={disabled || plan.current}
          >
            {plan.current ? "Current Plan" : plan.id === "free" ? "Get Started Free" : "Upgrade to Premium"}
          </NeoButton>
        </NeoCardContent>
      </NeoCard>
    </motion.div>
  )
}

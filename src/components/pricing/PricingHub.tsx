"use client";

import React, { useState } from "react";
import { Check, X, Star, Rocket, Building2, ToggleLeft, ToggleRight } from "lucide-react";
import Button from "@/components/ui/button/Button";

// ✅ Offer list
const OfferList = ({ text, active }: { text: string; active: boolean }) => (
  <div className="flex items-start space-x-3 mb-3">
    <span
      className={`flex h-6 w-6 items-center justify-center rounded-full ${
        active
          ? "bg-primary/10 text-primary"
          : "bg-gray-200 dark:bg-gray-700 text-gray-400"
      }`}
    >
      {active ? (
        <Check className="w-3.5 h-3.5" strokeWidth={3} />
      ) : (
        <X className="w-3.5 h-3.5" strokeWidth={3} />
      )}
    </span>
    <p
      className={`text-[15px] leading-relaxed font-medium ${
        active
          ? "text-gray-800 dark:text-gray-100"
          : "text-gray-500 dark:text-gray-400"
      }`}
    >
      {text}
    </p>
  </div>
);

// ✅ Pricing box
const PricingBox = ({
  color,
  icon: Icon,
  price,
  duration,
  name,
  subtitle,
  features,
}: {
  color: string;
  icon: any;
  price: string;
  duration: string;
  name: string;
  subtitle: string;
  features: { text: string; active: boolean }[];
}) => (
  <div className="flex flex-col justify-between h-full bg-white/90 dark:bg-[#1e1e2a]/90 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 backdrop-blur-md">
    <div className="p-8 flex-grow flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div
          className={`w-12 h-12 flex items-center justify-center rounded-xl bg-${color}-100 dark:bg-${color}-500/20 text-${color}-600 dark:text-${color}-400`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <div className="text-right">
          <h3 className="text-3xl font-bold text-black dark:text-white">
            ${price}
            <span className="text-base text-gray-500 dark:text-gray-400 font-medium">
              /{duration}
            </span>
          </h3>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {name}
          </p>
        </div>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">{subtitle}</p>
      <div className="flex-grow">
        {features.map((item, i) => (
          <OfferList key={i} text={item.text} active={item.active} />
        ))}
      </div>
    </div>
    <div className="p-8 pt-0">
      <Button
        className={`w-full bg-${color}-600 hover:bg-${color}-700 text-white rounded-lg py-2.5 font-semibold transition-all`}
      >
        Choose Plan
      </Button>
    </div>
  </div>
);

// ✅ Main PricingHub
const PricingHub = () => {
  const [isMonthly, setIsMonthly] = useState(false);

  const plans = [
    {
      name: "Starter",
      price: isMonthly ? "19" : "9",
      duration: isMonthly ? "mo" : "one-time",
      subtitle: isMonthly
        ? "Perfect for individuals testing the API."
        : "10,000 verification credits one-time.",
      features: [
        { text: "Realtime verification API", active: true },
        { text: "Bulk upload support", active: true },
        { text: "Email reports", active: true },
        { text: "Priority support", active: false },
      ],
      color: "blue",
      icon: Star,
    },
    {
      name: "Pro",
      price: isMonthly ? "79" : "39",
      duration: isMonthly ? "mo" : "one-time",
      subtitle: isMonthly
        ? "For small teams verifying regularly."
        : "100,000 verification credits one-time.",
      features: [
        { text: "All Starter features", active: true },
        { text: "Analytics dashboard", active: true },
        { text: "Priority API rate limit", active: true },
        { text: "Team management", active: true },
      ],
      color: "purple",
      icon: Rocket,
    },
    {
      name: "Enterprise",
      price: isMonthly ? "199" : "99",
      duration: isMonthly ? "mo" : "one-time",
      subtitle: isMonthly
        ? "For organizations needing scale and speed."
        : "1M verification credits one-time.",
      features: [
        { text: "Dedicated infrastructure", active: true },
        { text: "Custom SLAs", active: true },
        { text: "24/7 priority support", active: true },
        { text: "Custom integrations", active: true },
      ],
      color: "emerald",
      icon: Building2,
    },
  ];

  return (
    <section className="relative z-10 py-16 md:py-20 bg-transparent">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50">
          <span className="text-primary">Simple</span> Pricing — No Hidden Fees
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Choose between flexible pay-as-you-go credits or convenient monthly
          subscriptions. All plans include full API access.
        </p>
      </div>

      {/* Lucide-based toggle */}
      <div className="flex justify-center items-center gap-4 mb-12 cursor-pointer select-none">
        <span
          onClick={() => setIsMonthly(false)}
          className={`text-sm font-medium transition-colors ${
            !isMonthly
              ? "text-primary font-semibold"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          Credit Packs
        </span>

        <div
          onClick={() => setIsMonthly(!isMonthly)}
          className="flex items-center justify-center"
        >
          {isMonthly ? (
            <ToggleRight className="w-8 h-8 text-primary transition-transform" />
          ) : (
            <ToggleLeft className="w-8 h-8 text-gray-400 dark:text-gray-500 transition-transform" />
          )}
        </div>

        <span
          onClick={() => setIsMonthly(true)}
          className={`text-sm font-medium transition-colors ${
            isMonthly
              ? "text-primary font-semibold"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          Monthly
        </span>
      </div>

      {/* Pricing grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {plans.map((plan, i) => (
          <PricingBox
            key={i}
            color={plan.color}
            icon={plan.icon}
            price={plan.price}
            duration={plan.duration}
            name={plan.name}
            subtitle={plan.subtitle}
            features={plan.features}
          />
        ))}
      </div>

      {/* Footer */}
      <p className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
        Save up to{" "}
        <span className="text-primary font-semibold">20%</span> with annual
        billing. Need a custom plan?{" "}
        <a href="#" className="text-primary underline hover:text-primary/80">
          Contact sales
        </a>
        .
      </p>
    </section>
  );
};

export default PricingHub;

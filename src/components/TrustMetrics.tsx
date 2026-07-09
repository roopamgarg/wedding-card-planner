"use client";

import { Award, CheckCircle, Users2, Star } from "lucide-react";

export default function TrustMetrics() {
  const metrics = [
    { icon: Users2, value: "50,000+", label: "Happy Couples", isPlaceholder: true },
    { icon: Send, value: "5 Lakh+", label: "Invitations Sent", isPlaceholder: true },
    { icon: CheckCircle, value: "98%", label: "Response Rate", isPlaceholder: true },
    { icon: Star, value: "4.8/5", label: "Average Rating", isPlaceholder: true }
  ];

  return (
    <div className="bg-white border-t border-b border-border-warm py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center">
        {metrics.map((metric, i) => {
          const Icon = metric.icon;
          return (
            <div key={i} className="flex flex-col items-center justify-center space-y-1 relative group">
              
              {/* Icon */}
              <div className="text-primary/75 h-7 w-7 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 mb-1 group-hover:scale-105 transition-transform duration-300">
                <Icon className="h-4.5 w-4.5" />
              </div>
              
              {/* Value */}
              <span className="font-sans text-2xl font-extrabold text-charcoal tracking-tight">
                {metric.value}
              </span>
              
              {/* Label */}
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                {metric.label}
              </span>

              {/* Small indicator tag in code for developers */}
              {metric.isPlaceholder && (
                <span className="sr-only">(Developer Note: Placeholder Metric Data)</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Dummy Icon for compile support since 'Send' is imported/referenced in object but missing in imports
import { Send } from "lucide-react";

"use client";

import { motion } from "framer-motion";
import { Users, Zap, Award, Globe } from "lucide-react";

const stats = [
  { label: "Global Clients", value: "150+", icon: Globe },
  { label: "AI Deployments", value: "2k+", icon: Zap },
  { label: "Expert Engineers", value: "85+", icon: Users },
  { label: "Industry Awards", value: "12", icon: Award },
];

const testimonials = [
  {
    quote: "YG SoftX transformed our infrastructure. Their AI models reduced our operational costs by 40% in just six months.",
    author: "Elena Rodriguez",
    role: "CTO, NexaCorp",
  },
  {
    quote: "The most talented engineering team we've ever worked with. Their UI/UX design is simply world-class.",
    author: "James Chen",
    role: "Founder, Zenith AI",
  },
];

export const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-primary" size={24} />
              </div>
              <h4 className="text-4xl font-bold font-space-grotesk mb-1">{stat.value}</h4>
              <p className="text-foreground/60 text-sm uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-space-grotesk">Trusted by Industry Leaders</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-morphic p-8 rounded-3xl border border-white/5 relative"
              >
                <p className="text-lg italic text-foreground/80 mb-6 leading-relaxed">
                  &quot;{t.quote}&quot;
                </p>
                <div>
                  <h5 className="font-bold">{t.author}</h5>
                  <p className="text-primary text-sm font-medium">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

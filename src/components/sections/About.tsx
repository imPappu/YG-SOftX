"use client";

import { motion } from "framer-motion";

const timeline = [
  { year: "2018", title: "Founding", description: "YG SoftX was established with a mission to bridge the gap between AI research and commercial software." },
  { year: "2020", title: "Global Expansion", description: "Opened offices in Silicon Valley and London, supporting 50+ enterprise clients." },
  { year: "2022", title: "AI Breakthrough", description: "Launched our proprietary LLM framework for industrial automation." },
  { year: "2024", title: "Next Gen Web", description: "Leading the transition to decentralized, AI-native web experiences." },
];

export const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
              Engineering the <span className="text-gradient">Next Frontier</span>
            </h2>
            <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
              At YG SoftX, we don&apos;t just build software; we architect the digital future. Our team of elite engineers and designers are dedicated to creating high-performance systems that empower humanity through intelligent automation.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full" />
                <div>
                  <h4 className="font-bold text-xl">Our Vision</h4>
                  <p className="text-foreground/60">To become the global backbone of AI-driven enterprise transformation.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1 bg-accent rounded-full" />
                <div>
                  <h4 className="font-bold text-xl">Our Mission</h4>
                  <p className="text-foreground/60">Delivering world-class innovation with uncompromising speed and precision.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10" />
            <div className="space-y-12 pl-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="absolute -left-[44px] top-1 w-6 h-6 rounded-full bg-primary border-4 border-background flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                  <span className="text-primary font-bold font-mono text-sm tracking-widest">{item.year}</span>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Globe,
  Cloud,
  ShieldCheck,
  Layers,
  Layout
} from "lucide-react";

const services = [
  {
    title: "AI & Intelligent Systems",
    description: "Custom LLMs, computer vision, and predictive analytics to automate complex business processes.",
    icon: Cpu,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Web & Mobile Ecosystems",
    description: "High-performance, scalable applications built with React, Next.js, and Flutter.",
    icon: Globe,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Cloud & DevOps",
    description: "Zero-downtime deployments and cloud-native architecture on AWS, Azure, and GCP.",
    icon: Cloud,
    color: "from-cyan-500 to-teal-500",
  },
  {
    title: "Cybersecurity & Resilience",
    description: "Advanced threat detection and data encryption to keep your enterprise assets secure.",
    icon: ShieldCheck,
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Enterprise SaaS Systems",
    description: "Bespoke software solutions designed for high-load environments and complex workflows.",
    icon: Layers,
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "UI/UX Engineering",
    description: "Human-centric design paired with fluid interactions for world-class digital experiences.",
    icon: Layout,
    color: "from-amber-500 to-orange-500",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4"
          >
            Futuristic Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.1 }}
            className="text-foreground/60 max-w-2xl mx-auto"
          >
            We leverage cutting-edge technologies to build products that define the next generation of digital excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.1 }}
              className="glass-morphic p-8 rounded-3xl border border-white/5 hover:border-primary/30 transition-all duration-500 group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <div className="w-full h-full bg-background rounded-[14px] flex items-center justify-center">
                  <service.icon className="text-white" size={28} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 font-space-grotesk">{service.title}</h3>
              <p className="text-foreground/60 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

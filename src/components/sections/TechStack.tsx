"use client";

import { motion } from "framer-motion";

const techs = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "AWS", "Docker", "Terraform",
  "PyTorch", "TailwindCSS", "Framer Motion", "PostgreSQL", "Redis", "GraphQL"
];

export const TechStack = () => {
  return (
    <section id="tech" className="py-20 border-y border-white/5 bg-white/[0.02] overflow-hidden">
      <div className="container mx-auto px-6 mb-10">
        <h3 className="text-center text-foreground/40 font-bold uppercase tracking-[0.2em] text-sm">
          Powered by industry-leading technologies
        </h3>
      </div>

      <div className="flex overflow-hidden group">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap px-6"
        >
          {[...techs, ...techs].map((tech, i) => (
            <span
              key={i}
              className="text-4xl md:text-6xl font-bold text-white/10 hover:text-primary/50 transition-colors cursor-default select-none font-space-grotesk"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

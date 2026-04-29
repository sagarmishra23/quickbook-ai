import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "AI-accelerated design systems",
    desc: "Leveraging generative models to iterate rapidly and deliver fully dynamic components.",
    icon: "⚡"
  },
  {
    title: "Conversion-focused UX",
    desc: "Design is useless if it doesn't convert. Absolute priority on retention and measurable ROI.",
    icon: "📈"
  },
  {
    title: "Rapid execution, production-ready output",
    desc: "Shipping high-fidelity prototypes and front-end engineering at impossible speeds.",
    icon: "🚀"
  },
  {
    title: "Product thinking & Strategy",
    desc: "Analyzing pain points and engineering solutions built specifically to solve business problems.",
    icon: "🧠"
  }
];

export default function SaaSFeatures() {
  return (
    <section className="w-full py-32 md:py-40 px-6 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">Built for Impact.</h2>
          <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl">
            I don't just push pixels. I build scalable, high-converting digital products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feat, idx) => (
            <motion.div 
              key={idx}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-2xl mb-4 opacity-80">{feat.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2 tracking-tight">{feat.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

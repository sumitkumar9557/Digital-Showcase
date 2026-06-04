import { motion } from 'framer-motion';
import { Code, Cpu, Database, Layout, Lightbulb, Zap } from 'lucide-react';

const expertise = [
  { icon: <Code className="w-6 h-6" />, title: "Python & C++", desc: "Core languages for logic and embedded programming." },
  { icon: <Lightbulb className="w-6 h-6" />, title: "AI/ML", desc: "Building intelligent models to analyze sensor data." },
  { icon: <Cpu className="w-6 h-6" />, title: "Embedded Systems", desc: "Arduino and sensor integration for physical hardware." },
  { icon: <Zap className="w-6 h-6" />, title: "IoT", desc: "Connecting devices for real-time monitoring and control." },
  { icon: <Layout className="w-6 h-6" />, title: "UI/UX Design", desc: "Crafting intuitive digital interfaces for complex systems." },
  { icon: <Database className="w-6 h-6" />, title: "DSA", desc: "Optimizing algorithms for efficient processing." }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row gap-16 items-center"
        >
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              I build bridges between <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">hardware & software</span>.
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed font-light">
              <p>
                I'm a B.Tech CSE (AIML) student at GLA University, but at my core, I'm a maker. I don't just write code that lives on a screen; I write logic that interacts with the physical world.
              </p>
              <p>
                Whether it's preventing train accidents with ultrasonic sensors or building smart agricultural systems, my goal is to blend embedded electronics with intelligent algorithms to solve real-world problems.
              </p>
              <p className="border-l-2 border-primary pl-4 italic text-white/80 py-2">
                "Innovation isn't just about software—it's about how software makes hardware come alive."
              </p>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {expertise.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  rotateX: -5,
                  boxShadow: "0 10px 30px -10px rgba(139, 92, 246, 0.3)" 
                }}
                className="glass-card p-6 rounded-2xl flex flex-col gap-3 group border border-white/5 hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold text-xl">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

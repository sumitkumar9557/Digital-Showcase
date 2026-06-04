import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

const education = [
  {
    institution: "GLA University",
    location: "Greater Noida, UP",
    degree: "B.Tech CSE - Artificial Intelligence & Machine Learning",
    period: "2024 - 2028",
    status: "Currently Pursuing",
    highlight: true
  },
  {
    institution: "RPS Public School",
    location: "Gautam Buddha Nagar, UP",
    degree: "Intermediate / 12th Grade",
    period: "2023 - 2024",
    status: "Completed",
    highlight: false
  }
];

export default function EducationSection() {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Academic <span className="text-accent">Journey</span>
          </motion.h2>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12 py-4">
          {education.map((item, index) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className={`absolute -left-[41px] md:-left-[57px] top-1 w-6 h-6 rounded-full border-4 border-background ${item.highlight ? 'bg-accent shadow-[0_0_15px_rgba(236,72,153,0.6)]' : 'bg-muted-foreground'}`}></div>
              
              <div className={`glass-card p-6 md:p-8 rounded-2xl border ${item.highlight ? 'border-accent/30' : 'border-white/5'} hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden`}>
                {item.highlight && (
                  <div className="absolute top-0 right-0 px-4 py-1 bg-accent/20 text-accent text-xs font-bold rounded-bl-lg">
                    {item.status}
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-2">{item.degree}</h3>
                <h4 className={`text-lg font-medium mb-4 flex items-center gap-2 ${item.highlight ? 'text-accent' : 'text-primary'}`}>
                  <GraduationCap size={20} /> {item.institution}
                </h4>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-mono">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} /> {item.period}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={16} /> {item.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

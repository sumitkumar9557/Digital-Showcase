import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github } from 'lucide-react';

const ProjectVisual = ({ id }: { id: number }) => {
  const visuals = [
    {
      bg: "from-violet-900/80 via-purple-800/60 to-black",
      icon: (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-80" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow1"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <rect x="5" y="5" width="110" height="70" rx="4" fill="none" stroke="#8B5CF6" strokeWidth="1" opacity="0.4"/>
          <line x1="5" y1="40" x2="115" y2="40" stroke="#8B5CF6" strokeWidth="0.5" opacity="0.3" strokeDasharray="4,4"/>
          <polyline points="10,60 25,45 40,55 55,30 70,35 85,20 100,28 115,18" fill="none" stroke="#8B5CF6" strokeWidth="2" filter="url(#glow1)"/>
          <circle cx="55" cy="30" r="4" fill="#EC4899" filter="url(#glow1)"/>
          <circle cx="85" cy="20" r="3" fill="#06B6D4" filter="url(#glow1)"/>
          <rect x="20" y="55" width="30" height="12" rx="2" fill="none" stroke="#8B5CF6" strokeWidth="1" opacity="0.6"/>
          <text x="26" y="64" fontSize="5" fill="#8B5CF6" opacity="0.9">SENSOR</text>
          <circle cx="85" cy="55" r="8" fill="none" stroke="#EC4899" strokeWidth="1.5" opacity="0.7"/>
          <line x1="85" y1="47" x2="85" y2="63" stroke="#EC4899" strokeWidth="0.8" opacity="0.5"/>
          <line x1="77" y1="55" x2="93" y2="55" stroke="#EC4899" strokeWidth="0.8" opacity="0.5"/>
          <text x="30" y="18" fontSize="6" fill="#a78bfa" opacity="0.8" fontFamily="monospace">TRACK MONITOR</text>
        </svg>
      )
    },
    {
      bg: "from-cyan-900/80 via-teal-800/60 to-black",
      icon: (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-80" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow2"><feGaussianBlur stdDeviation="2.5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <rect x="40" y="15" width="40" height="50" rx="3" fill="none" stroke="#06B6D4" strokeWidth="1.5" opacity="0.5"/>
          <rect x="48" y="23" width="24" height="14" rx="2" fill="#06B6D4" opacity="0.2"/>
          <rect x="48" y="23" width="24" height="5" rx="0" fill="#06B6D4" opacity="0.5"/>
          <text x="53" y="35" fontSize="4" fill="#22D3EE" fontFamily="monospace">78%</text>
          <rect x="48" y="42" width="24" height="14" rx="2" fill="#22D3EE" opacity="0.1"/>
          <rect x="48" y="42" width="16" height="5" rx="0" fill="#22D3EE" opacity="0.4"/>
          <text x="53" y="54" fontSize="4" fill="#22D3EE" fontFamily="monospace">55%</text>
          <circle cx="60" cy="10" r="3" fill="#06B6D4" opacity="0.8" filter="url(#glow2)"/>
          <line x1="60" y1="13" x2="60" y2="15" stroke="#06B6D4" strokeWidth="1"/>
          <line x1="15" y1="40" x2="38" y2="40" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3,3" opacity="0.6"/>
          <circle cx="15" cy="40" r="5" fill="none" stroke="#06B6D4" strokeWidth="1.2" opacity="0.7" filter="url(#glow2)"/>
          <line x1="82" y1="40" x2="105" y2="40" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3,3" opacity="0.6"/>
          <circle cx="105" cy="40" r="5" fill="none" stroke="#22D3EE" strokeWidth="1.2" opacity="0.7" filter="url(#glow2)"/>
          <text x="25" y="18" fontSize="6" fill="#22D3EE" opacity="0.8" fontFamily="monospace">WASTE IoT</text>
        </svg>
      )
    },
    {
      bg: "from-emerald-900/80 via-green-800/60 to-black",
      icon: (
        <svg viewBox="0 0 120 80" className="w-full h-full opacity-80" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow3"><feGaussianBlur stdDeviation="2.5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <ellipse cx="60" cy="55" rx="45" ry="12" fill="none" stroke="#10B981" strokeWidth="0.8" opacity="0.3"/>
          <path d="M60,15 Q45,30 48,45 Q52,55 60,55 Q68,55 72,45 Q75,30 60,15" fill="#10B981" opacity="0.2"/>
          <path d="M60,15 Q45,30 48,45 Q52,55 60,55 Q68,55 72,45 Q75,30 60,15" fill="none" stroke="#10B981" strokeWidth="1.5" filter="url(#glow3)"/>
          <path d="M60,25 Q50,35 52,45 Q55,52 60,52" fill="none" stroke="#22D3EE" strokeWidth="1" opacity="0.7"/>
          <circle cx="60" cy="55" r="3" fill="#10B981" filter="url(#glow3)"/>
          <line x1="60" y1="58" x2="60" y2="70" stroke="#10B981" strokeWidth="1.5" opacity="0.5"/>
          <rect x="50" y="68" width="20" height="4" rx="1" fill="#10B981" opacity="0.4"/>
          <circle cx="25" cy="30" r="6" fill="none" stroke="#06B6D4" strokeWidth="1.2" opacity="0.7" filter="url(#glow3)"/>
          <text x="21" y="32" fontSize="5" fill="#06B6D4" opacity="0.9">H2O</text>
          <line x1="31" y1="35" x2="48" y2="48" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3,2" opacity="0.5"/>
          <circle cx="95" cy="25" r="6" fill="none" stroke="#F59E0B" strokeWidth="1.2" opacity="0.7" filter="url(#glow3)"/>
          <text x="91" y="27" fontSize="5" fill="#F59E0B" opacity="0.9">UV</text>
          <text x="28" y="14" fontSize="6" fill="#10B981" opacity="0.8" fontFamily="monospace">CROP SENSOR</text>
        </svg>
      )
    }
  ];
  const v = visuals[(id - 1) % visuals.length];
  return (
    <div className={`w-full h-full bg-gradient-to-br ${v.bg} flex items-center justify-center p-4`}>
      {v.icon}
    </div>
  );
};

const projects = [
  {
    id: 1,
    title: "Train Accident Prevention System",
    description: "Real-time safety system using Arduino and ultrasonic sensors. Detects obstacles and monitors track irregularities to prevent collisions.",
    tech: ["Arduino", "C++", "Ultrasonic Sensors", "Embedded Systems"],
    category: "Embedded Systems",
    github: "https://github.com/sumitkumar9557",
    glowColor: "rgba(139,92,246,0.4)",
    borderHover: "hover:border-purple-500/50"
  },
  {
    id: 2,
    title: "Smart Waste Management System",
    description: "IoT-based system monitoring real-time waste levels via sensors. Provides timely alerts for efficient waste collection and prevents overflow.",
    tech: ["IoT", "Arduino", "Sensors", "Embedded C"],
    category: "IoT",
    github: "https://github.com/sumitkumar9557",
    glowColor: "rgba(6,182,212,0.4)",
    borderHover: "hover:border-cyan-500/50"
  },
  {
    id: 3,
    title: "Smart Crop Monitoring System",
    description: "Sensor-based system monitoring soil moisture and environmental conditions. Delivers real-time data for better irrigation and reduced water wastage.",
    tech: ["IoT", "Arduino", "Soil Sensors", "Automation"],
    category: "Automation",
    github: "https://github.com/sumitkumar9557",
    glowColor: "rgba(16,185,129,0.4)",
    borderHover: "hover:border-emerald-500/50"
  }
];

const categories = ["All", "Embedded Systems", "IoT", "Automation"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter || p.tech.includes(filter));

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Featured <span className="text-primary">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Systems I've built that connect the digital and physical worlds.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, index) => (
            <motion.button
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white border border-white/10"
              }`}
              data-testid={`filter-${cat.toLowerCase().replace(' ', '-')}`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`group glass-card rounded-2xl overflow-hidden border border-white/5 transition-colors duration-500 ${project.borderHover} relative`}
                style={{ boxShadow: `0 0 0 0 ${project.glowColor}` }}
                onHoverStart={(e) => {
                  const el = e.target as HTMLElement;
                  el.closest?.('.group')?.setAttribute('style', `box-shadow: 0 20px 60px -10px ${project.glowColor}`);
                }}
              >
                <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                  <div className="absolute inset-0 group-hover:opacity-80 transition-opacity duration-500 z-0">
                    <ProjectVisual id={project.id} />
                  </div>
                  <div className="absolute top-4 right-4 z-20 flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:text-primary hover:bg-black/80 transition-all border border-white/10"
                      aria-label="GitHub Repository"
                      data-testid={`github-link-${project.id}`}
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>

                <div className="p-6 relative z-20">
                  <span className="text-xs font-mono text-primary mb-2 block">{project.category}</span>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map(t => (
                      <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-white/80 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

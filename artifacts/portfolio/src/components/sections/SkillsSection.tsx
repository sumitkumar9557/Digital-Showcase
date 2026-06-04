import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: "Programming",
    color: "primary",
    skills: [
      { name: "Python", level: 85 },
      { name: "C", level: 80 },
      { name: "C++", level: 75 },
      { name: "Java", level: 70 }
    ]
  },
  {
    category: "Embedded & IoT",
    color: "secondary",
    skills: [
      { name: "Arduino", level: 90 },
      { name: "Sensors", level: 85 },
      { name: "Embedded C", level: 80 },
      { name: "Automation", level: 75 }
    ]
  },
  {
    category: "AI & Design",
    color: "accent",
    skills: [
      { name: "Machine Learning", level: 70 },
      { name: "Data Science", level: 65 },
      { name: "UI/UX Design", level: 80 },
      { name: "Autodesk Inventor", level: 75 }
    ]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Technical <span className="text-secondary">Arsenal</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            The tools I use to bring ideas to life.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.2 }}
              className="glass-card rounded-3xl p-8 border border-white/5 relative overflow-hidden"
            >
              {/* Background glow based on category color */}
              <div className={`absolute -right-20 -top-20 w-40 h-40 rounded-full blur-3xl opacity-20 bg-${group.color}`}></div>
              
              <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">
                {group.category}
              </h3>
              
              <div className="space-y-6">
                {group.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-white font-medium">{skill.name}</span>
                      <span className="text-muted-foreground text-xs font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                        className={`h-full rounded-full bg-${group.color} relative`}
                      >
                        <div className="absolute top-0 right-0 w-4 h-full bg-white/30 blur-[2px]"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Soft Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl font-medium text-white mb-6">Core Capabilities</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Leadership", "Critical Thinking", "Team Collaboration", "Problem Solving", "Rapid Prototyping"].map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-5 py-2 glass-card rounded-full text-white/80 border border-white/10 hover:border-primary/50 hover:text-white transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

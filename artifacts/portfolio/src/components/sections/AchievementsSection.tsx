import { motion } from 'framer-motion';
import { Award, Users, Trophy, Shield, Briefcase, Mic } from 'lucide-react';

const achievements = [
  {
    icon: <Users className="text-primary" />,
    title: "E-CELL Club",
    role: "Founding Team Member",
    desc: "Training & Placement Club, GLA Gr. Noida (2024)"
  },
  {
    icon: <Trophy className="text-secondary" />,
    title: "Hackathons",
    role: "Competitor",
    desc: "Smart Krishi Hackathon, Internal SIH, AI Summit Hackathon 2025"
  },
  {
    icon: <Shield className="text-accent" />,
    title: "Cybersecurity Workshop",
    role: "Instructor",
    desc: "Conducted workshop on online safety and digital security"
  },
  {
    icon: <Briefcase className="text-green-400" />,
    title: "Industrial Visits",
    role: "Participant",
    desc: "Explored operations at Coca-Cola (2024) and Addverb"
  },
  {
    icon: <Users className="text-blue-400" />,
    title: "Sports Club",
    role: "Founding Team Member",
    desc: "GLA University, Gr. Noida (2024)"
  },
  {
    icon: <Mic className="text-yellow-400" />,
    title: "Event Hosting",
    role: "Organizer & Host",
    desc: "Hosted and organized multiple college events"
  },
  {
    icon: <Award className="text-purple-400" />,
    title: "Be10x Certification",
    role: "Certified",
    desc: "Technology Job Stimulation program"
  }
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Achievements & <span className="text-primary">Activities</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:bg-white/[0.02]"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
              <p className="text-primary text-sm font-medium mb-3">{item.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

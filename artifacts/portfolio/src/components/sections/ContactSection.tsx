import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, CheckCircle2, Github, Linkedin, Mail } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    // Mock API call
    console.log("Form submitted:", data);
    setTimeout(() => {
      setIsSubmitted(true);
      form.reset();
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Extraordinary</span> Together.
            </h2>
            <p className="text-xl text-muted-foreground mb-10 font-light max-w-lg">
              Whether you have a project in mind, a hardware problem to solve, or just want to connect, I'm always open to discussing new opportunities.
            </p>
            
            <div className="flex flex-col gap-6">
              <a 
                href="mailto:kumarsumit98387@gmail.com"
                className="flex items-center gap-4 text-white/80 hover:text-white group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all">
                  <Mail className="group-hover:text-white text-primary transition-colors" />
                </div>
                <span className="text-lg font-medium">kumarsumit98387@gmail.com</span>
              </a>
              
              <a 
                href="tel:9557386936"
                className="flex items-center gap-4 text-white/80 hover:text-white group"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all">
                  <span className="font-mono text-secondary group-hover:text-white transition-colors">#</span>
                </div>
                <span className="text-lg font-medium font-mono">+91 9557386936</span>
              </a>
            </div>
            
            <div className="flex gap-4 mt-12">
              <a 
                href="https://github.com/sumitkumar9557" 
                target="_blank" 
                rel="noreferrer"
                className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/in/sumit-kumar-620438262/" 
                target="_blank" 
                rel="noreferrer"
                className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:shadow-[0_0_20px_rgba(10,102,194,0.5)] transition-all duration-300"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
                  >
                    <CheckCircle2 className="w-24 h-24 text-primary mb-6 mx-auto" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-2">Transmission Sent</h3>
                  <p className="text-muted-foreground">I've received your message and will get back to you shortly.</p>
                </motion.div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="John Doe" 
                              {...field} 
                              className="bg-black/20 border-white/10 focus-visible:ring-primary text-white h-12"
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage className="text-accent" />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Email</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="john@example.com" 
                              type="email" 
                              {...field} 
                              className="bg-black/20 border-white/10 focus-visible:ring-primary text-white h-12"
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage className="text-accent" />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="How can we collaborate?" 
                              {...field} 
                              className="bg-black/20 border-white/10 focus-visible:ring-primary text-white min-h-[150px] resize-none"
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage className="text-accent" />
                        </FormItem>
                      )}
                    />
                    
                    <button 
                      type="submit"
                      disabled={form.formState.isSubmitting}
                      className="w-full h-12 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
                      data-testid="button-submit"
                    >
                      {form.formState.isSubmitting ? (
                        <span className="flex items-center gap-2">Sending... <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div></span>
                      ) : (
                        <>Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </button>
                  </form>
                </Form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

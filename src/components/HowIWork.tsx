import { motion } from 'framer-motion';
import { habitsData } from '@/data/habits';

export const HowIWork = () => (
  <section id="how" className="py-20 bg-muted/20">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-10">How I work</h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {habitsData.map((habit, index) => (
            <li key={habit.title} className="card-elegant p-6">
              <span aria-hidden="true" className="block text-sm font-bold text-accent mb-2">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-bold mb-3">{habit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{habit.detail}</p>
            </li>
          ))}
        </ol>
      </motion.div>
    </div>
  </section>
);

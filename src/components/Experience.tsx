import { motion } from 'framer-motion';
import { educationData, experienceData } from '@/data/experience';
import { skillsData } from '@/data/skills';

const categories = ['Frontend', 'Backend', 'Cloud', 'Tools'] as const;

export const Experience = () => (
  <section id="experience" className="py-20">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Experience</h2>

        <ol className="border-t border-border">
          {experienceData.map((item) => (
            <li key={item.id} className="grid md:grid-cols-[12rem_1fr] gap-2 md:gap-6 py-6 border-b border-border">
              <p className="text-sm font-semibold text-accent">{item.period}</p>
              <div>
                <h3 className="text-lg font-bold">{item.role}</h3>
                <p className="text-muted-foreground">{item.company}</p>
                {item.summary && <p className="mt-2 leading-relaxed">{item.summary}</p>}
                {item.points.length > 0 && (
                  <ul className="mt-2 list-disc pl-5 space-y-1 leading-relaxed">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="grid md:grid-cols-[12rem_1fr] gap-2 md:gap-6 py-6 border-b border-border">
          <h3 className="text-sm font-semibold text-accent">Education</h3>
          <div>
            <p className="text-lg font-bold">{educationData.degree}</p>
            <p className="text-muted-foreground">
              {educationData.school}, {educationData.period}
            </p>
          </div>
        </div>

        <section aria-labelledby="skills-heading" className="grid md:grid-cols-[12rem_1fr] gap-2 md:gap-6 py-6">
          <h3 id="skills-heading" className="text-sm font-semibold text-accent">
            Skills
          </h3>
          <dl className="grid sm:grid-cols-2 gap-5">
            {categories.map((category) => (
              <div key={category}>
                <dt className="font-bold mb-2">{category}</dt>
                <dd className="flex flex-wrap gap-2">
                  {skillsData
                    .filter((skill) => skill.category === category)
                    .map((skill) => (
                      <span
                        key={skill.name}
                        className="px-3 py-1 bg-muted text-muted-foreground text-sm font-medium rounded-full"
                      >
                        {skill.name}
                      </span>
                    ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </motion.div>
    </div>
  </section>
);

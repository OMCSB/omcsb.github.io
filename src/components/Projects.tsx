import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { projectsData } from '@/data/projects';

export const Projects = () => (
  <section id="projects" className="py-20">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold">Selected work</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projectsData.map((project) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            viewport={{ once: true }}
            className="card-elegant flex flex-col p-6"
          >
            <p className="text-sm font-semibold text-accent mb-2">{project.label}</p>
            <h3 className="text-xl font-bold mb-3">{project.title}</h3>

            {project.problem && (
              <p className="text-muted-foreground mb-4 leading-relaxed">
                <span className="font-bold text-foreground">The need:</span>{' '}
                {project.problem}
              </p>
            )}

            <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

            {project.role && (
              <p className="text-muted-foreground mb-4 leading-relaxed">
                <span className="font-bold text-foreground">My role:</span>{' '}
                {project.role}
              </p>
            )}

            {project.tech.length > 0 && (
              <ul className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1 bg-muted text-muted-foreground text-sm font-medium rounded-full"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source for ${project.title}`}
                className="inline-flex items-center gap-2 self-start min-h-11 mt-2 font-semibold text-accent"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                Source
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

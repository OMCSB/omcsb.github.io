import { ExternalLink } from 'lucide-react';
import { moreWorkData } from '@/data/projects';

export const MoreWork = () => (
  <section id="more" className="pb-20">
    <div className="container mx-auto px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">More work</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
          {moreWorkData.map((work) => (
            <li key={work.url}>
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 font-medium text-accent"
              >
                {work.title}
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { name: "GitHub", href: "https://github.com/OMCSB", icon: FaGithub, external: true },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/gareth-glendiuz-yauwira/",
    icon: FaLinkedin,
    external: true,
  },
  { name: "Email", href: "mailto:gareth.yauwira@gmail.com", icon: Mail },
  { name: "Download CV", href: "/assets/CV_GarethGlendiuzY_2.pdf", icon: Download, download: true },
];

export const Footer = () => (
  <footer className="bg-card border-t border-border">
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="font-bold">Gareth Glendiuz Yauwira</p>
        <ul className="flex flex-wrap gap-x-6">
          {links.map(({ name, href, icon: Icon, external, download }) => (
            <li key={name}>
              <a
                href={href}
                download={download}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 min-h-11 text-muted-foreground hover:text-accent transition-colors"
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "../ThemeToggle";

const navItems = [
  { label: "Work", id: "projects" },
  { label: "How I work", id: "how" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40 glass border-b border-border/20"
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 min-h-11 text-base md:text-lg font-bold"
          >
            <img src="/assets/NewLogo.png" alt="" className="w-8 h-8 md:w-10 md:h-10 dark:invert" />
            Gareth Yauwira
          </button>

          <div className="flex items-center gap-2 md:gap-8">
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="py-3 text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="md:hidden p-3 rounded-full text-foreground"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!menuOpen} className="md:hidden pt-2">
          <div className="card-elegant flex flex-col p-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full rounded-lg px-3 py-3 text-left font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </motion.header>
  );
};

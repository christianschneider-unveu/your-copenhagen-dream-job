import { motion } from "framer-motion";
import heroImage from "@/assets/hero-office.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Morning light streaming through the one.com Copenhagen office"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/20" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="absolute top-8 left-8 z-10"
      >
        <span className="font-heading text-2xl font-semibold tracking-tight text-background">
          one.com
        </span>
        <span className="ml-4 font-body text-sm text-background/70">
          Copenhagen
        </span>
      </motion.div>

      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute top-8 right-8 z-10 flex gap-8"
      >
        {["The Office", "The Neighborhood", "Open Roles"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
            className="font-heading text-sm font-medium text-background/80 transition-colors hover:text-background"
          >
            {item}
          </a>
        ))}
      </motion.nav>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 1.2 }}
        className="absolute bottom-16 left-8 z-10 max-w-lg"
      >
        <p className="font-body text-lg italic text-background/90 leading-relaxed">
          8:47 AM. The light finds the desks before the people do.
        </p>
      </motion.div>
    </section>
  );
};

export default HeroSection;

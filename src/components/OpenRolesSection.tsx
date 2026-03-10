import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const roles = [
  { title: "Senior Backend Engineer", team: "Platform", type: "Full-time" },
  { title: "Product Designer", team: "Product", type: "Full-time" },
  { title: "Site Reliability Engineer", team: "Infrastructure", type: "Full-time" },
  { title: "Frontend Developer", team: "Web", type: "Full-time" },
  { title: "Engineering Manager", team: "Platform", type: "Full-time" },
];

const OpenRolesSection = () => {
  return (
    <section id="open-roles" className="py-32 px-8 md:px-16 lg:px-24 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-20"
        >
          Open roles in Copenhagen
        </motion.h2>

        <div className="space-y-0">
          {roles.map((role, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex items-center justify-between py-6 border-b border-border transition-colors hover:border-primary"
            >
              <div>
                <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {role.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground mt-1">
                  {role.team} · {role.type} · Copenhagen
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1" />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-heading text-sm font-semibold px-8 py-4 transition-all hover:opacity-90"
          >
            View all openings
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default OpenRolesSection;

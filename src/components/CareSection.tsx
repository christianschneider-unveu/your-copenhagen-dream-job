import { motion } from "framer-motion";

const CareSection = () => {
  return (
    <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-1"
          >
            <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              How we take care of you
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-3"
          >
            <p className="font-body text-xl leading-relaxed text-foreground/80 mb-8">
              We believe that taking care of people means removing the friction from their lives,
              not adding perks as a distraction from problems. So yes — there's a pension scheme,
              comprehensive health coverage, and a lunch that people genuinely look forward to.
              But more importantly, there's a culture where leaving at 4pm to pick up your kids
              isn't an act of courage. It's Tuesday.
            </p>
            <p className="font-body text-xl leading-relaxed text-foreground/80">
              We offer relocation support for those moving to Copenhagen, because we know that
              uprooting a life is harder than accepting a job offer. We'll help with housing,
              language courses, and the byzantine art of registering with the Danish authorities.
              We want you settled, not just hired.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CareSection;

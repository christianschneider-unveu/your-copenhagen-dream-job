import { motion } from "framer-motion";
import neighborhoodCafe from "@/assets/neighborhood-cafe.jpg";
import neighborhoodCanal from "@/assets/neighborhood-canal.jpg";

const NeighborhoodSection = () => {
  return (
    <section id="the-neighborhood" className="py-32 px-8 md:px-16 lg:px-24 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8">
            The 15-minute walk
          </h2>
          <p className="font-body text-xl leading-relaxed text-foreground/80 max-w-2xl">
            We don't need to tell you Copenhagen is beautiful. You already know. What we can show you
            is the specific beauty of *this* corner — the streets you'd actually walk, the café where
            you'd actually become a regular.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <img
            src={neighborhoodCanal}
            alt="Autumn canal view near the one.com office with bicycles and colorful buildings"
            className="w-full h-[65vh] object-cover"
            loading="lazy"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={neighborhoodCafe}
              alt="Corner café near the harbor with warm light and bicycles"
              className="w-full h-72 object-cover mb-4"
              loading="lazy"
            />
            <p className="font-body text-sm text-muted-foreground italic">
              The corner café. Second door on the left after the bridge. They know your order by Thursday.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-2 flex items-end"
          >
            <div>
              <p className="font-body text-lg leading-relaxed text-foreground/70 mb-6">
                The office sits in a neighborhood that resists being a postcard. It's working
                harbour mixed with residential calm — the kind of place where you nod at the
                same people on your morning bike ride. The bakery on the corner has been there
                longer than the internet.
              </p>
              <p className="font-body text-lg leading-relaxed text-foreground/70">
                In summer, the canal becomes the office lounge. In winter, the office becomes
                a refuge of warmth and light. Both seasons are, in their own way, perfect.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NeighborhoodSection;

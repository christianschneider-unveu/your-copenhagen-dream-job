import { motion } from "framer-motion";
import officeHands from "@/assets/office-hands.jpg";
import officeCollab from "@/assets/office-collab.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8 },
};

const OfficeLifeSection = () => {
  return (
    <section id="the-office" className="py-32 px-8 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="md:col-span-1">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              A day at the office
            </h2>
          </div>
          <div className="md:col-span-2">
            <p className="font-body text-xl leading-relaxed text-foreground/80">
              There's a specific quality to the mornings here. The coffee machine hums before anyone
              speaks. Keyboards find their rhythm. Someone opens a window and the harbour air
              drifts in. The work begins not with a stand-up meeting, but with a kind of
              collective settling-in — each person finding their way into the problem they left
              the evening before.
            </p>
          </div>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-24"
        >
          <img
            src={officeCollab}
            alt="Team collaborating at a wooden table in the Copenhagen office"
            className="w-full h-[60vh] object-cover"
            loading="lazy"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-24">
          <motion.div {...fadeUp} className="md:col-span-2">
            <img
              src={officeHands}
              alt="Close-up of hands working at a desk with morning coffee"
              className="w-full h-80 object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-2 flex items-center"
          >
            <div>
              <p className="font-body text-lg leading-relaxed text-foreground/70 mb-6">
                We build infrastructure that millions of people depend on every day. The
                responsibility is real, and so is the trust we place in each other. No one
                is watching over your shoulder. The assumption is competence. The culture
                is one of quiet ambition.
              </p>
              <p className="font-body text-lg leading-relaxed text-foreground/70">
                Lunch is together, always. Not mandated — just inevitable. When the kitchen
                fills with the smell of whatever the chefs have made, resistance is futile.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OfficeLifeSection;

import { motion } from "framer-motion";

const quotes = [
  {
    text: "I came for a two-year contract. That was seven years ago. The city got me, but the team kept me.",
    role: "Senior Backend Engineer",
  },
  {
    text: "There's no performance theatre here. You do good work, people notice. You struggle, people help. It's disarmingly simple.",
    role: "Product Designer",
  },
  {
    text: "My daughter bikes to school. I bike to work. We wave at each other near the bridge. That's my commute review.",
    role: "Engineering Manager",
  },
];

const QuotesSection = () => {
  return (
    <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-20"
        >
          Overheard
        </motion.h2>

        <div className="space-y-20">
          {quotes.map((quote, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-8"
            >
              <div className="md:col-span-3 md:col-start-1 border-l-2 border-primary pl-8">
                <p className="font-body text-2xl italic leading-relaxed text-foreground/85">
                  "{quote.text}"
                </p>
                <p className="mt-4 font-heading text-sm font-medium text-muted-foreground">
                  — {quote.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuotesSection;

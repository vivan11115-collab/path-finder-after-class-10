import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { govtSchemes } from "../data/content";

export default function SchemesSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Government Schemes
          </h2>
          <p className="text-body mt-3">
            Welfare programs and initiatives you must know about as a student.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {govtSchemes.map((scheme, i) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white p-5 rounded-2xl shadow-card hover:shadow-card-hover transition-shadow"
              data-ocid={`schemes.item.${i + 1}`}
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">{scheme.icon}</span>
                <div>
                  <h3 className="font-bold text-foreground">{scheme.name}</h3>
                  <div className="text-xs text-primary font-medium mb-2">
                    {scheme.ministry}
                  </div>
                  <p className="text-sm text-body">{scheme.description}</p>
                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-3"
                  >
                    Learn More <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

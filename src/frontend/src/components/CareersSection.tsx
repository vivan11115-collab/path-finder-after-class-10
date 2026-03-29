import { motion } from "motion/react";
import { careers } from "../data/content";

export default function CareersSection() {
  const colorMap: Record<string, string> = {
    science: "oklch(0.57 0.13 235)",
    commerce: "oklch(0.67 0.17 50)",
    arts: "oklch(0.62 0.10 185)",
    vocational: "oklch(0.81 0.15 83)",
  };

  return (
    <section id="careers" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Step 2
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Popular Career Paths
          </h2>
          <p className="text-body mt-3">
            12+ in-demand careers with salary ranges and required courses.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {careers.map((career, i) => (
            <motion.div
              key={career.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="flex flex-col items-center text-center group cursor-pointer"
              data-ocid={`careers.item.${i + 1}`}
            >
              <div
                className="hex-shape w-20 h-20 flex items-center justify-center text-3xl mb-2 transition-transform group-hover:scale-110"
                style={{ background: colorMap[career.stream] }}
              >
                {career.icon}
              </div>
              <div className="font-semibold text-sm text-foreground">
                {career.name}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {career.avg_salary}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Career detail cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {careers.slice(0, 6).map((career, i) => (
            <motion.div
              key={career.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-5 bg-background rounded-2xl shadow-card hover:shadow-card-hover transition-shadow"
              data-ocid={`career_cards.item.${i + 1}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{career.icon}</span>
                <div>
                  <h3 className="font-bold text-foreground">{career.name}</h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full text-white"
                    style={{ background: colorMap[career.stream] }}
                  >
                    {career.stream.charAt(0).toUpperCase() +
                      career.stream.slice(1)}
                  </span>
                </div>
              </div>
              <p className="text-sm text-body mb-3">{career.description}</p>
              <div className="flex gap-2 flex-wrap">
                {career.top_courses.map((c) => (
                  <span
                    key={c}
                    className="text-xs bg-muted text-foreground px-2 py-1 rounded-md font-medium"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Duration: {career.duration}
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: colorMap[career.stream] }}
                >
                  {career.avg_salary}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { dailyLifeTips } from "../data/content";

export default function DailyLifeSection() {
  const [open, setOpen] = useState<string | null>("Hostel Life");

  return (
    <section id="daily-life" className="py-16 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Life After Class 10
          </h2>
          <p className="text-body mt-3">
            Practical guidance for every aspect of student life — from hostel
            tips to financial literacy.
          </p>
        </div>
        <div className="space-y-3">
          {dailyLifeTips.map((section, i) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-white rounded-xl shadow-card overflow-hidden"
              data-ocid={`daily_life.item.${i + 1}`}
            >
              <button
                type="button"
                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors text-left"
                onClick={() =>
                  setOpen(open === section.category ? null : section.category)
                }
                aria-expanded={open === section.category}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{section.icon}</span>
                  <span className="font-semibold text-foreground">
                    {section.category}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground transition-transform ${open === section.category ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === section.category && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ul className="px-4 pb-4 space-y-2">
                      {section.tips.map((tip) => (
                        <li
                          key={tip}
                          className="flex items-start gap-2 text-sm text-body"
                        >
                          <span className="text-primary mt-0.5">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

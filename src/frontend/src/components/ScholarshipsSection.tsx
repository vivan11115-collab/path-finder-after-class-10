import { Calendar, DollarSign, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { entranceExams, scholarships } from "../data/content";

export default function ScholarshipsSection() {
  return (
    <section id="scholarships" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Step 4
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Scholarships & Entrance Exams
          </h2>
          <p className="text-body mt-3">
            Don't miss free money! Apply for scholarships and prepare for
            entrance exams.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Scholarships */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              🎓 Scholarships
            </h3>
            <div className="space-y-4">
              {scholarships.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-background p-4 rounded-xl shadow-card hover:shadow-card-hover transition-shadow"
                  data-ocid={`scholarships.item.${i + 1}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{s.icon}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground text-sm">
                        {s.name}
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        {s.provider}
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs">
                        <span className="flex items-center gap-1 text-primary font-medium">
                          <DollarSign className="w-3 h-3" /> {s.amount}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="w-3 h-3" /> {s.deadline}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {s.eligibility}
                      </div>
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2"
                      >
                        Apply Now <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Entrance Exams */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              📝 Key Entrance Exams
            </h3>
            <div className="space-y-3">
              {entranceExams.map((exam, i) => {
                const colors: Record<string, string> = {
                  science: "oklch(0.57 0.13 235)",
                  commerce: "oklch(0.67 0.17 50)",
                  arts: "oklch(0.62 0.10 185)",
                  vocational: "oklch(0.81 0.15 83)",
                  all: "oklch(0.51 0.09 185)",
                };
                return (
                  <motion.div
                    key={exam.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4 p-4 bg-background rounded-xl shadow-card"
                    data-ocid={`exams.item.${i + 1}`}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xs text-center"
                      style={{ background: colors[exam.stream] }}
                    >
                      {exam.name.split(" ")[0]}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-foreground">
                        {exam.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {exam.for}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-primary">
                        {exam.when}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

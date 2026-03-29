import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { vocationalCourses } from "../data/content";

export default function VocationalSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Skill & Vocational Courses
          </h2>
          <p className="text-body mt-3">
            Learn practical skills and enter the workforce faster.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vocationalCourses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-shadow"
              data-ocid={`vocational.item.${i + 1}`}
            >
              <div className="text-4xl mb-3">{course.icon}</div>
              <h3 className="font-bold text-foreground mb-1">{course.name}</h3>
              <div className="text-xs text-primary font-medium mb-3">
                Duration: {course.duration}
              </div>
              <p className="text-sm text-body mb-4">{course.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {course.trades.map((t) => (
                  <Badge key={t} variant="secondary" className="text-xs">
                    {t}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="bg-hero-mint overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          {/* Left: 60% */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-white/70 px-3 py-1 rounded-full mb-4">
              🎓 India's Complete Post-Class 10 Guide
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Discover Your
              <span className="block" style={{ color: "oklch(0.51 0.09 185)" }}>
                Perfect Path
              </span>
              After Class 10
            </h1>
            <p className="text-lg text-body mb-8 max-w-xl">
              Explore streams, careers, top colleges, scholarships, and
              government schemes. Make the most informed decision about your
              future — for both CBSE & ICSE students.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-primary text-white rounded-full px-8 shadow-md hover:opacity-90"
                data-ocid="hero.explore_button"
                asChild
              >
                <a href="#streams">
                  Explore Streams <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 border-primary text-primary hover:bg-white"
                data-ocid="hero.premium_button"
                asChild
              >
                <a href="#premium">Get Premium Access</a>
              </Button>
            </div>
            <div className="flex gap-6 mt-8">
              {[
                { count: "30+", label: "Institutions Listed" },
                { count: "12+", label: "Career Paths" },
                { count: "CBSE & ICSE", label: "Both Boards" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-foreground">
                    {stat.count}
                  </div>
                  <div className="text-xs text-body">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: 40% */}
          <motion.div
            className="lg:col-span-2 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div
              className="absolute -top-6 -right-6 w-48 h-48 rounded-full opacity-40"
              style={{ background: "oklch(0.83 0.15 85)" }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-36 h-36 rounded-full opacity-30"
              style={{ background: "oklch(0.70 0.16 52)" }}
            />
            <img
              src="/assets/generated/students-hero.dim_600x500.jpg"
              alt="Students studying together"
              className="relative z-10 w-full rounded-2xl shadow-card object-cover"
              style={{ maxHeight: 420 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

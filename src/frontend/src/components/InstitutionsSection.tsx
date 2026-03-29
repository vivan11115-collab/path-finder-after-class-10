import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { useState } from "react";
import { institutions } from "../data/content";

type StreamFilter = "all" | "science" | "commerce" | "arts" | "vocational";

export default function InstitutionsSection() {
  const [filter, setFilter] = useState<StreamFilter>("all");
  const [boardFilter, setBoardFilter] = useState<"all" | "CBSE" | "ICSE">(
    "all",
  );

  const filtered = institutions.filter((inst) => {
    const streamMatch = filter === "all" || inst.stream === filter;
    const boardMatch =
      boardFilter === "all" ||
      inst.board === boardFilter ||
      inst.board === "Both";
    return streamMatch && boardMatch;
  });

  const streamColors: Record<string, string> = {
    science: "oklch(0.57 0.13 235)",
    commerce: "oklch(0.67 0.17 50)",
    arts: "oklch(0.62 0.10 185)",
    vocational: "oklch(0.81 0.15 83)",
  };

  const filters: { label: string; value: StreamFilter }[] = [
    { label: "All", value: "all" },
    { label: "Science", value: "science" },
    { label: "Commerce", value: "commerce" },
    { label: "Arts", value: "arts" },
    { label: "Vocational", value: "vocational" },
  ];

  return (
    <section id="institutions" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Step 3
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Explore Institutions
          </h2>
          <p className="text-body mt-3">
            30+ top colleges across India — CBSE & ICSE affiliated
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          {filters.map((f) => (
            <button
              type="button"
              key={f.value}
              onClick={() => setFilter(f.value)}
              data-ocid={`institutions.${f.value}.tab`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                filter === f.value
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-muted-foreground border-border hover:border-primary"
              }`}
            >
              {f.label}
            </button>
          ))}
          {["all", "CBSE", "ICSE"].map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => setBoardFilter(b as "all" | "CBSE" | "ICSE")}
              data-ocid={`institutions.${b.toLowerCase()}.toggle`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                boardFilter === b
                  ? "bg-foreground text-white border-foreground"
                  : "bg-white text-muted-foreground border-border hover:border-foreground"
              }`}
            >
              {b === "all" ? "All Boards" : b}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((inst, i) => (
            <motion.div
              key={inst.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 8) * 0.05 }}
              className="bg-white p-4 rounded-xl shadow-card hover:shadow-card-hover transition-shadow"
              data-ocid={`institutions.item.${i + 1}`}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm mb-3"
                style={{ background: streamColors[inst.stream] }}
              >
                {inst.name.charAt(0)}
              </div>
              <h3 className="font-semibold text-sm text-foreground leading-snug mb-1">
                {inst.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {inst.city}, {inst.state}
              </p>
              <div className="flex gap-1 mt-2 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  {inst.type}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {inst.board}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

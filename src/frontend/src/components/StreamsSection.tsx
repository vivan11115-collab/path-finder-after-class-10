import { motion } from "motion/react";
import { useState } from "react";
import { streams } from "../data/content";
import StreamModal from "./StreamModal";

export default function StreamsSection() {
  const [selectedStream, setSelectedStream] = useState<
    (typeof streams)[0] | null
  >(null);

  const colorMap: Record<string, { bg: string; border: string; text: string }> =
    {
      science: {
        bg: "oklch(0.57 0.13 235)",
        border: "oklch(0.48 0.14 235)",
        text: "white",
      },
      commerce: {
        bg: "oklch(0.67 0.17 50)",
        border: "oklch(0.58 0.18 50)",
        text: "white",
      },
      arts: {
        bg: "oklch(0.62 0.10 185)",
        border: "oklch(0.52 0.11 185)",
        text: "white",
      },
      vocational: {
        bg: "oklch(0.81 0.15 83)",
        border: "oklch(0.70 0.16 83)",
        text: "oklch(0.2 0 0)",
      },
    };

  return (
    <section id="streams" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Step 1
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Choose Your Stream
          </h2>
          <p className="text-body mt-3 max-w-xl mx-auto">
            Your stream choice shapes your next 4-6 years. Explore each path
            carefully.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {streams.map((stream, i) => {
            const colors = colorMap[stream.id];
            return (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-2xl shadow-card hover:shadow-card-hover transition-shadow cursor-pointer overflow-hidden"
                style={{
                  background: colors.bg,
                  borderTop: `4px solid ${colors.border}`,
                }}
                onClick={() => setSelectedStream(stream)}
                data-ocid={`streams.item.${i + 1}`}
              >
                <div className="p-6" style={{ color: colors.text }}>
                  <div className="text-5xl mb-4">{stream.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{stream.name}</h3>
                  <p className="text-sm opacity-90 mb-4">
                    {stream.description}
                  </p>
                  <button
                    type="button"
                    className="text-sm font-semibold underline opacity-80 hover:opacity-100"
                  >
                    Explore Stream →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {selectedStream && (
        <StreamModal
          stream={selectedStream}
          onClose={() => setSelectedStream(null)}
        />
      )}
    </section>
  );
}

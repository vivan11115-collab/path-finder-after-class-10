import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Lightbulb, Target } from "lucide-react";
import { useState } from "react";
import { premiumClass11Content } from "../data/content";

export default function PremiumContent() {
  const [board, setBoard] = useState<"cbse" | "icse">("cbse");

  const streams = [
    {
      key: "science" as const,
      label: "Science",
      icon: "🔬",
      color: "oklch(0.57 0.13 235)",
    },
    {
      key: "commerce" as const,
      label: "Commerce",
      icon: "📊",
      color: "oklch(0.67 0.17 50)",
    },
    {
      key: "arts" as const,
      label: "Arts",
      icon: "🎨",
      color: "oklch(0.62 0.10 185)",
    },
  ];

  return (
    <section className="py-16 bg-background" id="premium-content">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            👑 Premium Content — Class 11
          </div>
          <h2 className="text-3xl font-extrabold text-foreground">
            Your Class 11 Study Guide
          </h2>
        </div>

        {/* Board Toggle */}
        <div className="flex justify-center gap-3 mb-8">
          {(["cbse", "icse"] as const).map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => setBoard(b)}
              data-ocid={`premium.${b}.tab`}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-colors border-2 ${
                board === b
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-muted-foreground border-border"
              }`}
            >
              {b.toUpperCase()}
            </button>
          ))}
        </div>

        <Tabs defaultValue="science">
          <TabsList className="grid grid-cols-3 mb-8">
            {streams.map((s) => (
              <TabsTrigger
                key={s.key}
                value={s.key}
                data-ocid={`premium.${s.key}.tab`}
              >
                {s.icon} {s.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {streams.map((s) => {
            const content = premiumClass11Content[s.key]?.[board];
            if (!content) return null;
            return (
              <TabsContent key={s.key} value={s.key}>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Overview */}
                  <div className="bg-white p-6 rounded-2xl shadow-card">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-3">
                      <BookOpen
                        className="w-5 h-5"
                        style={{ color: s.color }}
                      />
                      Overview
                    </h3>
                    <p className="text-sm text-body mb-4">{content.overview}</p>
                    <div className="flex flex-wrap gap-2">
                      {content.subjects.map((sub: string) => (
                        <Badge
                          key={sub}
                          style={{ background: s.color, color: "white" }}
                          className="text-xs"
                        >
                          {sub}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Top Books */}
                  <div className="bg-white p-6 rounded-2xl shadow-card">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-3">
                      <BookOpen className="w-5 h-5 text-amber-500" />
                      Must-Have Books
                    </h3>
                    <ul className="space-y-2">
                      {content.topBooks.map((book: string) => (
                        <li
                          key={book}
                          className="text-sm text-body flex items-start gap-2"
                        >
                          <span className="text-amber-500 mt-0.5">📖</span>
                          {book}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Study Strategy */}
                  <div className="bg-white p-6 rounded-2xl shadow-card">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-3">
                      <Target className="w-5 h-5 text-green-600" />
                      Study Strategy
                    </h3>
                    <p className="text-sm text-body">{content.studyStrategy}</p>
                  </div>

                  {/* Exam Tips */}
                  <div className="bg-white p-6 rounded-2xl shadow-card">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-3">
                      <Lightbulb className="w-5 h-5 text-primary" />
                      Exam Tips
                    </h3>
                    <p className="text-sm text-body">{content.examTips}</p>
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}

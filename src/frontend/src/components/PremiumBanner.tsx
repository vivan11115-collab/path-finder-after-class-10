import { Button } from "@/components/ui/button";
import { CheckCircle2, Crown, Lock } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface Props {
  isSubscribed: boolean;
  onSubscribeClick: () => void;
}

const benefits = [
  "Class 11 CBSE & ICSE syllabus breakdown",
  "Stream-wise top books and study guides",
  "Exam preparation strategies and tips",
  "Daily study schedules and planners",
  "Direct mentorship Q&A (coming soon)",
  "Priority access to new career content",
];

const stars = ["star1", "star2", "star3", "star4", "star5"];

export default function PremiumBanner({
  isSubscribed,
  onSubscribeClick,
}: Props) {
  const { identity } = useInternetIdentity();
  const isLoggedIn = !!identity;

  return (
    <section id="premium" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-card"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.20 0.05 185), oklch(0.35 0.08 215))",
          }}
        >
          <div className="p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-6 h-6 text-amber-400" />
                <span className="text-amber-400 font-bold uppercase tracking-wider text-sm">
                  Premium Class 11 Access
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Unlock Your Class 11 Advantage
              </h2>
              <p className="text-white/70 mb-6">
                Get stream-wise Class 11 content for both CBSE and ICSE —
                syllabus, books, strategies, and expert study plans.
              </p>

              <ul className="space-y-2 mb-8">
                {benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-white/90 text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              {isSubscribed ? (
                <div className="flex items-center gap-2 text-green-400 font-bold">
                  <CheckCircle2 className="w-5 h-5" /> You have Premium Access!
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 items-start">
                  <div className="text-center">
                    <div className="text-4xl font-extrabold text-white">
                      ₹999
                    </div>
                    <div className="text-white/60 text-sm">per month</div>
                  </div>
                  <Button
                    size="lg"
                    className="bg-amber-400 hover:bg-amber-300 text-black font-bold rounded-full px-8 shadow-lg"
                    onClick={onSubscribeClick}
                    data-ocid="premium.subscribe_button"
                  >
                    {isLoggedIn ? "Subscribe Now" : "Login & Subscribe"}
                  </Button>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              {["Science (PCM/PCB)", "Commerce", "Arts / Humanities"].map(
                (stream) => (
                  <div
                    key={stream}
                    className="bg-white/10 rounded-xl p-4 flex items-center gap-3"
                  >
                    <Lock className="w-5 h-5 text-amber-400" />
                    <div>
                      <div className="font-semibold text-white text-sm">
                        {stream} — Class 11
                      </div>
                      <div className="text-white/60 text-xs">
                        CBSE & ICSE syllabus, books, tips
                      </div>
                    </div>
                  </div>
                ),
              )}
              <div className="bg-white/5 rounded-xl p-4 text-center">
                <div className="text-white/60 text-xs">
                  Join 500+ students already subscribed
                </div>
                <div className="flex justify-center gap-1 mt-2">
                  {stars.map((s) => (
                    <span key={s} className="text-amber-400 text-sm">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

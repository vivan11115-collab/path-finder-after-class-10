import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { careers, institutions, type streams } from "../data/content";

interface Props {
  stream: (typeof streams)[0];
  onClose: () => void;
}

export default function StreamModal({ stream, onClose }: Props) {
  const streamInstitutions = institutions
    .filter((i) => i.stream === stream.id)
    .slice(0, 8);
  const streamCareers = careers.filter((c) => c.stream === stream.id);

  const colorMap: Record<string, string> = {
    science: "oklch(0.57 0.13 235)",
    commerce: "oklch(0.67 0.17 50)",
    arts: "oklch(0.62 0.10 185)",
    vocational: "oklch(0.81 0.15 83)",
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[85vh] overflow-y-auto"
        data-ocid="stream.dialog"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            <span className="text-4xl">{stream.icon}</span>
            <div>
              <div>{stream.name}</div>
              <div className="text-sm font-normal text-muted-foreground">
                {stream.description}
              </div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-2">
          {/* Sub Streams */}
          <div>
            <h4 className="font-semibold text-foreground mb-2">
              📚 Subject Combinations
            </h4>
            <div className="flex flex-wrap gap-2">
              {stream.subStreams.map((s) => (
                <Badge key={s} variant="secondary">
                  {s}
                </Badge>
              ))}
            </div>
          </div>

          {/* Careers */}
          {streamCareers.length > 0 && (
            <div>
              <h4 className="font-semibold text-foreground mb-3">
                💼 Career Paths
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {streamCareers.map((career) => (
                  <div
                    key={career.id}
                    className="flex items-start gap-2 p-3 bg-muted rounded-xl"
                  >
                    <span className="text-xl">{career.icon}</span>
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {career.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {career.avg_salary}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top Exams */}
          <div>
            <h4 className="font-semibold text-foreground mb-2">
              📝 Entrance Exams
            </h4>
            <div className="flex flex-wrap gap-2">
              {stream.topExams.map((exam) => (
                <Badge
                  key={exam}
                  style={{
                    background: colorMap[stream.id],
                    color:
                      stream.id === "vocational" ? "oklch(0.2 0 0)" : "white",
                  }}
                >
                  {exam}
                </Badge>
              ))}
            </div>
          </div>

          {/* Top Colleges */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">
              🏫 Top Institutions
            </h4>
            <div className="space-y-2">
              {streamInstitutions.map((inst) => (
                <div
                  key={inst.id}
                  className="flex items-center justify-between p-2 bg-muted rounded-lg"
                >
                  <div>
                    <div className="font-semibold text-sm">{inst.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {inst.city}, {inst.state}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {inst.type}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

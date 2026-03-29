import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, Crown, Loader2 } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubscribeSuccess: () => void;
}

const benefits = [
  "Full Class 11 syllabus for CBSE & ICSE",
  "Stream-wise book recommendations",
  "Exam strategies from toppers",
  "Daily study planners",
];

export default function SubscribeModal({
  open,
  onClose,
  onSubscribeSuccess,
}: Props) {
  const { login, loginStatus, identity } = useInternetIdentity();
  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleSubscribe = () => {
    // Simulate subscription success (replace with Stripe integration)
    setTimeout(() => {
      onSubscribeSuccess();
      onClose();
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md" data-ocid="subscribe.dialog">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Crown className="w-6 h-6 text-amber-500" />
            Get Premium Access
          </DialogTitle>
          <DialogDescription>
            Unlock Class 11 content for ₹999/month
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div
            className="rounded-xl p-4"
            style={{ background: "oklch(0.94 0.04 185)" }}
          >
            <ul className="space-y-2">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-2 text-sm text-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <div className="text-3xl font-extrabold text-foreground">
              ₹999
              <span className="text-base font-normal text-muted-foreground">
                /month
              </span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Cancel anytime
            </div>
          </div>

          {!isLoggedIn ? (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground text-center">
                Please login first to subscribe.
              </p>
              <Button
                className="w-full bg-primary text-white rounded-full"
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="subscribe.login_button"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : null}
                {isLoggingIn ? "Logging in..." : "Login with Internet Identity"}
              </Button>
            </div>
          ) : (
            <Button
              className="w-full bg-primary text-white rounded-full"
              onClick={handleSubscribe}
              data-ocid="subscribe.confirm_button"
            >
              Subscribe Now — ₹999/month
            </Button>
          )}

          <button
            type="button"
            className="w-full text-sm text-muted-foreground hover:text-foreground"
            onClick={onClose}
            data-ocid="subscribe.cancel_button"
          >
            Maybe later
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import { Heart } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const cafLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-footer border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Column 1: Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Choose a Stream", href: "#streams" },
                { label: "Career Paths", href: "#careers" },
                { label: "Institutions", href: "#institutions" },
                { label: "Scholarships", href: "#scholarships" },
                { label: "Student Life Guide", href: "#daily-life" },
                { label: "Premium Access", href: "#premium" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Social */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Follow Us</h4>
            <div className="flex gap-3 flex-wrap">
              {[
                { icon: SiInstagram, label: "Instagram", href: "#" },
                { icon: SiYoutube, label: "YouTube", href: "#" },
                { icon: SiFacebook, label: "Facebook", href: "#" },
                { icon: SiX, label: "X (Twitter)", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors shadow-xs"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Stay updated with career tips, exam alerts, and scholarship news.
            </p>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>📧 hello@pathfinder10.in</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 New Delhi, India</li>
            </ul>
            <div className="mt-4 p-3 bg-white rounded-xl shadow-xs border border-border">
              <p className="text-xs text-muted-foreground">
                For CBSE queries: cbse.nic.in
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                For ICSE queries: cisce.org
              </p>
            </div>
          </div>
        </div>

        {/* Made by Vivan + copyright */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-base font-bold text-foreground">
              🌟 Made with{" "}
              <Heart
                className="inline w-4 h-4 text-red-500"
                fill="currentColor"
              />{" "}
              by <span className="text-primary">Vivan</span>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Empowering Indian students since 2024
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © {year}. Built with love using{" "}
              <a
                href={cafLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

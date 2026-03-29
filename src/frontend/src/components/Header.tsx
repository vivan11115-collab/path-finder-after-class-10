import { Button } from "@/components/ui/button";
import { Crown, LogIn, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface HeaderProps {
  isSubscribed: boolean;
  onLoginSuccess: () => void;
  onSubscribeClick: () => void;
}

const navLinks = [
  { label: "Streams", href: "#streams" },
  { label: "Careers", href: "#careers" },
  { label: "Institutions", href: "#institutions" },
  { label: "Scholarships", href: "#scholarships" },
  { label: "Guidance", href: "#daily-life" },
  { label: "Premium", href: "#premium" },
];

export default function Header({
  isSubscribed,
  onSubscribeClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();

  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
      {/* Made by Vivan banner */}
      <div className="bg-primary text-white text-center py-1.5">
        <span className="text-sm font-bold tracking-widest uppercase">
          ✦ Made by Vivan ✦
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
              PF
            </div>
            <div>
              <div className="font-bold text-foreground text-base leading-tight">
                Path Finder
              </div>
              <div className="text-xs text-muted-foreground leading-tight">
                After Class 10
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {isLoggedIn && isSubscribed && (
              <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                <Crown className="w-3 h-3" /> Premium
              </span>
            )}
            {isLoggedIn && !isSubscribed && (
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:flex border-primary text-primary hover:bg-accent"
                onClick={onSubscribeClick}
                data-ocid="header.subscribe_button"
              >
                Subscribe ₹999/mo
              </Button>
            )}
            {isLoggedIn ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={clear}
                data-ocid="header.logout_button"
                className="text-muted-foreground"
              >
                <LogOut className="w-4 h-4 mr-1" /> Logout
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="header.login_button"
                className="bg-primary text-white rounded-full px-4"
              >
                <LogIn className="w-4 h-4 mr-1" />
                {isLoggingIn ? "Logging in..." : "Register / Login"}
              </Button>
            )}
            <button
              type="button"
              className="md:hidden p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="md:hidden py-3 border-t border-border"
            data-ocid="header.mobile_menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2 px-1 text-sm text-muted-foreground hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

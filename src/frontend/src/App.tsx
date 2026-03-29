import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { toast } from "sonner";
import AdminDashboard from "./components/AdminDashboard";
import CareersSection from "./components/CareersSection";
import DailyLifeSection from "./components/DailyLifeSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import InstitutionsSection from "./components/InstitutionsSection";
import PremiumBanner from "./components/PremiumBanner";
import PremiumContent from "./components/PremiumContent";
import SchemesSection from "./components/SchemesSection";
import ScholarshipsSection from "./components/ScholarshipsSection";
import StreamsSection from "./components/StreamsSection";
import SubscribeModal from "./components/SubscribeModal";
import VocationalSection from "./components/VocationalSection";
import { useInternetIdentity } from "./hooks/useInternetIdentity";

export default function App() {
  const { identity } = useInternetIdentity();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);

  // Simulate admin: principal starts with 'admin' or first identity
  const isAdmin =
    !!identity && identity.getPrincipal().toString().startsWith("2vxsx");

  const handleSubscribeSuccess = () => {
    setIsSubscribed(true);
    toast.success(
      "🎉 Welcome to Premium! You now have access to Class 11 content.",
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />

      <Header
        isSubscribed={isSubscribed}
        onLoginSuccess={() => {}}
        onSubscribeClick={() => setShowSubscribeModal(true)}
      />

      <main>
        <Hero />
        <StreamsSection />
        <CareersSection />
        <InstitutionsSection />
        <ScholarshipsSection />
        <SchemesSection />
        <VocationalSection />
        <DailyLifeSection />
        <PremiumBanner
          isSubscribed={isSubscribed}
          onSubscribeClick={() => setShowSubscribeModal(true)}
        />
        {isSubscribed && <PremiumContent />}
        {isAdmin && <AdminDashboard />}
      </main>

      <Footer />

      <SubscribeModal
        open={showSubscribeModal}
        onClose={() => setShowSubscribeModal(false)}
        onSubscribeSuccess={handleSubscribeSuccess}
      />
    </div>
  );
}

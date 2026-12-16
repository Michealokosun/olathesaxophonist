"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";
import AvailabilitySection from "@/features/home/components/availability-section";
import BookingPolicyModal from "@/features/home/components/booking-policy-modal";
import HeroSection from "@/features/home/components/hero-section";
import IntroScreen from "@/features/home/components/intro-screen";
import OffersSection from "@/features/home/components/offers-section";
import SocialMediaSection from "@/features/home/components/social-media-section";
import VideoShowcaseSection from "@/features/home/components/video-showcase-section";
import Loading from "./components/loadinani";

export default function HomePage() {
  const [intro, setIntro] = useState(false);
  const [heroReady, setHeroReady] = useState(true);
  const [policyOpen, setPolicyOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("ola_intro_seen")) {
        return;
      }
      window.sessionStorage.setItem("ola_intro_seen", "1");
    } catch {
      return;
    }

    setIntro(true);
    setHeroReady(false);
    const timer = window.setTimeout(() => setIntro(false), 4500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <BookingPolicyModal
        open={policyOpen}
        onClose={() => setPolicyOpen(false)}
      />
      <AnimatePresence onExitComplete={() => setHeroReady(true)}>
        {intro && <Loading />}
      </AnimatePresence>
      <SiteHeader />
      <main>
        <HeroSection ready={heroReady} />
        <VideoShowcaseSection />
        <OffersSection />
        <SocialMediaSection />
        <AvailabilitySection />
      </main>
      <SiteFooter onOpenPolicy={() => setPolicyOpen(true)} />
    </>
  );
}

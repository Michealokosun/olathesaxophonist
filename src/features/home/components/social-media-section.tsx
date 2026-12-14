"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
const insta = "/instagram logo social media instagram_3572487.png"
const whatsap = "/—Pngtree—whatsapp social media icon whatsapp_3572477(1).png"
const tik = "/black-circle-features-white-musical-note-symbol-popular-social-media-app-icon.png"

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MessageCircle,
  Music2,
  type LucideIcon,
} from "lucide-react";
import {
  instagram,
  tiktok,
  whatsapp,
} from "@/features/home/data";
import { scrollReveal } from "@/features/home/scroll-reveal";
const profiles: {
  platform: string;
  handle: string;
  description: string;
  href: string;
  action: string;
  tone: string;
  Icon: LucideIcon;
  image:string
}[] = [
  {
    platform: "WhatsApp",
    handle: "Ola the Saxophonist",
    description: "For bookings, questions, and event enquiries.",
    href: `${whatsapp}?text=${encodeURIComponent("Hello Ola, I’d like to know more about your saxophone performances.")}`,
    action: "START A CHAT",
    tone: "whatsapp",
    Icon: MessageCircle,
    image: whatsap
  },
  {
    platform: "TikTok",
    handle: "@olathe_saxophonist",
    description: "Live performances, music, and moments from the room.",
    href: tiktok,
    action: "FOLLOW ON TIKTOK",
    tone: "tiktok",
    Icon: Music2,
    image: tik
  },
  {
    platform: "Instagram",
    handle: "@micheal_ola1",
    description: "A closer look at the music and the moments.",
    href: instagram,
    action: "FOLLOW ON INSTAGRAM",
    tone: "instagram",
    Icon: Instagram,
    image: insta
  },
];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 56 : -56,
  }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -56 : 56,
  }),
};

export default function SocialMediaSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeProfile = profiles[activeIndex];

  const showProfile = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const showPrevious = () => {
    setDirection(-1);
    setActiveIndex((index) => (index - 1 + profiles.length) % profiles.length);
  };

  const showNext = () => {
    setDirection(1);
    setActiveIndex((index) => (index + 1) % profiles.length);
  };

  useEffect(() => {
    if (paused || reduceMotion) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % profiles.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <section className="social-section section" id="social">
      <motion.div className="section-kicker" {...scrollReveal}>
        03 — STAY CONNECTED
      </motion.div>
      <motion.div className="social-section-heading" {...scrollReveal}>
        <h2>
          Let’s stay
          <br />
          <em>connected.</em>
        </h2>
        <p>Follow the music, or get in touch about your next event.</p>
      </motion.div>

      <div className="social-desktop-grid">
        {profiles.map((profile) => (
          <motion.a
            key={profile.platform}
            href={profile.href}
            target="_blank"
            rel="noreferrer"
            className="social-grid-card"
            {...scrollReveal}
          >
            <div>
              <div className="social-grid-icon">
                <profile.Icon size={20} />
              </div>
              <h3>{profile.platform}</h3>
              <div className="social-grid-handle">{profile.handle}</div>
              <p>{profile.description}</p>
            </div>
            <span className="social-grid-cta">
              {profile.action} <ArrowUpRight size={15} />
            </span>
          </motion.a>
        ))}
      </div>

      <div
        className="social-carousel"
        role="region"
        aria-label="Social media profiles"
        aria-roledescription="carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setPaused(false);
          }
        }}
      >
        <div className="social-carousel-stage">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.article
              key={activeProfile.platform}
              className={`social-profile-card social-profile-${activeProfile.tone}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              dragMomentum={false}
              onDragStart={() => setPaused(true)}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) showNext();
                else if (info.offset.x > 70) showPrevious();
                setPaused(false);
              }}
              aria-label={`${activeProfile.platform} profile`}
            >
              <div className="social-profile-cover">
                <span className="social-profile-platform">
                  <activeProfile.Icon size={17} />
                  {activeProfile.platform}
                </span>
                <span className="social-profile-cover-mark" aria-hidden="true">
                  <Image
                    src={activeProfile.image}
                    alt={`${activeProfile.platform} profile`}
                    width={150}
                    height={150}
                  />
                </span>
              </div>
              <div className="social-profile-content">
                <img
                  className="social-profile-avatar"
                  src="/michael-ola-hero.webp"
                  alt="Michael Ola"
                />
                <div className="social-profile-identity">
                  <h3>Michael Ola</h3>
                  <span>{activeProfile.handle}</span>
                </div>
                <p>{activeProfile.description}</p>
                <a
                  className="social-profile-link"
                  href={activeProfile.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {activeProfile.action} <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="social-carousel-controls" aria-label="Carousel controls">
          <button
            className="social-carousel-arrow"
            type="button"
            onClick={showPrevious}
            aria-label="Previous social profile"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="social-carousel-indicators" aria-label="Choose a profile">
            {profiles.map((profile, index) => (
              <button
                key={profile.platform}
                type="button"
                className={index === activeIndex ? "active" : ""}
                onClick={() => showProfile(index)}
                aria-label={`Show ${profile.platform} profile`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
          <button
            className="social-carousel-arrow"
            type="button"
            onClick={showNext}
            aria-label="Next social profile"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

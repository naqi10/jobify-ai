
"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroSection = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Track scroll progress across entire page
  const { scrollY } = useScroll();

  // 🎯 Define tighter ranges for hero responsiveness
  // Start animating almost immediately after entering the viewport
  const opacity = useTransform(scrollY, [0, 150], [0, 1]);

  // Stronger tilt — up to 25 degrees instead of 12
  const rotateX = useTransform(scrollY, [0, 400], ["0deg", "25deg"]);

  // Rounded corners start forming earlier and get more pronounced
  const borderRadius = useTransform(scrollY, [0, 300], ["0px", "80px"]);

  // Gentle upward movement
  const translateY = useTransform(scrollY, [0, 400], ["0px", "-120px"]);

  // Slight zoom-in effect
  const scale = useTransform(scrollY, [0, 300], [1, 1.15]);

  return (
    <section className="w-full pt-36 md:pt-48 pb-10 overflow-hidden">
      <div className="space-y-6 text-center">
        {/* Headings */}
        <div className="space-y-6 mx-auto">
          <h1 className="text-5xl font-bold md:text-6xl lg:text-7xl xl:text-8xl gradient-title animate-gradient">
            Your Smart AI Guide
            <br />
             to Career Growth
          </h1>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
            Advance your career with personalized guidance, interview prep, and
            AI-powered tools for job success.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-center space-x-4">
          <Link href="/sign-in">
            <Button size="lg" className="px-8">
              Get Started
            </Button>
          </Link>
          <Link href="https://www.linkedin.com/in/ali-naqi-69688a244/">
            <Button size="lg" variant="outline" className="px-8">
              Watch Demo
            </Button>
          </Link>
        </div>

        {/* 🎬 Scroll-reactive video */}
        {isClient && (
          <motion.div
  style={{
    opacity,
    scale,
    rotateX,
    y: translateY,
    borderRadius,
    transformPerspective: 1000,
    transformOrigin: "center center",
  }}
  transition={{ type: "spring", stiffness: 80, damping: 20 }}
  className="mt-10 flex justify-center"
>
  <img
    src="/banner.jpeg"
    alt="Jobify AI preview"
    className="shadow-2xl border mx-auto w-full max-w-[900px] h-auto object-cover rounded-2xl"
  />
</motion.div>

        )}
      </div>
    </section>
  );
};

export default HeroSection;

"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { TURBO_TRACE_DEFAULT_MEMORY_LIMIT } from "next/dist/shared/lib/constants";
import React from "react";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  useGSAP(() => {

    const titleSplit = SplitText.create(".hero-title", {
      type: "chars",
    });

    const tl = gsap.timeline({
      delay: 1,
    });

    tl
    .to(".hero-content", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    })
    .to(".hero-text-scroll",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      },
      "-=0.5"
    )
    .from(titleSplit.chars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "power1.out",
    }, "-=0.5")

    const heroTl = gsap.timeline({
      paused: true,
      scrollTrigger: {
        trigger: ".hero-container",
        start: "1% top",
        end: "bottom top",
        scrub: true,
        // markers: true,
      },
    });

    heroTl.to(".hero-container", {
      yPercent: 30,
      rotate: 7,
      scale: 0.9,
      ease: "power1.inOut",
      paused: false,
    })
  });

  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        <img
          src={"/images/hero-img.png"}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-100 md:scale-150"
        />

        <div className="hero-content opacity-0">
          <div className="overflow-hidden">
            <h1 className="hero-title">Freaking Delicious</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Protein + Cafeine</h1>
            </div>
          </div>

          <h2>The ultimate performance blend to fuel your body and mind.</h2>
          <div className="hero-button">
            <p>click here</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

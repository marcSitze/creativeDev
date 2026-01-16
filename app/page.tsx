"use client";
import { useGSAP } from "@gsap/react";
import FlavorSections from "./components/FlavorSections";
import HeroSection from "./components/HeroSection";
import MessageSection from "./components/MessageSection";
import { ScrollSmoother } from "gsap/all";
import gsap from "gsap";
import NutritionSection from "./components/NutritionSection";
import BenefitSection from "./components/BenefitSection";

gsap.registerPlugin(ScrollSmoother);

export default function Home() {

  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    })
  })

  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <MessageSection />
          <FlavorSections />
          <NutritionSection />
          <BenefitSection />
        </div>
      </div>
      <div
        className="dvh border rounded-4xl border-red-500"
        style={{ height: "200vh" }}
      ></div>
    </>
  );
}

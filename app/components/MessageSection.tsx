"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import React from "react";

gsap.registerPlugin(ScrollTrigger);

const MessageSection = () => {
  useGSAP(() => {
    const firstMsgSplit = SplitText.create(".message-content h1", {
      type: "words"
    })

    const secMsgSplit = SplitText.create(".second-message", {
      type: "words"
    })

    const paragraghSplit = SplitText.create(".message-content p", {
      type: "words, lines",
      linesClass: "paragraph-line"
    })

    gsap.to(firstMsgSplit.words, {
      color: "#faeade",
      stagger: 1,
      ease: "power1.in",
      scrollTrigger: {
        trigger: ".message-content",
        start: "top center",
        end: "30% center",
        scrub: true,
      }
    })

    gsap.to(secMsgSplit.words, {
      color: "#faeade",
      stagger: 1,
      ease: "power1.in",
      scrollTrigger: {
        trigger: ".second-message",
        start: "top center",
        end: "bottom center",
        scrub: true,
      }
    })

    const revealTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".msg-text-scroll"
      }
    })

    revealTl.to(".msg-text-scroll", {
      clipPath: "polygon(0 0, 0 100%, 100% 100%, 100% 0)",
      ease: "power1.out",
      start: "top center",
      markers: true,
    })

    const paraTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".message-content p",
        start: "top 80%",
      }
    })

    paraTl.from(paragraghSplit.words, {
      yPercent: 300,
      stagger: 0.01,
      rotate: 3,
      duration: 1,
      ease: "power1.out",
    })

  });

  return (
    <section className="message-content">
      <div className="container flex-center mx-auto py-28 relative">
        <div className="w-full h-full">
          <div className="msg-wrapper">
            <h1 className="first-message">Stir up your fearless past and</h1>

            <div style={{
              clipPath: "polygon(0 0, 0 100%, 0% 100%, 0% 0%)"
            }} className="msg-text-scroll">
              <div className="bg-light-brown md:pb-5 pb-3 px-5">
                <h2 className="text-red-brown">Fuel Up</h2>
              </div>
            </div>

            <h1 className="second-message">
              Your future with every gulp of perfect protein
            </h1>
          </div>

          <div className="flex-center md:mt-20 mt-10">
            <div className="max-w-md px-10 flex-center overflow-hidden">
              <p>
                Our protein blend is designed to provide sustained energy and
                focus, making it the perfect companion for your active
                lifestyle. Whether you're hitting the gym, powering through a
                busy workday, or embarking on an outdoor adventure, our protein
                + caffeine formula will help you stay energized and alert.
                Experience the difference of a protein shake that not only fuels
                your body but also sharpens your mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;

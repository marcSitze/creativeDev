import React from "react";
import ClipPathTitle from "./ClipPathTitle";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import VideoPinSection from "./VideoPinSection";

const BenefitSection = () => {
  useGSAP(() => {
    const revealTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".benefit-section",
        start: "top 60%",
        end: "top top",
        scrub: 1.5,
        // markers: true,
      },
    });

    revealTl
      .to(".benefit-section .first-title", {
        opacity: 1,
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .second-title", {
        opacity: 1,
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .third-title", {
        opacity: 1,
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .fourth-title", {
        opacity: 1,
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      });
  });

  return (
    <section className="benefit-section">
      <div className="container mx-auto pt-20">
        <div className="col-center">
          <p>
            Unlock the advantages of our product: <br />
            Explore key benefits that enhance your experience
          </p>

          <div className="mt-20 col-center">
            <ClipPathTitle
              title="Shelf Stable"
              color="#faeade"
              bg="#c88e64"
              className="first-title opacity-0"
              borderColor="#222123"
            />
            <ClipPathTitle
              title="Protein + Cafeine"
              color="#222123"
              bg="#faeade"
              className="second-title opacity-0"
              borderColor="#222123"
            />
            <ClipPathTitle
              title="Infinitely recyclable"
              color="#faeade"
              bg="#7F3B2D"
              className="third-title opacity-0"
              borderColor="#222123"
            />
            <ClipPathTitle
              title="Lactose Free"
              color="#2E2D2F"
              bg="#FED775"
              className="fourth-title opacity-0"
              borderColor="#222123"
            />
          </div>

          <div className="md:mt-0 mt-10">
            <p>And much more ...</p>
          </div>
        </div>
      </div>

      <div>
        <VideoPinSection />
      </div>
    </section>
  );
};

export default BenefitSection;

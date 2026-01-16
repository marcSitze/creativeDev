import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React from "react";

gsap.registerPlugin(ScrollTrigger);
const VideoPinSection = () => {
  useGSAP(() => {
    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".vd-pin-section",
        start: "-15% top",
        end: "200% top",
        scrub: 1.5,
        // markers: true,
        pin: true,
      },
    });

    pinTl.to(".video-box", {
      clipPath: "circle(100% at 50% 50%)",
    })
  });

  return (
    <section className="vd-pin-section">
      <div style={{ clipPath: "circle(6% at 50% 50%)"}} className="size-full video-box">
        <video
          className="size-full object-cover"
          src="/videos/pin-video.mp4"
          autoPlay
          playsInline
          muted
          loop
        ></video>

        <div className="abs-center md:scale-100 scale-200">
          <img src="/images/circle-text.svg" alt="" className="spin-circle" />
          <div className="play-btn">
            <img
              src="/images/play.svg"
              alt="play icon"
              className="size-[3vw] ml-[.5vw]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPinSection;

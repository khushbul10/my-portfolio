// src/components/About/About.jsx
import React, { useEffect } from "react";
import profile from "../../assets/profile.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

export default function About() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Split text into characters
    const split = new SplitType("#aboutText", { type: "chars" });

    gsap.to(split.chars, {
      color: "white", // final color
      stagger: 1, // delay between letters
      ease: "none",
      scrollTrigger: {
        trigger: ".about-parent",
        start: "top 20%", // when 80% in view
        end: "bottom center",
        scrub: true,
        markers: false, // turn on for debugging
      },
    });
  }, []);

  return (
    <section
      id="about"
      className="py-20 text-white relative overflow-hidden about-parent"
    >
      {/* Background glow */}
      {/* <div className="absolute -top-32 left-0 w-[300px] h-[300px] bg-purple-600/30 rounded-full blur-[180px]"></div> */}
      {/* <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[180px]"></div> */}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 w-full md:gap-10 items-center">
          {/* Image */}
          <div className="w-full ">
            <div className="relative w-60 h-60 mx-auto mt-10 md:mt-0 overflow-hidden ">
              <img
                src={profile}
                alt="About"
                className="border-4 rounded-3xl border-purple-500 w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Animated text */}
          <p
            id="aboutText"
            className="text-gray-700 col-span-3 w-full text-xl text-justify font-medium"
          >
            I’m Khushbul Alam, a frontend developer passionate about creating visually stunning, responsive, and user-friendly web applications. With a strong foundation in React, Tailwind CSS, and modern animation libraries, I blend creativity with clean code to deliver immersive digital experiences. I believe every detail matters — from smooth transitions to intuitive layouts — and I’m committed to building web solutions that make an impact.
          </p>
        </div>
      </div>
    </section>
  );
}

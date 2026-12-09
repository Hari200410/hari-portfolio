"use client";

import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#030712] text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <p className="text-cyan-400 text-xl mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl font-extrabold mb-6">
            Hariprasath <span className="text-cyan-400">S</span>
          </h1>

          <div className="text-3xl font-semibold h-20 text-gray-300">

            <TypeAnimation
              sequence={[
                "Embedded Systems Engineer",
                2000,
                "Robotics Developer",
                2000,
                "AI & IoT Enthusiast",
                2000,
                "Drone Technology Explorer",
                2000,
                "VLSI Learner",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />

          </div>

          <p className="mt-8 text-gray-400 leading-8 text-lg">
            Passionate Electronics and Communication Engineer
            interested in Embedded Systems, Robotics, Artificial
            Intelligence, IoT, Drone Technology and VLSI.
            I enjoy designing intelligent hardware solutions
            that solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="https://drive.google.com/file/d/1EaEsiuq4glfnSnFX9CfqE7dumQ_qFobA/view"
              target="_blank"
              className="bg-cyan-500 hover:bg-cyan-600 px-7 py-4 rounded-lg flex items-center gap-3 transition"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="#projects"
              className="border border-cyan-500 px-7 py-4 rounded-lg hover:bg-cyan-500 transition"
            >
              View Projects
            </a>

          </div>

          <div className="flex gap-6 mt-10">

            <a
              href="https://www.linkedin.com/in/hariprasath-s-b87a90290"
              target="_blank"
            >
              <FaLinkedin
                size={32}
                className="hover:text-cyan-400 transition"
              />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
            >
              <FaGithub
                size={32}
                className="hover:text-cyan-400 transition"
              />
            </a>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-cyan-500 blur-3xl opacity-30"></div>

            <Image
              src="/images/profile.png"
              alt="Hariprasath"
              width={400}
              height={400}
              className="rounded-full border-4 border-cyan-400 shadow-[0_0_40px_#22d3ee] relative"
            />

          </div>

        </div>

      </div>
    </section>
  );
}
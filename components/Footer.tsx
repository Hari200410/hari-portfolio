import {
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-cyan-500/20 text-white">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Left */}

          <div>

            <h2 className="text-3xl font-bold text-cyan-400">
              Hariprasath S
            </h2>

            <p className="mt-5 text-gray-400 leading-8">
              Embedded Systems Engineer passionate about Robotics,
              Artificial Intelligence, IoT, Drone Technology
              and VLSI.
            </p>

          </div>

          {/* Center */}

          <div>

            <h2 className="text-2xl font-semibold mb-6">
              Quick Links
            </h2>

            <div className="flex flex-col gap-3">

              <a href="#home">Home</a>

              <a href="#about">About</a>

              <a href="#skills">Skills</a>

              <a href="#projects">Projects</a>

              <a href="#experience">Experience</a>

              <a href="#contact">Contact</a>

            </div>

          </div>

          {/* Right */}

          <div>

            <h2 className="text-2xl font-semibold mb-6">
              Contact
            </h2>

            <div className="space-y-4">

              <div className="flex items-center gap-3">

                <FaEnvelope />

                <span>
                  shariprasath710@gmail.com
                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaPhoneAlt />

                <span>
                  +91 73731 93433
                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaMapMarkerAlt />

                <span>
                  Erode, Tamil Nadu
                </span>

              </div>

              <a
                href="https://www.linkedin.com/in/hariprasath-s-b87a90290"
                target="_blank"
                className="flex items-center gap-3 hover:text-cyan-400"
              >

                <FaLinkedin />

                LinkedIn

              </a>

            </div>

          </div>

        </div>

        <div className="border-t border-cyan-500/20 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400">

            © 2026 Hariprasath S

            All Rights Reserved.

          </p>

          <a
            href="#home"
            className="mt-5 md:mt-0 bg-cyan-500 p-4 rounded-full hover:bg-cyan-600 transition"
          >

            <FaArrowUp />

          </a>

        </div>

      </div>

    </footer>
  );
}
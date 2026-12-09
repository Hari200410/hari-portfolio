import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaDownload,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#050816] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-cyan-400">
            Contact Me
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Let's build innovative Embedded Systems together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT SIDE */}

          <div className="bg-[#101827] rounded-2xl p-8 shadow-xl border border-cyan-500/20">

            <h3 className="text-3xl font-bold mb-8">
              Get In Touch
            </h3>

            {/* Email */}

            <div className="flex items-center gap-5 mb-8">

              <div className="bg-cyan-500 p-4 rounded-full">
                <FaEnvelope size={20} />
              </div>

              <div>
                <p className="text-gray-400">Email</p>

                <a
                  href="mailto:shariprasath710@gmail.com"
                  className="hover:text-cyan-400 transition"
                >
                  shariprasath710@gmail.com
                </a>
              </div>

            </div>

            {/* Phone */}

            <div className="flex items-center gap-5 mb-8">

              <div className="bg-cyan-500 p-4 rounded-full">
                <FaPhoneAlt size={20} />
              </div>

              <div>
                <p className="text-gray-400">Phone</p>

                <a
                  href="tel:+917373193433"
                  className="hover:text-cyan-400 transition"
                >
                  +91 73731 93433
                </a>
              </div>

            </div>

            {/* Location */}

            <div className="flex items-center gap-5 mb-8">

              <div className="bg-cyan-500 p-4 rounded-full">
                <FaMapMarkerAlt size={20} />
              </div>

              <div>
                <p className="text-gray-400">Location</p>

                <p>Erode, Tamil Nadu, India</p>
              </div>

            </div>

            {/* LinkedIn */}

            <div className="flex items-center gap-5 mb-8">

              <div className="bg-cyan-500 p-4 rounded-full">
                <FaLinkedin size={20} />
              </div>

              <div>
                <p className="text-gray-400">LinkedIn</p>

                <a
                  href="https://www.linkedin.com/in/hariprasath-s-b87a90290/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition"
                >
                  linkedin.com/in/hariprasath-s-b87a90290
                </a>
              </div>

            </div>

            {/* Resume */}

            <a
              href="https://drive.google.com/file/d/1EaEsiuq4glfnSnFX9CfqE7dumQ_qFobA/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition"
            >
              <FaDownload />
              Download Resume
            </a>

          </div>

          {/* RIGHT SIDE */}

          <div className="bg-[#101827] rounded-2xl p-8 shadow-xl border border-cyan-500/20">

            <h3 className="text-3xl font-bold mb-8">
              Let's Connect
            </h3>

            <p className="text-gray-300 leading-8 mb-8">
              I'm passionate about building intelligent hardware
              solutions using Embedded Systems, Robotics,
              Artificial Intelligence, IoT, Drone Technology,
              and VLSI.

              <br /><br />

              I'm currently looking for internships,
              graduate engineering roles, research collaborations,
              and exciting opportunities in the electronics industry.
            </p>

            <a
              href="mailto:shariprasath710@gmail.com"
              className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition"
            >
              <FaPaperPlane />
              Send Email
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
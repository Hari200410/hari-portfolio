export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#0b1020] text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <div className="flex justify-center">

          <img
            src="/images/profile.png"
            alt="Hariprasath"
            className="w-80 h-80 rounded-full border-4 border-cyan-400 object-cover shadow-[0_0_40px_#06b6d4]"
          />

        </div>

        {/* Right */}

        <div>

          <h2 className="text-5xl font-bold mb-6 text-cyan-400">
            About Me
          </h2>

          <p className="text-gray-300 text-lg leading-9">

            I am <span className="text-white font-semibold">
            Hariprasath S
            </span>, an Electronics and Communication Engineering graduate
            passionate about Embedded Systems, Robotics, Artificial Intelligence,
            IoT, Drone Technology, and recently VLSI.

            <br /><br />

            I enjoy designing intelligent electronic systems that combine hardware
            and software to solve real-world problems. My experience includes
            developing autonomous robots, AI-based plastic waste classification,
            drone technology, and embedded IoT applications.

          </p>

        </div>

      </div>
    </section>
  );
}
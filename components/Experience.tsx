const timeline = [
  {
    year: "2024",
    title: "Started Electronics Projects",
    description:
      "Began working on embedded systems and Arduino-based hardware projects.",
  },
  {
    year: "2025",
    title: "Arduino & Embedded Systems Internship",
    description:
      "Completed internships focused on Arduino programming, embedded systems, and IoT applications.",
  },
  {
    year: "2025",
    title: "Project Expo - 2nd Prize",
    description:
      "Won Second Prize for an innovative electronics project at the college project expo.",
  },
  {
    year: "2025",
    title: "Drone Development",
    description:
      "Designed, assembled and tested a quadcopter drone using flight controllers and BLDC motors.",
  },
  {
    year: "2026",
    title: "AI Plastic Waste Segregation",
    description:
      "Built an AI-based smart waste segregation system using ESP32-CAM and Computer Vision.",
  },
  {
    year: "Now",
    title: "Seeking Embedded Engineer Opportunities",
    description:
      "Preparing for opportunities in Embedded Systems, Robotics, AI, IoT and VLSI.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#101827] text-white py-24"
    >
      <div className="max-w-5xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-20">
          My Journey
        </h2>

        <div className="relative border-l-4 border-cyan-500 ml-6">

          {timeline.map((item, index) => (

            <div key={index} className="mb-16 ml-10">

              <div className="absolute -left-4 w-8 h-8 rounded-full bg-cyan-400 border-4 border-white"></div>

              <h3 className="text-cyan-400 font-semibold text-lg">
                {item.year}
              </h3>

              <h2 className="text-2xl font-bold mt-2">
                {item.title}
              </h2>

              <p className="text-gray-300 mt-3 leading-7">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
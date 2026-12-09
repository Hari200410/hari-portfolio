const achievements = [
  {
    icon: "🏆",
    title: "Project Expo - Second Prize",
    subtitle: "Won Second Prize for an innovative electronics project.",
  },
  {
    icon: "📜",
    title: "Python Diploma",
    subtitle: "Completed Python programming certification.",
  },
  {
    icon: "🤖",
    title: "Embedded Systems Internship",
    subtitle: "Completed internship focused on Embedded Systems and IoT.",
  },
  {
    icon: "⚡",
    title: "IEEE PCB Workshop",
    subtitle: "Hands-on workshop on PCB Design and Fabrication.",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-[#0b1020] text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Achievements & Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {achievements.map((item, index) => (

            <div
              key={index}
              className="bg-[#151d33] rounded-xl p-8 border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_30px_#06b6d4] transition duration-300"
            >

              <div className="text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {item.subtitle}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
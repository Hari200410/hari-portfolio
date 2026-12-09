export default function Skills() {
  const skills = [
    { name: "Embedded Systems", level: "Advanced" },
    { name: "IoT", level: "Advanced" },
    { name: "Robotics", level: "Advanced" },
    { name: "Artificial Intelligence", level: "Intermediate" },
    { name: "Drone Technology", level: "Intermediate" },
    { name: "VLSI", level: "Learning" },
    { name: "Python", level: "Advanced" },
    { name: "C / C++", level: "Advanced" },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Advanced":
        return "bg-green-500";
      case "Intermediate":
        return "bg-yellow-500";
      case "Learning":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <section
      id="skills"
      className="min-h-screen bg-[#101827] text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-14">
          Technical Expertise
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#182235] rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">
                {skill.name}
              </h3>

              <span
                className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getLevelColor(
                  skill.level
                )}`}
              >
                {skill.level}
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
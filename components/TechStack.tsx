export default function TechStack() {
  const categories = [
    {
      title: "Embedded Systems",
      technologies: [
        "ESP32",
        "STM32",
        "Arduino",
        "Raspberry Pi",
        "Embedded C",
      ],
    },
    {
      title: "Programming",
      technologies: [
        "C",
        "C++",
        "Python",
        "Java",
        "MATLAB",
      ],
    },
    {
      title: "AI & Computer Vision",
      technologies: [
        "YOLOv8",
        "OpenCV",
        "TensorFlow",
        "Keras",
        "Machine Learning",
      ],
    },
    {
      title: "IoT & Robotics",
      technologies: [
        "MQTT",
        "Firebase",
        "Sensors",
        "Servo Motors",
        "Automation",
      ],
    },
    {
      title: "Electronics",
      technologies: [
        "VLSI",
        "PCB Design",
        "Circuit Design",
        "Digital Electronics",
        "Analog Electronics",
      ],
    },
    {
      title: "Development Tools",
      technologies: [
        "VS Code",
        "Git",
        "Arduino IDE",
        "Proteus",
        "Linux",
      ],
    },
  ];

  return (
    <section
      id="tech"
      className="min-h-screen bg-[#0b1120] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center mb-4">
          Technology Stack
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Technologies and tools I use to build Embedded, IoT and AI solutions.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {categories.map((category, index) => (

            <div
              key={index}
              className="bg-[#111827] border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition duration-300"
            >

              <h3 className="text-2xl font-bold text-cyan-400 mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.technologies.map((tech, i) => (

                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500 text-cyan-300 text-sm"
                  >
                    {tech}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
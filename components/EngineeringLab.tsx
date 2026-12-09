export default function EngineeringLab() {
  const labItems = [
    {
      title: "Embedded Systems",
      description:
        "Built real-time embedded applications using ESP32, Arduino and STM32 development boards.",
      icon: "⚙️",
    },
    {
      title: "Internet of Things",
      description:
        "Designed IoT projects with sensors, Wi-Fi communication and cloud integration.",
      icon: "📡",
    },
    {
      title: "Artificial Intelligence",
      description:
        "Implemented computer vision applications using YOLOv8, OpenCV and TensorFlow.",
      icon: "🧠",
    },
    {
      title: "Robotics",
      description:
        "Worked with servo motors, motor drivers, robotic movement and automation systems.",
      icon: "🤖",
    },
    {
      title: "Electronics",
      description:
        "Designed and tested electronic circuits involving sensors, relays and power modules.",
      icon: "🔌",
    },
    {
      title: "Development Tools",
      description:
        "Experienced with VS Code, Arduino IDE, Git, Proteus and Linux environment.",
      icon: "💻",
    },
  ];

  return (
    <section
      id="lab"
      className="min-h-screen bg-[#0f172a] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-4">
          Engineering Lab
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Hands-on experience with Embedded Systems, AI, IoT and Electronics.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {labItems.map((item, index) => (

            <div
              key={index}
              className="bg-[#111827] rounded-2xl border border-cyan-500/20 p-8 hover:scale-105 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition duration-300"
            >

              <div className="text-5xl mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                {item.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
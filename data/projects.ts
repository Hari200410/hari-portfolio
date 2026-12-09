export const projects = [
  {
    id: 1,
    title: "Human Following Robot",

    image: "/images/projects/robot.jpg",

    technologies: [
      "Arduino Uno",
      "Embedded C",
      "L298N",
      "IR Sensor",
      "Ultrasonic Sensor",
      "DC Motors",
      "Robotics"
    ],

    problem:
      "Conventional mobile robots require continuous manual control, making them less efficient in dynamic environments.",

    solution:
      "Designed and developed an autonomous human-following robot capable of detecting and tracking a person while avoiding nearby obstacles using ultrasonic and IR sensors.",

    features: [
      "Human tracking",
      "Obstacle avoidance",
      "Autonomous navigation",
      "Real-time movement"
    ]
  },

  {
    id: 2,

    title: "Autonomous Drone",

    image: "/images/projects/drone.jpg",

    technologies: [
      "Flight Controller",
      "Brushless Motor",
      "ESC",
      "Li-Po Battery",
      "FlySky",
      "Drone Technology"
    ],

    problem:
      "Manual inspection of large areas is time-consuming and expensive.",

    solution:
      "Built and configured a quadcopter drone capable of stable flight for surveillance, inspection and aerial monitoring applications.",

    features: [
      "Stable flight",
      "Wireless control",
      "Aerial monitoring",
      "FPV ready"
    ]
  },

  {
    id: 3,

    title: "CNN Based Plastic Waste Classification",

    image: "/images/projects/plastic.jpg",

    technologies: [
      "ESP32-CAM",
      "Python",
      "YOLO",
      "CNN",
      "OpenCV",
      "Servo Motor",
      "Artificial Intelligence"
    ],

    problem:
      "Manual segregation of plastic waste is slow, inefficient and error-prone.",

    solution:
      "Developed an AI-powered embedded system that detects plastic waste using YOLO and classifies it using CNN before automatically sorting the waste using a servo mechanism.",

    features: [
      "YOLO Detection",
      "CNN Classification",
      "Automatic Sorting",
      "ESP32 Integration"
    ]
  },

  {
    id: 4,

    title: "Train Track Crack Detection",

    image: "/images/projects/train.jpg",

    technologies: [
      "Arduino",
      "GPS",
      "GSM",
      "IR Sensor",
      "Proteus"
    ],

    problem:
      "Undetected railway track cracks may lead to serious accidents.",

    solution:
      "Designed a railway monitoring prototype capable of detecting cracks and sending GPS coordinates through GSM for faster maintenance response.",

    features: [
      "GPS Tracking",
      "SMS Alert",
      "Crack Detection",
      "Railway Safety"
    ]
  }
];
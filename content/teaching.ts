/**
 * Teaching content. Module *leadership* is deliberately not claimed anywhere —
 * see CONTENT_REVIEW.md before adding "Module Leader" to any entry.
 */
export const teachingPhilosophy = {
  quote:
    "I connect robotics and AI theory with programming, simulation and hands-on experimentation, helping students understand both the mathematical principles and their implementation in real systems.",
  principles: [
    {
      title: "Theory you can run",
      text: "Every equation on a slide should have a counterpart students can execute — a kinematics derivation becomes a ROS 2 node, a loss function becomes a training curve they can break and fix.",
    },
    {
      title: "Simulation before hardware",
      text: "Students build confidence in RViz, PyBullet or a dry-run mode first, then move to real equipment knowing what the robot should do and how to stop it.",
    },
    {
      title: "Feedback that moves work forward",
      text: "Assessment is most useful when it tells a student what to try next. I favour short, specific feedback on code and design decisions over generic marks.",
    },
  ],
};

export interface TeachingArea {
  title: string;
  context: string;
  level?: string;
  topics?: string[];
}

export const currentTeaching: TeachingArea[] = [
  {
    title: "Human–Robot Interaction",
    context: "RO603 · Lectures and labs",
    topics: ["Plan a robot arm’s path and test how it responds to gestures or speech.", "Measure response time and task success in simulation."],
  },
  {
    title: "Enterprise Networking",
    context: "EO601 · Practical labs",
    topics: ["Write Python scripts to query APIs and process network data.", "Explore automation, virtualisation and software-defined networking."],
  },
  {
    title: "Cyber Security",
    context: "XE774 · Guest teaching",
    topics: ["Examine common threats and discuss how to recognise suspicious behaviour."],
  },
  {
    title: "ROS 2 Bootcamp",
    context: "Six-week practical series",
    topics: ["Connect publishers and subscribers, inspect coordinate frames in RViz and test robot motion in simulation."],
  },
];

export const pastTeaching: TeachingArea[] = [
  { title: "Machine Learning", context: "University of Brighton · Level 6" },
  { title: "Introduction to Programming (CI401) and Working in the Computing Industry (CI453)", context: "University of Brighton · Teaching assistant" },
  {
    title: "Physics, Mathematics, Engineering and Programming",
    context: "Kaplan International Pathways",
  },
  {
    title: "Mechanical Engineering",
    context: "Undergraduate teaching, India",
  },
];

export const practice = [
  { title: "Project mentoring", text: "Guiding undergraduate and postgraduate projects in robotics, computer vision and applied machine learning, from scoping to write-up." },
  { title: "Laboratory demonstrations", text: "Live demonstrations on the Franka Emika Panda and in simulation, so students see planning, control and safety behaviour in practice." },
  { title: "Practical coding exercises", text: "Short, incremental exercises in Python and ROS 2 that students extend week by week." },
  { title: "Assessment and feedback", text: "Coursework and practical assessment with written feedback focused on the next improvement." },
];

export const workshops = ["Gesture control with MediaPipe and ROS 2", "SLAM for mobile robots", "Forward and inverse kinematics", "MoveIt 2 motion planning", "Robot simulation in RViz and PyBullet", "Python for engineers"];


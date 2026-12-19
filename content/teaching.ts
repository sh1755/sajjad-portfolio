/**
 * Teaching content. Module *leadership* is deliberately not claimed anywhere —
 * see CONTENT_REVIEW.md before adding "Module Leader" to any entry.
 */
export const teachingPhilosophy = {
  quote:
    "I ask students to predict how a robot will move, test their prediction in simulation and explain any difference they see.",
  principles: [
    {
      title: "Theory you can run",
      text: "Students work out where a robot arm should reach, then check their calculations with a ROS 2 node.",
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

export const teachingAreas = [
  {
    title: "Robot modelling and simulation",
    text: "Build a model from links and joints, set joint limits and test the robot’s range of motion in PyBullet or MuJoCo.",
  },
  {
    title: "Human–robot interaction (HRI)",
    text: "In RO603, students use gestures or speech to command a robot and measure response time and task success.",
  },
  {
    title: "Robot kinematics",
    text: "Calculate the gripper pose from joint angles, then solve the inverse problem to reach a target.",
  },
  {
    title: "Robot dynamics",
    text: "Explore how gravity, inertia and payload affect the joint torques needed to move a robot arm.",
  },
  {
    title: "Motion planning",
    text: "Plan a collision-free path around obstacles with MoveIt 2 and inspect the resulting trajectory in RViz.",
  },
  {
    title: "Motion control",
    text: "Tune a feedback controller and compare the commanded and measured trajectories to assess tracking error and overshoot.",
  },
];

export const practice = [
  { title: "Project mentoring", text: "Guiding undergraduate and postgraduate projects in robot modelling, control and human–robot interaction, from scoping to write-up." },
  { title: "Laboratory demonstrations", text: "Live demonstrations on the Franka Emika Panda and in simulation, so students see planning, control and safety behaviour in practice." },
  { title: "Practical coding exercises", text: "Short, incremental exercises in Python and ROS 2 that students extend week by week." },
  { title: "Assessment and feedback", text: "Coursework and practical assessment with written feedback focused on the next improvement." },
];

export const workshops = ["Gesture control with MediaPipe and ROS 2", "SLAM for mobile robots", "Forward and inverse kinematics", "MoveIt 2 motion planning", "Robot simulation in MuJoCo and PyBullet", "ROS 2 for robot control"];


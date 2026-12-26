import type { StaticImageData } from "next/image";
import abhaya from "@/public/work/abhaya.webp";
import acceluav from "@/public/work/acceluav.webp";
import nexora from "@/public/work/nexora.webp";

const github = "https://github.com/lohithkrishnabhagavan95-png";
export const contact = {
  email: "lohithkrishnabhagavan95@gmail.com",
  phone: "+91 7997143693",
  linkedin: "https://www.linkedin.com/in/lohtith",
  github,
  resume: "/Lohith_Krishna_Bhagavan_Resume.pdf",
};

type Client = { name: string; domain: string; live: boolean; role: string; text: string; image?: StaticImageData; alt?: string };

// `live: false` prints the domain as plain text so visitors never land on a dead page.
// Checked 26 Dec 2026: acceluav.com returned 404, boxofbiryani.com had expired.
// Set to true once each site loads again and the domain becomes a link.
export const clients: Client[] = [
  {
    name: "AccelUAV",
    domain: "acceluav.com",
    live: false,
    role: "UI/UX design and front end",
    text: "A website for a defence drone manufacturer, designed end to end from stakeholder research to production. Each product page is generated from a single record, with a 3D viewer for the airframes.",
    image: acceluav,
    alt: "AccelUAV homepage with the headline Engineering the Future of Autonomous Defence",
  },
  {
    name: "Box of Biryani",
    domain: "boxofbiryani.com",
    live: false,
    role: "Freelance website",
    text: "A website designed and built for a food business.",
  },
];

export const tools = [
  {
    name: "Albatross",
    text: "An open-source agent that lets any AI model operate a Windows PC. It reads the screen, picks the next step and carries it out, using Claude, ChatGPT, Gemini or a local model.",
    tech: "Python, Ollama, voice control",
    href: `${github}/Albatross`,
  },
  {
    name: "LKB Orbit",
    text: "Drag a file, hold Shift and drop it on a format. A radial menu converts images, PDFs and Office files offline, right at the cursor.",
    tech: "Python, Windows 10 and 11, MIT licence",
    href: `${github}/LKB-Orbit`,
  },
];

export const sites = [
  { name: "Nexora", text: "Marketing site for a 12-week engineering simulation programme.", href: "https://nexora-tau-navy.vercel.app", image: nexora, alt: "Nexora homepage with the headline Build the engineering skills industry actually uses" },
  { name: "Abhaya", text: "Concept site for a neighbourhood of Kerala-style villas.", href: "https://abhaya-village-within-the-city.vercel.app", image: abhaya, alt: "Abhaya homepage with the headline A village within the city" },
];

export const smaller = [
  { name: "Brat", text: "Text-art maker that exports images and video", href: "https://brat-gamma.vercel.app", action: "Open app" },
  { name: "Rakhi Racing", text: "Die-cast motorcycle storefront, as a contributor", href: `${github}/rakhi-racing`, action: "View code" },
];

export const research = [
  { result: "<10 cm", label: "landing accuracy", name: "Precision Landing", text: "A drone that finds its landing marker and corrects itself on the way down. ArUco detection feeds a PID control loop, simulated in Gazebo before real flights.", tech: "OpenCV, ArUco, ROS, Gazebo" },
  { result: "3rd place", label: "AI Hackathon 2025", name: "Crowd Monitoring Drone", text: "Flags dangerous crowd density in real time, using two Raspberry Pis on board and a custom camera gimbal.", tech: "YOLO, Raspberry Pi, Pixhawk, Arduino" },
  { result: "90%+", label: "validation accuracy", name: "Skin Disease Detection", text: "A CNN that classifies melanoma, eczema, psoriasis, ringworm, acne and more from a photo, inside a clear web interface.", tech: "TensorFlow, Keras, Flask, Figma" },
];

export const experience = [
  { period: "May 2025 to July 2026", role: "Software Engineering Intern", company: "ACCEL UAV Private Limited", text: "Redesigned acceluav.com end to end and contributed to a 2D mapping application. Worked on a Ground Control Station with real-time telemetry, terrain elevation and VTOL mission planning." },
  { period: "2024 to present", role: "Freelance UI/UX Designer and Web Developer", company: "Independent", text: "Work with clients from discovery to production: portfolios, landing pages, e-commerce interfaces and SaaS dashboards." },
  { period: "2024 to 2025", role: "Team Lead, Autonomous Aerial Robotics", company: "AIREAL / CAS, GITAM", text: "Led a multidisciplinary team through hardware and software milestones and mentored junior members." },
  { period: "2022 to 2023", role: "Machine Learning Intern", company: "HMI Technologies", text: "Built a fake-review detector using NLP, sentiment analysis and classification, delivered as a Flask app." },
];

export const skills = [
  ["Languages", "TypeScript, JavaScript, Python, Java, C, SQL"],
  ["Frontend", "React, Next.js, Tailwind, Bootstrap, HTML5, CSS3"],
  ["Backend and data", "Flask, Node.js, REST APIs, Streamlit, PostgreSQL, SQLite"],
  ["Design", "Figma, Adobe XD, Canva, Zeplin, Webflow"],
  ["AI and vision", "TensorFlow, PyTorch, Keras, Scikit-learn, Hugging Face, OpenCV, YOLO, RealSense"],
  ["Robotics", "ROS, Arduino, Raspberry Pi, Pixhawk, Jetson Nano"],
  ["Cloud and tools", "AWS EC2, S3, Lambda, Docker, Linux, Git, GitHub, Postman, VS Code, Unity"],
];

export const achievements = [
  { name: "3rd Place, AI Hackathon 2025", text: "For an AI-powered crowd monitoring system." },
  { name: "Team Lead, Smart India Hackathon 2024", text: "Inclusive video-call intercom concept for the Deaf community." },
  { name: "AIREAL / CAS Leadership" },
  { name: "Python Full-Stack Developer" },
  { name: "UI/UX Design Fundamentals" },
  { name: "Intro to Programming" },
];

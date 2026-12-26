import type { StaticImageData } from "next/image";
import abhaya from "@/public/work/abhaya.webp";
import acceluav from "@/public/work/acceluav.webp";
import akccel from "@/public/work/akccel.webp";
import lmsAdmin from "@/public/work/akccel-lms-admin.webp";
import albatross from "@/public/work/albatross.webp";
import brat from "@/public/work/brat.webp";
import orbit from "@/public/work/orbit.webp";
import biryani from "@/public/work/box-of-biryani.webp";
import policypal from "@/public/work/policypal.webp";
import qrDashboard from "@/public/work/qr-dashboard.webp";
import qrKitchen from "@/public/work/qr-kitchen.webp";
import qrMenu from "@/public/work/qr-menu.webp";
import rakhi from "@/public/work/rakhi-racing.webp";

export const contact = {
  email: "lohithkrishnabhagavan95@gmail.com",
  phone: "+91 7997143693",
  whatsapp: `https://wa.me/917997143693?text=${encodeURIComponent("Hi Lohith, I saw your portfolio.")}`,
  linkedin: "https://www.linkedin.com/in/lohtith",
  github: "https://github.com/lohithkrishnabhagavan95-png",
  resume: "/Lohith_Krishna_Bhagavan_Resume.pdf",
};

type Shot = { src: StaticImageData; alt: string };
type Project = {
  name: string;
  text: string;
  meta: string;
  url?: string; // public site or GitHub repo; leave out and the button is hidden
  bg: string;
  ink: string;
  layout: "single" | "pair" | "trio";
  shots: Shot[];
};

export const projects: Project[] = [
  {
    name: "AKCCEL",
    text: "A public website and a learning management system for an engineering education company. Students follow live sessions and assignments, mentors review work, and admins run cohorts, payments and campaigns.",
    meta: "Design and development. Next.js, React, TypeScript, Tailwind",
    url: "https://akccel.com",
    bg: "#0d1a42", ink: "#f2f5ff", layout: "pair",
    shots: [
      { src: akccel, alt: "AKCCEL homepage with the headline The world is changing faster than the way most of us are being prepared for it" },
      { src: lmsAdmin, alt: "AKCCEL admin overview with enrolment, attendance and weekly completion, filled with demo data" },
    ],
  },
  {
    name: "Box of Biryani",
    text: "An online ordering site for a biryani kitchen in Visakhapatnam. Customers browse the menu, fill a cart, choose delivery or pickup, and sign in with a code sent on WhatsApp.",
    meta: "Freelance design and development",
    url: "https://boxofbiryani.in",
    bg: "#381c12", ink: "#fff3df", layout: "single",
    shots: [{ src: biryani, alt: "Box of Biryani homepage with a copper pot of biryani and the headline Biryani, sealed with dum" }],
  },
  {
    name: "AccelUAV",
    text: "A website for an Indian maker of autonomous defence systems. It presents the company's mission, its technology and five programmes, from counter-drone defence to persistent surveillance.",
    meta: "UI/UX design and front end",
    url: "https://acceluav.in",
    bg: "#1c2126", ink: "#eff2f3", layout: "single",
    shots: [{ src: acceluav, alt: "AccelUAV homepage with an aircraft over mountains and the headline Defence at machine speed" }],
  },
  {
    name: "PolicyPal",
    text: "Ask a question about an insurance policy and get an answer with the exact clause highlighted. The AI agent checks its own work: if the passages it finds don't fit, it rewrites the question and tries again.",
    meta: "AI agent and web app. Python, LangGraph, LangChain, Chroma, FastAPI",
    url: "https://github.com/lohithkrishnabhagavan95-png/policypal",
    bg: "#ffe45c", ink: "#191b38", layout: "single",
    shots: [{ src: policypal, alt: "PolicyPal answering Is flood damage covered, with the steps it took and the policy clause highlighted in yellow" }],
  },
  {
    name: "Restaurant QR Ordering",
    text: "Guests scan the QR on their table, order from their phone, call a waiter and pay by UPI or card. The kitchen gets each order on screen, and the owner sees every table on one page.",
    meta: "Rebuilt from a public n8n template. Google Sheets, WhatsApp, Razorpay",
    url: "https://github.com/lohithkrishnabhagavan95-png/restaurant-qr-ordering",
    bg: "#1d37c9", ink: "#f4f6ff", layout: "trio",
    shots: [
      { src: qrDashboard, alt: "Owner dashboard showing live tables, orders today and stock, with demo data" },
      { src: qrKitchen, alt: "Kitchen screen listing incoming orders by table" },
      { src: qrMenu, alt: "Phone menu for table 7 with dish photos, prices and allergy tags" },
    ],
  },
  {
    name: "Rakhi Racing",
    text: "An online shop for die-cast cars finished with a rakhi thread, made for Raksha Bandhan and now live as Rakhi Wheels. Shoppers search and filter the collection, then build a cart.",
    meta: "Team project with Pavan Lanka. Next.js, TypeScript, Tailwind",
    url: "https://rakhi-wheels.vercel.app",
    bg: "#0f4a35", ink: "#fbf3df", layout: "single",
    shots: [{ src: rakhi, alt: "Rakhi Wheels homepage with a die-cast racing car, a rakhi thread and the headline Racing gifts for Raksha Bandhan" }],
  },
  {
    name: "Abhaya Infra",
    text: "A concept website for a neighbourhood of Kerala-style villas set around water, shade trees and shared spaces.",
    meta: "Concept design and development. HTML, CSS, JavaScript",
    url: "https://abhaya-village-within-the-city.vercel.app",
    bg: "#d5e6d6", ink: "#143321", layout: "single",
    shots: [{ src: abhaya, alt: "Abhaya homepage with the headline A village within the city" }],
  },
];

export const apps = [
  {
    name: "LKB Orbit",
    text: "Drag a file, hold Shift and drop it on a format. A radial menu converts images, PDFs and Office files offline, right at the cursor.",
    meta: "Free Windows app. Python",
    href: "https://github.com/lohithkrishnabhagavan95-png/LKB-Orbit/releases/latest", action: "Download LKB Orbit",
    image: orbit, alt: "LKB Orbit radial menu with file formats around the cursor",
  },
  {
    name: "Albatross",
    text: "An agent that lets any AI model operate a Windows PC. It reads the screen, picks the next step and carries it out, using Claude, ChatGPT, Gemini or a local model.",
    meta: "Open source, early version. Python, Ollama, voice control",
    href: "https://github.com/lohithkrishnabhagavan95-png/Albatross", action: "Get Albatross",
    image: albatross, alt: "Albatross app icon, a white bird on blue",
  },
  {
    name: "Brat",
    text: "A text-art maker that runs in the browser. Pick your words and colours, then save an image or a video.",
    meta: "Web app. React, TypeScript",
    href: "https://brat-gamma.vercel.app", action: "Open Brat",
    image: brat, alt: "Brat canvas with narrow black text on white",
  },
];

export const research = [
  { result: "<10 cm", label: "landing accuracy", name: "Precision Landing", text: "A drone that finds its landing marker and corrects itself on the way down. ArUco detection feeds a PID control loop, simulated in Gazebo before real flights.", tech: "OpenCV, ArUco, ROS, Gazebo" },
  { result: "3rd place", label: "AI Hackathon 2025", name: "Crowd Monitoring Drone", text: "Flags dangerous crowd density in real time, using two Raspberry Pis on board and a custom camera gimbal.", tech: "YOLO, Raspberry Pi, Pixhawk, Arduino" },
  { result: "5 types", label: "of skin lesion", name: "Skin Disease Detection", text: "DermAI suggests a lesion type from a photo, including melanoma, and saves each result to a profile. A doctor view handles patient lookup and PDF reports.", tech: "React, Node.js, MongoDB, TensorFlow.js, Teachable Machine", href: "https://github.com/lohithkrishnabhagavan95-png/DermAI" },
];

export const experience = [
  { period: "May 2025 to July 2026", role: "Software Engineering Intern", company: "ACCEL UAV Private Limited", text: "Redesigned the company website end to end and contributed to a 2D mapping application. Worked on a Ground Control Station with real-time telemetry, terrain elevation and VTOL mission planning." },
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

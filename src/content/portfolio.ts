/**
 * All the words, links and lists shown on the portfolio live here.
 * Edit this file to add skills, projects, achievements or links.
 */
import {
  Bot,
  BrainCircuit,
  Clock,
  Code,
  Coffee,
  Cpu,
  FileCode,
  Flag,
  GitBranch,
  Github,
  Globe,
  Instagram,
  Lightbulb,
  Linkedin,
  Mail,
  MessageCircle,
  Microscope,
  Monitor,
  Palette,
  Puzzle,
  Sparkles,
  Telescope,
  Terminal,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Akhila Mohan Reddy",
  initials: "AMR",
  subtitle: ["AI & ML Student", "Technology Enthusiast", "Curious Mind", "Future Innovator"],
  intro:
    "I'm an enthusiastic Computer Science student passionate about exploring emerging technologies, discovering new ideas, and understanding how innovation can make our lives easier and better.",
  /** Set to an image URL to replace the placeholder in the circular frame. */
  photoUrl: null as string | null,
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "interests", label: "Interests" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutParagraphs = [
  "I'm currently pursuing my B.Tech in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning.",
  "I'm someone who loves exploring new technologies, researching interesting topics, discovering unique facts, and continuously learning new things.",
  "My curiosity goes beyond technology. I'm fascinated by astronomy and love exploring space, planets, stars, galaxies, and the mysteries of the universe.",
  "I'm passionate about understanding how technology works, how AI is transforming the world, and how innovative ideas can make everyday life easier and better.",
  "My goal is to become a successful professional in the technology field, continuously improve my skills, gain knowledge, and create meaningful and innovative solutions.",
];

export const aboutPillars: { label: string; icon: LucideIcon }[] = [
  { label: "Technology", icon: Cpu },
  { label: "Research", icon: Microscope },
  { label: "Innovation", icon: Lightbulb },
  { label: "Astronomy", icon: Telescope },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  college: "Kuppam Engineering College",
  details: [
    { label: "Branch", value: "Computer Science and Engineering" },
    { label: "Specialization", value: "Artificial Intelligence and Machine Learning" },
    { label: "University Affiliation", value: "JNTUA, Anantapuramu" },
    { label: "Current Year", value: "Second Year" },
    { label: "Expected Graduation", value: "2029" },
  ],
};

export const technicalSkills: { name: string; note: string; icon: LucideIcon }[] = [
  { name: "C Programming", note: "Basic Knowledge", icon: Code },
  { name: "Python", note: "Basic Knowledge", icon: Terminal },
  { name: "Web Development", note: "Learning and Exploring", icon: Globe },
  {
    name: "Artificial Intelligence",
    note: "Exploring AI technologies and applications",
    icon: BrainCircuit,
  },
  { name: "AI Tools", note: "Familiar with various AI-powered tools", icon: Sparkles },
  { name: "Computer Applications", note: "Basic Knowledge", icon: Monitor },
  { name: "GitHub", note: "Learning", icon: GitBranch },
  { name: "VS Code", note: "Exploring", icon: FileCode },
  { name: "Java", note: "Interested in Learning", icon: Coffee },
];

export const softSkills: { name: string; icon: LucideIcon }[] = [
  { name: "Communication", icon: MessageCircle },
  { name: "Teamwork", icon: Users },
  { name: "Creativity", icon: Palette },
  { name: "Time Management", icon: Clock },
  { name: "Problem Solving", icon: Puzzle },
  { name: "Leadership", icon: Flag },
  { name: "Quick Learning", icon: Zap },
];

export const interests: {
  title: string;
  text: string;
  icon: LucideIcon;
  /** Shown on the back of the card when it is flipped. */
  details: string[];
}[] = [
  {
    title: "Astronomy & Space Exploration",
    text: "Exploring planets, stars, galaxies, black holes, and the mysteries of the universe.",
    icon: Telescope,
    details: ["Planets and stars", "Galaxies", "Black holes", "The mysteries of the universe"],
  },
  {
    title: "Technology & Innovation",
    text: "Discovering emerging technologies and understanding how they can improve our everyday lives.",
    icon: Cpu,
    details: ["Emerging technologies", "New ideas and inventions", "Innovation that makes everyday life easier"],
  },
  {
    title: "Artificial Intelligence",
    text: "Exploring AI tools, their applications, and their potential to transform the future.",
    icon: Bot,
    details: ["AI tools", "Real-world applications of AI", "How AI can transform the future"],
  },
  {
    title: "Research & Discovery",
    text: "Researching new subjects, discovering interesting facts, and continuously expanding my knowledge.",
    icon: Microscope,
    details: ["Researching new subjects", "Discovering interesting facts", "Continuously expanding my knowledge"],
  },
];

/**
 * Add finished projects here and they appear as cards in "My Creative Universe".
 * While the list is empty, the section shows the "stay tuned" message.
 */
export const projects: { title: string; description: string; tags: string[]; url?: string }[] = [];

export const projectsEmptyMessage =
  "Every great idea starts with curiosity. I'm currently exploring, learning, and working towards creating something meaningful. Stay tuned for what's coming next!";

/** A contact without a url is shown as plain text, not a link. */
export const contacts: { label: string; value: string; icon: LucideIcon; url?: string }[] = [
  {
    label: "Email",
    value: "akhilamohanreddy1007@gmail.com",
    icon: Mail,
    url: "mailto:akhilamohanreddy1007@gmail.com",
  },
  { label: "LinkedIn", value: "Akhila Reddy", icon: Linkedin },
  {
    label: "GitHub",
    value: "positivefunction10",
    icon: Github,
    url: "https://github.com/positivefunction10",
  },
  {
    label: "Instagram",
    value: "Akhila_reddy10",
    icon: Instagram,
    url: "https://www.instagram.com/akhila_reddy10/",
  },
];

export const footerLine = "Made with curiosity, creativity & a little cosmic magic.";

export const solarSystem = {
  title: "A Little Cosmic Perspective",
  caption: "Our solar system · An artistic view, not to scale",
  description: "The Sun surrounded by the orbits of Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.",
  pause: "Pause orbits",
  resume: "Resume orbits",
  planets: ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"],
};

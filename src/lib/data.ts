import {
  Atom,
  Award,
  Book,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Github,
  Gitlab,
  HardDrive,
  Linkedin,
  MonitorPlay,
  Network,
  Server,
  Smartphone,
  BookOpenCheck,
  GitPullRequest,
  Cog,
  GitBranch,
  Box,
  Ship,
  Terminal,
} from "lucide-react";
import type { StaticImageData } from "next/image";

export const professionalName = "Vedha Divya Sri P";
export const professionalTitle = "Cloud Intern | MERN Stack Developer | B.Tech CSBS Student";

export const resumeLink = "https://drive.google.com/file/d/1vGZh-N-q9kzfmqwj14gKUwLJEq1AexdL/view?usp=sharing";
export const linkedInLink = "http://www.linkedin.com/in/vedhadivyasrip";
export const githubLink = "https://github.com/pvedha24";
export const leetcodeLink = "https://leetcode.com/u/iamvedha/";
export const hackerrankLink = "https://www.hackerrank.com/profile/vedhadivyasri_p1";


export const education = [
    {
      degree: "B.Tech, Computer Science and Business Systems",
      institution: "Sri Eshwar College of Engineering",
      period: "Ongoing",
      grade: "8.21 CGPA",
    },
    {
      degree: "HSC (Higher Secondary Certificate)",
      institution: "State Board",
      period: "2022",
      grade: "83.5%",
    },
    {
      degree: "SSLC (Secondary School Leaving Certificate)",
      institution: "State Board",
      period: "2020",
      grade: "97.08%",
    },
];

export const skills = {
    languages: [
        { name: "C++", icon: Code2 },
        { name: "Python", icon: Code2 },
        { name: "SQL", icon: Database },
        { name: "JavaScript", icon: Code2 },
    ],
    core: [
        { name: "Data Structures", icon: Network },
        { name: "Algorithms", icon: BrainCircuit },
        { name: "OOPs", icon: Code2 },
        { name: "Operating Systems", icon: HardDrive },
    ],
    cloud: [
        { name: "AWS S3", icon: Cloud },
        { name: "AWS EC2", icon: Server },
        { name: "AWS IAM", icon: Cloud },
        { name: "AWS CodePipeline", icon: Gitlab },
        { name: "Jenkins", icon: Cog },
        { name: "GitOps", icon: GitBranch },
        { name: "Docker", icon: Box },
        { name: "Kubernetes", icon: Ship },
        { name: "Linux", icon: Terminal },
    ],
    web: [
        { name: "React", icon: Atom },
        { name: "Node.js", icon: Server },
        { name: "Express.js", icon: Server },
        { name: "MongoDB", icon: Database },
        { name: "Vue.js", icon: Atom },
    ],
    tools: [
        { name: "GitHub", icon: Github },
        { name: "VS Code", icon: Code2 },
        { name: "PyCharm", icon: Code2 },
        { name: "IntelliJ", icon: Code2 },
    ],
};

export const certifications = [
    {
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        year: "2024",
        icon: Cloud,
    },
    {
        name: "Data Structures & Algorithms",
        issuer: "Udemy",
        year: "2024",
        icon: Network,
    },
    {
        name: "Learn Java",
        issuer: "Udemy",
        year: "2024",
        icon: Code2,
    },
    {
        name: "SQL (Intermediate)",
        issuer: "Hackerrank",
        year: "2024",
        icon: Database,
    },
    {
        name: "AI Concepts",
        issuer: "Rinex",
        year: "2023",
        icon: BrainCircuit,
    },
    {
        name: "Project Management",
        issuer: "IBM SkillsBuild",
        year: "2023",
        icon: Book,
    },
];

export const projects = [
    {
        title: "Expense Tracker",
        description: "A full-stack web application to track personal expenses, with features for adding, viewing, and categorizing transactions.",
        techStack: ["Vue.js", "Node.js", "Express.js"],
        githubLink: "https://github.com/pvedha24",
        liveLink: "",
        image: "https://placehold.co/600x400.png",
        image_hint: "finance app",
    },
    {
        title: "CROPI TECH",
        description: "A data science project analyzing agricultural data to provide insights on crop yield and recommend best practices.",
        techStack: ["Python", "Pandas", "Seaborn", "Matplotlib"],
        githubLink: "https://github.com/pvedha24",
        liveLink: "",
        image: "https://placehold.co/600x400.png",
        image_hint: "agriculture technology",
    },
    {
        title: "AWS Cloud Deployment",
        description: "Designed and implemented a CI/CD pipeline to deploy a Flask application on AWS, utilizing EC2, S3, CodePipeline, and RDS.",
        techStack: ["Flask", "AWS EC2", "CodePipeline", "RDS"],
        githubLink: "https://github.com/pvedha24",
        liveLink: "",
        image: "https://placehold.co/600x400.png",
        image_hint: "cloud deployment",
    },
];

export const internships = [
    {
        role: "AWS Intern",
        company: "InternsTech",
        period: "2024",
        description: "Configured IAM roles for secure access, managed EC2 instances for application hosting, and utilized S3 for scalable storage solutions."
    },
    {
        role: "Cloud Intern",
        company: "DXC Solutions",
        period: "2023",
        description: "Worked on CI/CD pipelines for automated deployment, managed security groups to control network access, and developed cloud-native applications."
    },
    {
        role: "MERN Stack Intern",
        company: "BetterTomorrow",
        period: "2023",
        description: "Developed and maintained full-stack applications using the MERN stack and integrated JWT for secure user authentication."
    }
];

export const achievements = [
    {
        title: "Project Expo - 3rd Prize",
        icon: Award,
        description: "Awarded for an innovative project presented at the annual college tech fest."
    },
     {
        title: "GitHub Pull Request Contributor",
        icon: GitPullRequest,
        description: "Recognized for contributing to open-source projects via pull requests."
    },
    {
        title: "Google Girl Hackathon",
        icon: Code2,
        description: "Participated in a 24-hour hackathon focused on building solutions for social good."
    },
    {
        title: "Amazon WoW",
        icon: Code2,
        description: "Participated in Amazon's program for women in technology, including coding challenges and workshops."
    },
    {
        title: "Atlassian Challenge",
        icon: Code2,
        description: "Competed in a team-based challenge to solve real-world problems using Atlassian tools."
    }
];

export const competitiveProgramming = [
    {
        platform: "LeetCode",
        link: leetcodeLink,
        stats: "60+ problems solved, 1290 rating",
        icon: Code2,
    },
    {
        platform: "Hackerrank",
        link: hackerrankLink,
        stats: "Problem solving and language proficiency badges",
        icon: Code2,
    }
];

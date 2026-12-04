import type { Certificate, Technology } from "./types";

// f_auto,q_auto,w_1600: Cloudinary serves a resized AVIF/WebP instead of the original PNG.
const cloudinary = (path: string) =>
  `https://res.cloudinary.com/dmnb6cfzj/image/upload/f_auto,q_auto,w_1600/${path}`;

export const certificates: Certificate[] = [
  {
    title: "Full Stack Web Developer",
    institution: "Henry (2023)",
    link: cloudinary("v1729287668/HenryCertificate_bg1qbo.png"),
  },
  {
    title: "Backend Developer",
    institution: "Coderhouse (2024)",
    link: cloudinary("v1729287693/Coderhouse%20Certificate.png"),
  },
  {
    title: "English B2",
    institution: "CEM English (2024)",
    link: cloudinary("v1729288085/3rd%20Adults%20Intensive%20CEM%20English%20certificate.png"),
  },
  {
    title: "Lean Six Sigma",
    institution: "Certiprof",
    link: cloudinary("v1729288159/Lean%20Six%20Sigma%20certificate.png"),
  },
];

export const technologies: Technology[] = [
  { name: "Next.js", icon: "/svg/nextdotjs.svg" },
  { name: "React", icon: "/svg/react.svg" },
  { name: "TypeScript", icon: "/svg/typescript.svg" },
  { name: "Astro", icon: "/svg/astro.svg" },
  { name: "Tailwind CSS", icon: "/svg/tailwindcss.svg" },
  { name: "shadcn/ui", icon: "/svg/shadcnui.svg" },
  { name: "Node.js", icon: "/svg/nodedotjs.svg" },
  { name: "NestJS", icon: "/svg/nestjs.svg" },
  { name: "MongoDB", icon: "/svg/mongodb.svg" },
  { name: "Firebase", icon: "/svg/firebase.svg" },
  { name: "OpenAI", icon: "/svg/openai.svg" },
  { name: "Vercel", icon: "/svg/vercel.svg" },
  { name: "Git", icon: "/svg/git.svg" },
];

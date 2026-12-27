import { Network, Code2, Github } from "lucide-react";
import { FaHtml5, FaCss3Alt } from "react-icons/fa6";
import {
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSupabase,
  SiGit,
} from "react-icons/si";

const icons = {
  html: [FaHtml5, "#E34F26"],
  css: [FaCss3Alt, "#2965F1"],
  js: [SiJavascript, "#F7DF1E"],
  react: [SiReact, "#61DAFB"],
  tailwind: [SiTailwindcss, "#38BDF8"],
  node: [SiNodedotjs, "#5FA04E"],
  express: [SiExpress, "currentColor"],
  api: [Network, "#FF8C42"],
  postgres: [SiPostgresql, "#6E9BD1"],
  supabase: [SiSupabase, "#3ECF8E"],
  git: [SiGit, "#F05032"],
  github: [Github, "currentColor"],
  vscode: [Code2, "#3EA6FF"],
};

export default function techIcon(key) {
  const [Icon, color] = icons[key] || [Code2, "#FF8C42"];
  return { Icon, color };
}

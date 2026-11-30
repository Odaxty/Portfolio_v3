// app/projects/[id]/page.tsx
import { projects } from "@/data/projects";
import ProjectClient from "./ProjectClient";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default function ProjectPage() {
  return <ProjectClient />;
}

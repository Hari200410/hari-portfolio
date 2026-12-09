"use client";

import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#030712] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-6">
          Featured Engineering Projects
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
          A collection of embedded systems, robotics, artificial intelligence,
          IoT, and drone technology projects demonstrating practical engineering
          problem-solving.
        </p>

        <div className="space-y-16">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
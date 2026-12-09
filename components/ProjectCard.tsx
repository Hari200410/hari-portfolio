"use client";

import Image from "next/image";

interface ProjectProps {
  project: any;
}

export default function ProjectCard({ project }: ProjectProps) {
  return (
    <div className="bg-[#111827] rounded-2xl overflow-hidden shadow-xl hover:scale-[1.02] duration-300">

      <Image
        src={project.image}
        alt={project.title}
        width={900}
        height={500}
        className="w-full h-64 object-cover"
      />

      <div className="p-8">

        <h3 className="text-3xl font-bold text-cyan-400">
          {project.title}
        </h3>

        <p className="mt-5 text-gray-300">
          <span className="font-semibold text-white">Problem:</span><br />
          {project.problem}
        </p>

        <p className="mt-5 text-gray-300">
          <span className="font-semibold text-white">Solution:</span><br />
          {project.solution}
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          {project.technologies.map((tech: string, index: number) => (
            <span
              key={index}
              className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8">

          <h4 className="text-xl font-semibold mb-3">
            Key Features
          </h4>

          <ul className="list-disc list-inside text-gray-300 space-y-2">
            {project.features.map((feature: string, index: number) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

        </div>

      </div>

    </div>
  );
}
import React from "react";

const groups: { name: string; note: string; items: string[] }[] = [
  {
    name: "Seeing",
    note: "computer vision",
    items: ["OpenCV", "YOLO v8 & v11", "CLIP", "SigLIP", "PaddleOCR", "EasyOCR", "SIFT", "ORB", "LoFTR", "RANSAC"],
  },
  {
    name: "Learning",
    note: "machine learning",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "Vision-language models", "LLM APIs"],
  },
  {
    name: "Building",
    note: "web & software",
    items: ["Next.js", "React", "Inertia.js", "Django", "FastAPI", "Node.js", "Laravel", "Tailwind CSS", "shadcn"],
  },
  {
    name: "Writing",
    note: "languages",
    items: ["Python", "TypeScript", "JavaScript", "C", "PHP", "SQL"],
  },
  {
    name: "Storing & running",
    note: "data, systems, tools",
    items: ["PostgreSQL", "Oracle DB", "MySQL", "MongoDB", "Meilisearch", "Linux", "Docker", "Git", "Railway", "TCP/IP", "Network security"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-ink/15">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-3xl">
          <h2 className="text-5xl font-bold tracking-[-0.03em] md:text-7xl">Toolbox</h2>
          <p className="mt-6 text-xl leading-snug md:text-2xl">
            Python first. TypeScript when the model needs a screen around it.
          </p>
        </div>

        <dl className="mt-16">
          {groups.map((g) => (
            <div
              key={g.name}
              className="grid gap-3 border-t border-ink/15 py-7 md:grid-cols-[14rem_1fr] md:gap-10"
            >
              <dt>
                <span className="block text-lg font-semibold">{g.name}</span>
                <span className="font-mono text-xs text-muted">{g.note}</span>
              </dt>
              <dd className="text-2xl leading-snug tracking-tight md:text-[2rem] md:leading-[1.25]">
                {g.items.map((item, i) => (
                  <React.Fragment key={item}>
                    <span className="whitespace-nowrap">
                      <span className="cursor-default transition-colors hover:text-signal">{item}</span>
                      {i < g.items.length - 1 && <span className="ml-2 text-line">/</span>}
                    </span>{" "}
                  </React.Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

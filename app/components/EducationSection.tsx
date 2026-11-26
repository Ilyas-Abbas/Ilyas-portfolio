import React from "react";
import Detection from "./Detection";

const degrees = [
  {
    degree: "Master's in Computer Vision",
    period: "2024 - 2026",
    details:
      "Deep learning, image processing, object detection, pattern recognition and vision-language systems. Thesis on multimodal insurance fraud detection.",
  },
  {
    degree: "Bachelor's in Information Systems & Software Engineering",
    period: "2021 - 2024",
    details:
      "Software engineering fundamentals, algorithm design, relational databases, web architecture and computer network administration.",
  },
];

const languages = [
  { name: "العربية", latin: "Arabic", level: "native", dir: "rtl" as const, lang: "ar" },
  { name: "English", latin: "English", level: "fluent", dir: "ltr" as const, lang: "en" },
  { name: "Français", latin: "French", level: "professional", dir: "ltr" as const, lang: "fr" },
];

export default function EducationSection() {
  return (
    <section id="education" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-5xl font-bold tracking-[-0.03em] md:text-7xl">Education</h2>
            <p className="mt-4 text-paper/60">
              Université des Sciences et de la Technologie Houari-Boumédiène (USTHB), Algiers
            </p>

            <div className="mt-14 space-y-12">
              {degrees.map((d) => (
                <div key={d.degree}>
                  <p className="font-mono text-xs text-signal">{d.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                    {d.degree}
                  </h3>
                  <p className="mt-3 max-w-[58ch] leading-relaxed text-paper/65">{d.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-4">
            <h3 className="text-sm font-medium text-paper/60">I work in three languages</h3>
            <ul className="mt-8 space-y-10">
              {languages.map((l, i) => (
                <li key={l.latin} className="flex items-baseline justify-between gap-6">
                  <span lang={l.lang} dir={l.dir} className="text-4xl font-semibold md:text-5xl">
                    {i === 0 ? (
                      <Detection label="native" score={1} tone="signal" delay={0.2}>
                        {l.name}
                      </Detection>
                    ) : (
                      l.name
                    )}
                  </span>
                  <span className="font-mono text-xs text-paper/60">{i === 0 ? l.latin : l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

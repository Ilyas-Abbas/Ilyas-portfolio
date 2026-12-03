"use client";
import React, { useState } from "react";

const empty = { name: "", email: "", company: "", source: "", details: "" };

export default function ContactSection() {
  const [formData, setFormData] = useState(empty);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) {
      setErrorMessage("Name, email and a message are needed so I can reply.");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/send_email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData(empty);
      } else {
        setStatus("error");
        setErrorMessage("That didn't go through. Email me directly instead.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Email me directly instead.");
    }
  };

  const fields = [
    { name: "name", label: "Your name", type: "text", required: true, auto: "name" },
    { name: "email", label: "Email", type: "email", required: true, auto: "email" },
    { name: "company", label: "Company (optional)", type: "text", required: false, auto: "organization" },
    { name: "source", label: "How you found me (optional)", type: "text", required: false, auto: "off" },
  ] as const;

  return (
    <section id="contact" className="border-t border-ink/15">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.03em] md:text-7xl">
          Got pixels that need understanding?
        </h2>

        <a
          href="mailto:ilyas.abbas.dev@gmail.com"
          className="mt-10 inline-block break-all text-2xl font-medium underline decoration-signal decoration-2 underline-offset-8 transition-colors hover:text-signal sm:text-4xl"
        >
          ilyas.abbas.dev@gmail.com
        </a>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <dl className="space-y-6 text-sm lg:col-span-4">
            <div>
              <dt className="font-mono text-xs text-muted">Phone</dt>
              <dd className="mt-1 text-base">
                <a href="tel:+213540391970" className="hover:text-signal">0540 391 970</a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted">Based in</dt>
              <dd className="mt-1 text-base">Algiers, Algeria</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted">Code</dt>
              <dd className="mt-1 text-base">
                <a
                  href="https://github.com/Ilyas-Abbas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-signal"
                >
                  github.com/Ilyas-Abbas
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted">LinkedIn</dt>
              <dd className="mt-1 text-base">
                <a
                  href="https://www.linkedin.com/in/ilyas-abbas-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-signal"
                >
                  linkedin.com/in/ilyas-abbas-dev
                </a>
              </dd>
            </div>
            <p className="max-w-[32ch] pt-4 leading-relaxed text-muted">
              Computer vision work, research collaboration or a full-stack build. Tell me what you
              have and I&apos;ll tell you honestly whether I can help.
            </p>
          </dl>

          <form onSubmit={handleSubmit} noValidate className="lg:col-span-8">
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className="flex flex-col gap-2">
                  <label htmlFor={f.name} className="text-sm font-medium">
                    {f.label}
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    required={f.required}
                    autoComplete={f.auto}
                    value={formData[f.name]}
                    onChange={handleChange}
                    className="field"
                  />
                </div>
              ))}
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="details" className="text-sm font-medium">
                  What are you working on?
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  value={formData.details}
                  onChange={handleChange}
                  className="field resize-none"
                />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-signal active:translate-y-px disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Send message"}
              </button>
              <p role="status" aria-live="polite" className="text-sm">
                {status === "success" && "Got it. I'll reply to your email soon."}
                {status === "error" && <span className="text-signal">{errorMessage}</span>}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

import { experience, resumeHighlights, site, skills } from "@/lib/site-data";

export default function ResumeDocument() {
  return (
    <main className="min-h-screen bg-[#050507] px-4 py-10 text-white sm:px-6 lg:px-8 print:bg-white print:px-0 print:py-0 print:text-black">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-neon print:rounded-none print:border-0 print:bg-white print:p-0">
        <div className="mb-6 flex flex-col gap-4 border-b border-white/10 pb-6 print:border-black/10">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-sky-300/80 print:text-sky-700">Resume</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white print:text-black">{site.name}</h1>
            <p className="mt-2 text-base text-white/65 print:text-black/70">{site.headline}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/api/resume"
              className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-white print:hidden"
            >
              Download Resume
            </Link>
            <Link
              href="/"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 print:hidden"
            >
              Back to portfolio
            </Link>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5 print:border-black/10 print:bg-white">
              <h2 className="text-xs uppercase tracking-[0.35em] text-white/35 print:text-black/40">Summary</h2>
              <p className="mt-4 text-sm leading-7 text-white/72 print:text-black/80">
                Computer Engineering student with hands-on experience in cybersecurity, full-stack web development,
                Flutter mobile apps, and AI-powered security tools.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-5 print:border-black/10 print:bg-white">
              <h2 className="text-xs uppercase tracking-[0.35em] text-white/35 print:text-black/40">Highlights</h2>
              <div className="mt-4 space-y-3">
                {resumeHighlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/75 print:border-black/10 print:bg-white print:text-black/80">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5 print:border-black/10 print:bg-white">
              <h2 className="text-xs uppercase tracking-[0.35em] text-white/35 print:text-black/40">Experience</h2>
              <div className="mt-4">
                <p className="text-lg font-semibold text-white print:text-black">{experience.company}</p>
                <p className="mt-1 text-sm text-sky-200/80 print:text-black/70">{experience.role}</p>
                <p className="mt-1 text-sm text-white/55 print:text-black/60">{experience.period}</p>
                <p className="mt-4 text-sm leading-7 text-white/72 print:text-black/80">{experience.description}</p>
                <div className="mt-4 space-y-2">
                  {experience.bullets.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/75 print:border-black/10 print:bg-white print:text-black/80">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-5 print:border-black/10 print:bg-white">
              <h2 className="text-xs uppercase tracking-[0.35em] text-white/35 print:text-black/40">Skills</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {skills.map((skill) => (
                  <div key={skill.category} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 print:border-black/10 print:bg-white">
                    <p className="text-sm font-semibold text-white print:text-black">{skill.category}</p>
                    <p className="mt-2 text-sm leading-6 text-white/68 print:text-black/70">
                      {skill.items.join(" • ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

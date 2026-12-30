import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Martlet | Dongtai Huang",
  description:
    "A campus meetup and community platform for McGill students, built with Next.js, TypeScript, and Supabase.",
};

const info = [
  {
    "label": "Role",
    "value": "Full-Stack Developer"
  },
  {
    "label": "Team",
    "value": "4 students"
  },
  {
    "label": "Timeline",
    "value": "Nov 2026"
  }
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Supabase",
  "PostgreSQL",
  "MapLibre",
  "Tailwind CSS",
  "Vercel"
];

const screenshots = [
  {
    "src": "/martlet-home.png",
    "alt": "Martlet home page with campus photo carousel and getting-started panel",
    "caption": "Home page with the campus carousel, open to guests."
  },
  {
    "src": "/martlet-map.png",
    "alt": "Martlet Explore page showing landmarks and places on a map of McGill campus",
    "caption": "Explore: meetups, landmarks, and places on one map."
  }
];

const contributions = [
  {
    "title": "Meetup workflows",
    "text": "Built the meetup feed plus the creation and detail flows, including events with multiple categories, custom meeting locations, and host-side editing and cancellation."
  },
  {
    "title": "Campus map and locations",
    "text": "Developed interactive map features with MapLibre, expanded the list of approved campus meeting places, and added location previews."
  },
  {
    "title": "Landmark photos and profile",
    "text": "Added a zoomable landmark photo viewer, a shortcut for replacing your own photo, and meetup history on student profiles."
  },
  {
    "title": "Interface and community tools",
    "text": "Built the home page carousel, navigation, and responsive footer, and contributed to the moderation tools for community content."
  }
];

const architecture = [
  {
    "label": "Web app",
    "title": "Next.js + React",
    "text": "Pages, Server Actions, and validation in TypeScript"
  },
  {
    "label": "Data and identity",
    "title": "Supabase",
    "text": "PostgreSQL, authentication, storage, and row-level security"
  },
  {
    "label": "Mapping",
    "title": "MapLibre",
    "text": "Interactive campus map with meetup and landmark layers"
  }
];

const challenges = [
  {
    "title": "Locations that aren't on the campus list",
    "text": "Hosts wanted to meet in places outside the approved building list. Custom locations are stored as text and shown in a separate list, so the map never displays an inaccurate pin."
  },
  {
    "title": "Working in a shared codebase",
    "text": "Several people were changing the same app at once. I worked in feature branches and pull requests, and reconciled my changes with the latest main branch before merging."
  }
];

export default function MartletPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Link
          href="/#projects"
          className="text-sm font-semibold text-blue-400 transition hover:text-blue-300"
        >
          ← Back to Projects
        </Link>

        {/* Hero */}
        <div className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Team Project
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-6xl">Martlet</h1>

          <p className="mt-6 max-w-4xl text-xl leading-8 text-slate-400">
            A campus meetup and community platform where McGill students can create, discover, join, and manage meetups, and explore campus on an interactive map.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {info.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-800 bg-slate-900 p-4"
              >
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="mt-1 font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://martlet-brown.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
            >
              Try the Live Demo →
            </a>

            <a
              href="https://github.com/DongtaiHuang/Martlet"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:border-slate-500 hover:bg-slate-900"
            >
              View Source on GitHub
            </a>
          </div>
        </div>

        <div className="mt-20 space-y-20">
          {/* Screenshots */}
          <section className="grid gap-6 md:grid-cols-2">
            {screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-3"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1440}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="h-auto w-full rounded-xl"
                />
                <figcaption className="p-3 text-sm leading-6 text-slate-400">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </section>

          {/* Contributions */}
          <section>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Development
            </p>

            <h2 className="mt-3 text-3xl font-bold">What I built</h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {contributions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture */}
          <section>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Architecture
            </p>

            <h2 className="mt-3 text-3xl font-bold">How it fits together</h2>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {architecture.map((layer) => (
                <div
                  key={layer.label}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center"
                >
                  <p className="text-sm text-blue-400">{layer.label}</p>
                  <h3 className="mt-2 font-semibold">{layer.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {layer.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Challenges */}
          <section>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Problem Solving
            </p>

            <h2 className="mt-3 text-3xl font-bold">Technical challenges</h2>

            <div className="mt-8 space-y-6">
              {challenges.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 leading-8 text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Scope */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm font-semibold text-blue-400">Project Scope</p>
            <p className="mt-3 leading-7 text-slate-400">
              Martlet is an independent student project built by a team. It is not affiliated with or endorsed by McGill University. This page focuses on the parts I worked on; the app also includes features built by my teammates.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

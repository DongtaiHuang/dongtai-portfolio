import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MIRACLE — Poker Strategy Lab | Dongtai Huang",
  description:
    "A full-stack Texas Hold'em trainer and strategy lab with a CFR+ solver, built with Python, FastAPI, and Next.js.",
};

const info = [
  {
    "label": "Role",
    "value": "Sole Developer"
  },
  {
    "label": "Timeline",
    "value": "Oct 2026 – Nov 2026"
  },
  {
    "label": "Backend Tests",
    "value": "355 tests, 98% coverage"
  }
];

const technologies = [
  "Python",
  "FastAPI",
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Docker",
  "CFR+",
  "GitHub Actions"
];

const screenshots = [
  {
    "src": "/miracle-study.png",
    "alt": "MIRACLE Study workspace with a 169-hand strategy matrix",
    "caption": "Study: explore ranges and query solved scenarios."
  },
  {
    "src": "/miracle-training.png",
    "alt": "MIRACLE Training Center showing a river decision exercise",
    "caption": "Training Center: practice a decision and see what it costs."
  }
];

const contributions = [
  {
    "title": "Poker engine",
    "text": "A six-player no-limit Hold'em engine that handles betting rounds, all-ins, side pots, and split pots. The server keeps the deck and opponents' cards hidden from the browser."
  },
  {
    "title": "Solver and best response",
    "text": "Counterfactual Regret Minimization (CFR+) and exploitative best-response algorithms, producing 37 validated decision records with mixed-strategy frequencies and expected values."
  },
  {
    "title": "Hand analysis and equity",
    "text": "Hand-history import and replay, opponent modeling, and showdown equity using exact enumeration for small cases and Monte Carlo simulation for larger ones."
  },
  {
    "title": "Testing and deployment",
    "text": "Automated CI checks, 355 backend tests with 98% coverage, and a public guest demo deployed with Docker on Render."
  }
];

const architecture = [
  {
    "label": "Frontend",
    "title": "Next.js + TypeScript",
    "text": "Study, Trainer, Hand Analyzer, and Training Center workspaces"
  },
  {
    "label": "Backend",
    "title": "FastAPI + Python",
    "text": "Game state, equity, strategy catalog, and best-response analysis"
  },
  {
    "label": "Accounts",
    "title": "PostgreSQL",
    "text": "Optional Google sign-in and private saves, turned off in the public demo"
  }
];

const challenges = [
  {
    "title": "Checking that solver results are right",
    "text": "A strategy can look reasonable and still be wrong. A separate best-response calculation measures how far each solution is from equilibrium within its restricted game."
  },
  {
    "title": "Being clear about what is solved",
    "text": "Full six-player poker is far too large to solve here. The app gives solver feedback only when a hand exactly matches a supported scenario, and labels everything else as unavailable."
  }
];

export default function MiraclePokerLabPage() {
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
            Personal Project
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-6xl">MIRACLE — Poker Strategy Lab</h1>

          <p className="mt-6 max-w-4xl text-xl leading-8 text-slate-400">
            A full-stack Texas Hold&apos;em study platform that combines a six-player poker engine, hand-history analysis, equity calculation, and decision training backed by solver results.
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
              href="https://miracle-poker-demo.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
            >
              Try the Live Demo →
            </a>

            <a
              href="https://github.com/DongtaiHuang/GTO-Solver-Miracle"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:border-slate-500 hover:bg-slate-900"
            >
              View Source on GitHub
            </a>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            No sign-up needed. The demo runs on free hosting, so the first load
            can take a minute or longer.
          </p>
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
              MIRACLE is an educational project, not a general-purpose solver. Solver results cover 37 reviewed decisions, and the opponents in the Trainer are rule-based bots. It involves no real-money play.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

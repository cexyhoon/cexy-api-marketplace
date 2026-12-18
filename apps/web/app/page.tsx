import { ArrowRight, Code2, Globe, Zap } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Discover APIs",
    description: "Explore APIs from official, third-party and community providers."
  },
  {
    icon: Code2,
    title: "Developer First",
    description: "Manage API keys, test endpoints and explore documentation."
  },
  {
    icon: Zap,
    title: "Unified Gateway",
    description: "Access multiple providers through one consistent interface."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-8 md:px-16">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-bold">
          <Code2 className="text-indigo-400" />
          TESSA
        </div>

        <span className="rounded-full border border-slate-700 px-4 py-2 text-xs text-slate-400">
          API MARKETPLACE
        </span>
      </nav>

      <section className="mx-auto max-w-5xl py-28 text-center">
        <div className="mb-6 inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
          The Developer API Platform
        </div>

        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
          One Gateway.
          <span className="block text-indigo-400">
            Endless APIs.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-400">
          Discover, publish and manage APIs from one unified developer platform.
          Build faster with Tessa API Marketplace.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 font-semibold hover:bg-indigo-400"
          >
            Explore Platform
            <ArrowRight size={18} />
          </a>
          <a
            href="https://github.com/cexyhoon/cexy-api-marketplace"
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold hover:bg-slate-900"
          >
            GitHub
          </a>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3"
      >
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7"
            >
              <Icon className="mb-5 text-indigo-400" size={30} />
              <h2 className="text-xl font-semibold">
                {feature.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-400">
                {feature.description}
              </p>
            </article>
          );
        })}
      </section>

      <footer className="mx-auto mt-24 max-w-6xl border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Tessa API Marketplace.
        Built for developers.
      </footer>
    </main>
  );
}

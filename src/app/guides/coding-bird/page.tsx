import { readFileSync } from "node:fs";
import Link from "next/link";
import { marked } from "marked";
import styles from "./guide.module.css";

export const metadata = {
  title: "Coding Bird documentation",
  description: "Install Coding Bird for VS Code, choose a local model, configure permissions and troubleshoot your workspace.",
};

// Only render the versioned Markdown checked into this repository.
const read = (name: string) => readFileSync("docs/coding-bird/" + name, "utf8");
const [intro, ...chapters] = read("README.md").replace(/^# Coding Bird\s*/, "").split(/^## /m);
const sections = [...chapters, "Release history\n" + read("CHANGELOG.md").replace(/^# Changelog/, "").replace(/^## /gm, "### ")].map(chapter => {
  const [heading, ...content] = chapter.split("\n");
  return {
    heading,
    id: heading.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    html: marked.parse(content.join("\n"), { async: false }),
  };
});

export default function Guide() {
  return (
    <article className="mx-auto max-w-6xl px-6 pb-32 pt-32">
      <Link href="/projects/coding-bird/" className="text-flux-400 hover:underline">← Coding Bird case study</Link>
      <header className="mb-12 mt-9 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-flux-400">VS Code · Developer guide</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">Coding Bird</h1>
        <div className={styles.copy} dangerouslySetInnerHTML={{ __html: marked.parse(intro, { async: false }) }} />
      </header>
      <div className="grid items-start gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label="Guide contents" className="grid min-w-0 gap-2 rounded-2xl border border-ink-600 bg-ink-900 p-5 lg:sticky lg:top-24 lg:max-h-[75vh] lg:overflow-auto">
          <h2 className="mb-2 font-semibold text-flux-400">In this guide</h2>
          {sections.map(s => <a key={s.id} className="text-sm text-mist-300 hover:text-flux-400" href={"#" + s.id}>{s.heading}</a>)}
        </nav>
        <div className="min-w-0 space-y-14">
          {sections.map(s => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-3xl font-semibold tracking-tight">{s.heading}</h2>
              <div className={styles.copy} dangerouslySetInnerHTML={{ __html: s.html }} />
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

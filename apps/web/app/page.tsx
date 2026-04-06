import { buildGenerationPrompt } from "@studioflow/prompts";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const previewPrompt = buildGenerationPrompt("Build a SaaS pricing section for an AI product studio.");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-16">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">StudioFlow AI</p>
        <h1 className="text-4xl font-semibold text-zinc-900">Production-ready foundation for AI + design workflows.</h1>
        <p className="max-w-3xl text-zinc-600">
          This web app will orchestrate generation jobs, team projects, and Webflow export pipelines.
        </p>
      </header>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-lg font-semibold text-zinc-900">Prompt preview</h2>
        <pre className="overflow-x-auto rounded-md bg-zinc-50 p-4 text-sm text-zinc-700">{previewPrompt}</pre>
      </section>

      <div className="flex gap-3">
        <Button>Generate section</Button>
        <Button variant="secondary">Open project</Button>
      </div>
    </main>
  );
}

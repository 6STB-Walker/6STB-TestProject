import { opsTooling, pastOperations } from '../../data/operations';

export const metadata = {
    title: 'Past Operations'
};

export default function PastOperationsPage() {
    return (
        <div className="flex flex-col gap-12 pb-20 sm:gap-16">
            <section className="flex flex-col gap-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Past operations</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Historical mission archive
                </h1>
                <p className="max-w-2xl text-lg text-slate-200/80">
                    Review recent missions, outcomes, and after-action summaries to inform upcoming deployments.
                </p>
            </section>

            <section className="grid gap-4 lg:grid-cols-3">
                {pastOperations.map((operation) => (
                    <div
                        key={operation.name}
                        className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5"
                    >
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{operation.theater}</p>
                            <h2 className="mt-3 text-2xl font-semibold text-white">{operation.name}</h2>
                            <p className="mt-2 text-sm text-slate-300">{operation.summary}</p>
                        </div>
                        <div className="mt-auto flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-300">
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                                {operation.outcome}
                            </span>
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{operation.date}</span>
                        </div>
                    </div>
                ))}
            </section>

            <section className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Archive tooling</p>
                    <h2 className="text-3xl font-semibold text-white">Supporting operations systems</h2>
                    <p className="max-w-2xl text-slate-300">
                        Keep past mission data synchronized with intel, supplies, and communications logs.
                    </p>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                    {opsTooling.map((tool) => (
                        <div key={tool.name} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                            <h3 className="text-xl font-semibold text-white">{tool.name}</h3>
                            <p className="mt-3 text-sm text-slate-300">{tool.description}</p>
                            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-400">{tool.detail}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

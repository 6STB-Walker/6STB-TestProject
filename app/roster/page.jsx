import { activityFeed, rosterElements } from '../../data/operations';

export const metadata = {
    title: 'Roster'
};

export default function RosterPage() {
    return (
        <div className="flex flex-col gap-12 pb-20 sm:gap-16">
            <section className="flex flex-col gap-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Roster</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Element roster and readiness
                </h1>
                <p className="max-w-2xl text-lg text-slate-200/80">
                    Click each element to reveal members, leadership, and mission role assignments.
                </p>
            </section>

            <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="flex flex-col gap-4">
                    {rosterElements.map((element) => (
                        <details
                            key={element.element}
                            className="group rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:border-white/30"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{element.element}</p>
                                    <h2 className="mt-2 text-xl font-semibold text-white">{element.role}</h2>
                                    <p className="mt-2 text-sm text-slate-300">Lead: {element.lead}</p>
                                </div>
                                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-lg text-white transition group-open:rotate-45">
                                    +
                                </span>
                            </summary>
                            <div className="mt-4 border-t border-white/10 pt-4">
                                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Members</p>
                                <ul className="mt-3 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                                    {element.members.map((member) => (
                                        <li key={member} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                                            {member}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </details>
                    ))}
                </div>
                <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-slate-900/90 p-6 shadow-[0_25px_80px_-60px_rgba(15,23,42,0.9)]">
                    <div className="flex flex-col gap-2">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Command pulse</p>
                        <h3 className="text-2xl font-semibold text-white">Recent activity feed</h3>
                    </div>
                    <div className="flex flex-col gap-4">
                        {activityFeed.map((item) => (
                            <div key={item.summary} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                                <p className="mt-2 text-sm text-slate-200">{item.summary}</p>
                                <p className="mt-3 text-xs text-slate-400">{item.time}</p>
                            </div>
                        ))}
                    </div>
                    <div className="rounded-2xl border border-dashed border-white/20 bg-slate-950/70 p-4 text-sm text-slate-300">
                        Next briefing window opens in 1 hour 15 minutes.
                    </div>
                </div>
            </section>
        </div>
    );
}

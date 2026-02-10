import { missionStatuses } from '../../data/operations';

export const metadata = {
    title: 'Mission Board'
};

export default function MissionBoardPage() {
    return (
        <div className="flex flex-col gap-12 pb-20 sm:gap-16">
            <section className="flex flex-col gap-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Mission board</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Live mission status</h1>
                <p className="max-w-2xl text-lg text-slate-200/80">
                    Monitor current operations and escalation levels in real time, with clear priorities and timing.
                </p>
            </section>

            <section className="grid gap-4 lg:grid-cols-3">
                {missionStatuses.map((mission) => (
                    <div
                        key={mission.name}
                        className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)]"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{mission.theater}</p>
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">
                                {mission.status}
                            </span>
                        </div>
                        <h2 className="mt-3 text-xl font-semibold text-white">{mission.name}</h2>
                        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                                Priority: {mission.priority}
                            </span>
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                                Next sync: {mission.eta}
                            </span>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}

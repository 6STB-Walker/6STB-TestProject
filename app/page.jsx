const featureLinks = [
    {
        title: 'Mission board',
        description: 'Review live status, priorities, and escalation timing.',
        href: '/mission-board',
        meta: 'Live mission status'
    },
    {
        title: 'Roster',
        description: 'Open each element to see leadership and member rosters.',
        href: '/roster',
        meta: 'Element readiness'
    },
    {
        title: 'Past operations',
        description: 'Scan historical missions, outcomes, and supporting notes.',
        href: '/past-operations',
        meta: 'Operations archive'
    }
];

export default function Page() {
    return (
        <div className="flex flex-col gap-16 pb-20 sm:gap-20">
            <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-12 shadow-[0_30px_120px_-70px_rgba(15,23,42,0.9)] sm:px-10 sm:py-16">
                <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.22),transparent_55%),radial-gradient(circle_at_70%_20%,rgba(244,114,182,0.18),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(250,204,21,0.18),transparent_55%)]" />
                <div className="relative flex flex-col gap-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-300/80">Joint Mission Grid</p>
                    <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        Mission status, roster intelligence, and unit readiness in one control room.
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200/80">
                        Track live operations, drill into each element, and coordinate across teams with a single
                        command interface designed for rapid situational awareness.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a className="btn btn-lg" href="/mission-board">
                            View mission board
                        </a>
                        <a className="btn btn-lg bg-transparent text-white ring-1 ring-white/30 hover:bg-white/10" href="/roster">
                            Explore roster
                        </a>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            <p className="text-sm text-slate-300">Active missions</p>
                            <p className="text-2xl font-semibold text-white">6</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            <p className="text-sm text-slate-300">Elements online</p>
                            <p className="text-2xl font-semibold text-white">12</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            <p className="text-sm text-slate-300">Alert level</p>
                            <p className="text-2xl font-semibold text-white">Tier 2</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="access" className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-[0_25px_80px_-60px_rgba(15,23,42,0.9)]">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Administrator access</p>
                        <h2 className="mt-2 text-3xl font-semibold text-white">Admin sign-in</h2>
                        <p className="mt-3 max-w-xl text-sm text-slate-300">
                            This console is read-only for members. Administrators can sign in to publish updates, manage
                            mission status, and assign roster changes.
                        </p>
                    </div>
                    <form className="grid gap-4">
                        <label className="grid gap-2 text-sm text-slate-300">
                            Admin email
                            <input
                                className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none"
                                type="email"
                                name="email"
                                placeholder="ops.admin@unit.example"
                                autoComplete="username"
                            />
                        </label>
                        <label className="grid gap-2 text-sm text-slate-300">
                            Access key
                            <input
                                className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none"
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                autoComplete="current-password"
                            />
                        </label>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                            <button className="btn btn-lg" type="button">
                                Sign in as admin
                            </button>
                            <span>Approved administrators only. Contact command to request access.</span>
                        </div>
                    </form>
                </div>
                <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-slate-900/80 p-6">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Member visibility</p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">Read-only member view</h3>
                        <p className="mt-3 text-sm text-slate-300">
                            Members can explore mission status, roster intelligence, and activity feeds, but editing
                            tools stay locked until an admin session is active.
                        </p>
                    </div>
                    <div className="grid gap-3 text-sm text-slate-200">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            Mission board updates are view-only.
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            Roster changes require administrator approval.
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            Tooling status cards refresh automatically for all members.
                        </div>
                    </div>
                </div>
            </section>

            <section className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Command navigation</p>
                    <h2 className="text-3xl font-semibold text-white">Open the mission workspace</h2>
                    <p className="max-w-2xl text-slate-300">
                        Each area now lives on its own page for faster loading and deeper detail. Choose a workspace
                        below to continue.
                    </p>
                </div>
                <div className="grid gap-4 lg:grid-cols-3">
                    {featureLinks.map((link) => (
                        <a
                            key={link.title}
                            href={link.href}
                            className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:border-white/30 hover:bg-slate-900/80"
                        >
                            <div>
                                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{link.meta}</p>
                                <h3 className="mt-3 text-2xl font-semibold text-white">{link.title}</h3>
                                <p className="mt-3 text-sm text-slate-300">{link.description}</p>
                            </div>
                            <span className="inline-flex items-center gap-2 text-sm text-cyan-200">
                                Enter workspace
                                <span className="text-lg transition group-hover:translate-x-1">→</span>
                            </span>
                        </a>
                    ))}
                </div>
            </section>
        </div>
    );
}

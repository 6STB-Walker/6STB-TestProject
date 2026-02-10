import Link from 'next/link';

const navItems = [
    { linkText: 'Mission Board', href: '/mission-board' },
    { linkText: 'Roster', href: '/roster' },
    { linkText: 'Past Operations', href: '/past-operations' }
];

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-6 pt-6 pb-10 sm:pt-10">
            <Link href="/" className="text-lg font-semibold uppercase tracking-[0.3em] text-white no-underline">
                ORBAT ATLAS
            </Link>
            {!!navItems?.length && (
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-300">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href} className="inline-flex px-2 py-1 no-underline hover:text-white">
                                {item.linkText}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
            <div className="ml-auto flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                Secure Connect
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
        </nav>
    );
}

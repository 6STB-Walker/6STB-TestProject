import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';

export const metadata = {
    title: {
        template: '%s | Orbat Atlas',
        default: 'Orbat Atlas'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-slate-100 site-background">
                <div className="relative z-10 flex min-h-screen flex-col bg-noise px-6 sm:px-12">
                    <div className="flex w-full max-w-6xl grow flex-col mx-auto">
                        <Header />
                        <main className="grow">{children}</main>
                        <Footer />
                    </div>
                </div>
            </body>
        </html>
    );
}

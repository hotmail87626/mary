import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import WhatsAppButton from '../components/WhatsAppButton';
import { Raleway, Lato } from 'next/font/google';

const raleway = Raleway({
    subsets: ['latin'],
    variable: '--font-raleway',
    display: 'swap',
});

const lato = Lato({
    subsets: ['latin'],
    weight: ['100', '300', '400', '700', '900'],
    variable: '--font-lato',
    display: 'swap',
});

export const metadata = {
    title: {
        template: '%s | Maryland Realty',
        default: 'Maryland Realty - Modern Real Estate Services',
    },
    description: 'Maryland Realty offers full-service real estate representation for buyers, sellers, and investors. Experience transparent pricing and data-driven results.',
    keywords: ['Real Estate', 'Maryland', 'Buying', 'Selling', 'Investing', 'Realtor', 'Homes for Sale'],
    metadataBase: new URL('https://marylandrealty.com'), // Replace with actual domain
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${raleway.variable} ${lato.variable}`} suppressHydrationWarning>
            <body className="bg-slate-50 text-slate-900 antialiased selection:bg-primary/20 selection:text-primary">
                <Navbar />
                <PageTransition>
                    {children}
                </PageTransition>
                <Footer />
                <WhatsAppButton />
            </body>
        </html>
    );
}

import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Page Not Found</h2>
            <p className="text-slate-600 mb-8 max-w-md">
                Sorry, we couldn't find the page you were looking for. It might have been moved or doesn't exist.
            </p>
            <Link
                href="/"
                className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
            >
                Return Home
            </Link>
        </div>
    );
}

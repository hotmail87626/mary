import ServiceDetail from '@/components/ServiceDetail';
import { Metadata } from 'next';

export function generateStaticParams() {
    return [
        { id: 'buyers' },
        { id: 'sellers' },
        { id: 'investors' },
        { id: 'construction' },
        { id: 'renovation' },
        { id: 'documentation' }
    ];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    // Capitalize for title
    const title = id.charAt(0).toUpperCase() + id.slice(1);

    return {
        title: `${title} Services`,
        description: `Professional ${id} services offered by Maryland Realty.`,
    };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <ServiceDetail id={id} />;
}

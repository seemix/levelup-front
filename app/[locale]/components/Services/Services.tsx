import SectionHeader from '@/app/[locale]/components/SectionHeader/SectionHeader';
import { fetchApi } from '@/app/[locale]/lib/api';
import SingleServiceCard from './SingleServiceCard/SingleServiceCard';
import type { CatalogService, ServiceGroup } from './serviceType';

type ServiceDoc = { id: string; name: string; durationMinutes: number };

/** Cards on the landing page: active services (sorted by `order` on the server) split evenly. */
const MAX_CARDS = 3;

async function loadGroups(locale: string): Promise<ServiceGroup[]> {
    try {
        const { docs } = await fetchApi<{ docs: ServiceDoc[] }>(
            `/services?locale=${locale}&depth=0&limit=0&sort=order&where[active][equals]=true&select[name]=true&select[durationMinutes]=true`,
        );
        const services: CatalogService[] = docs.map(({ id, name, durationMinutes }) => ({ id, name, durationMinutes }));
        const cards = Math.min(MAX_CARDS, services.length);
        const size = Math.ceil(services.length / Math.max(cards, 1));
        return Array.from({ length: cards }, (_, index) => ({
            id: String(index),
            services: services.slice(index * size, (index + 1) * size),
        })).filter((group) => group.services.length > 0);
    } catch {
        return [];
    }
}

export default async function Services({ locale }: { locale: string }) {
    const groups = await loadGroups(locale);
    return (
        <section id={'services'}>
            <div className={'overlay'} />
            <SectionHeader caption={'ourServices'} />
            <div className={'cards_wrapper'}>
                {groups.map((group, index) => (
                    <SingleServiceCard group={group} index={index} key={group.id} />
                ))}
            </div>
        </section>
    );
}

import SectionHeader from '@/app/[locale]/components/SectionHeader/SectionHeader';
import { fetchApi } from '@/app/[locale]/lib/api';
import SingleServiceCard from './SingleServiceCard/SingleServiceCard';
import type { CatalogService, ServiceGroup } from './serviceType';

type CategoryDoc = { id: string; name: string };
type ServiceDoc = { id: string; name: string; durationMinutes: number; category?: string | null };

const NO_CATEGORY = 'none';

/** Active services grouped by active categories (both sorted by `order` on the server). */
async function loadGroups(locale: string): Promise<ServiceGroup[]> {
    try {
        const [categories, services] = await Promise.all([
            fetchApi<{ docs: CategoryDoc[] }>(
                `/service-categories?locale=${locale}&depth=0&limit=0&sort=order&where[active][equals]=true&select[name]=true`,
            ),
            fetchApi<{ docs: ServiceDoc[] }>(
                `/services?locale=${locale}&depth=0&limit=0&sort=order&where[active][equals]=true&select[name]=true&select[durationMinutes]=true&select[category]=true`,
            ),
        ]);

        const byCategory = new Map<string, CatalogService[]>();
        for (const { id, name, durationMinutes, category } of services.docs) {
            const key = category ?? NO_CATEGORY;
            byCategory.set(key, [...(byCategory.get(key) ?? []), { id, name, durationMinutes }]);
        }

        const ids = [...categories.docs.map((item) => item.id), NO_CATEGORY];
        return ids.flatMap((id) => {
            const items = byCategory.get(id);
            return items?.length ? [{ id, services: items }] : [];
        });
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

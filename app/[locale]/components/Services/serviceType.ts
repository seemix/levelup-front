export type CatalogService = {
    id: string;
    name: string;
    durationMinutes: number;
};

export type ServiceGroup = {
    id: string;
    services: CatalogService[];
};

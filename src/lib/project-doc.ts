import type { Localized } from "$lib/i18n";

export interface ProjectDocLink {
    label: Localized;
    href: string;
}

export interface ProjectDocMeta {
    name: Localized;
    date: string;
    stack: string;
    path: string;
    links: ProjectDocLink[];
    title: Localized;
    description: Localized;
    placeholder: Localized;
}

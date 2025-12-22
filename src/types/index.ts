import { LucideIcon } from 'lucide-react';

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    profile_photo_path?: string;
    profile_photo_url?: string;
    avatar?: string; // Added for frontend compatibility
    created_at?: string;
    updated_at?: string;
    [key: string]: any; // Allow loose typing to ease migration
}

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    [key: string]: unknown;
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: Auth;
    errors: Record<string, string>;
    jetstream?: {
        managesProfilePhotos: boolean;
        hasApiFeatures: boolean;
        hasTeamFeatures: boolean;
        managesAccountDeletion: boolean;
    };
    [key: string]: unknown;
};

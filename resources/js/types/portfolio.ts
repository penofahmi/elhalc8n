export interface Setting {
    id?: number;
    site_title: string;
    hero_title: string | null;
    about_text: string | null;
    avatar_url: string | null;
    cv_url: string | null;
    meta_title: string | null;
    meta_description: string | null;
}

export interface SocialLink {
    id: number;
    platform: string;
    url: string;
    icon_class: string | null;
    is_active: boolean;
    order_number: number;
}

export interface Skill {
    id: number;
    name: string;
    category: string;
    percentage: number;
    icon_url: string | null;
    order_number: number;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    tagline: string | null;
    description: string | null;
    thumbnail_url: string | null;
    app_url: string | null;
    demo_url: string | null;
    launch_status: 'live' | 'beta' | 'coming_soon';
    pricing_label: string | null;
    highlights: string[] | null;
    is_featured: boolean;
    status: 'draft' | 'published';
    order_number: number;
}

export interface Project {
    id: number;
    category_id: number;
    category?: Category;
    title: string;
    slug: string;
    content: string;
    thumbnail_url: string | null;
    demo_url: string | null;
    repo_url: string | null;
    status: string;
    published_at: string | null;
    skills: Skill[];
}

export interface Experience {
    id: number;
    type: 'education' | 'work';
    title: string;
    institution: string;
    start_date: string;
    end_date: string | null;
    description: string;
    order_number: number;
}

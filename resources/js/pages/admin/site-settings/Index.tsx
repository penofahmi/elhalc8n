import { Head, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import type { Setting, SocialLink } from '@/types/portfolio';
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from '@/components/ui/glass-card';
import { GlassTable, GlassTableHeader, GlassTableRow, GlassTableHead, GlassTableBody, GlassTableCell } from '@/components/ui/glass-table';
import { ConfirmModal } from '@/components/ui/confirm-modal';
import { ExternalLink, Plus, Save, Trash2, Edit, X } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Site Settings', href: '/admin/site-settings' },
];

export default function SiteSettingsIndex({
    setting,
    socialLinks,
}: {
    setting: Setting;
    socialLinks: SocialLink[];
}) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [editingLink, setEditingLink] = useState<SocialLink | null>(null);

    const siteForm = useForm({
        site_title: setting?.site_title || '',
        hero_title: setting?.hero_title || '',
        about_text: setting?.about_text || '',
        cv_url: setting?.cv_url || '',
        meta_title: setting?.meta_title || '',
        meta_description: setting?.meta_description || '',
        avatar: null as File | null,
    });

    const socialForm = useForm({
        platform: '',
        url: '',
        icon_class: '',
        is_active: true,
        order_number: '' as string | number,
    });

    const submitSiteSettings: FormEventHandler = (e) => {
        e.preventDefault();
        siteForm.post('/admin/site-settings', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const startEditSocial = (link: SocialLink) => {
        setEditingLink(link);
        socialForm.setData({
            platform: link.platform,
            url: link.url,
            icon_class: link.icon_class || '',
            is_active: link.is_active,
            order_number: link.order_number,
        });
    };

    const cancelEditSocial = () => {
        setEditingLink(null);
        socialForm.reset();
    };

    const submitSocial: FormEventHandler = (e) => {
        e.preventDefault();
        if (editingLink) {
            socialForm.put(`/admin/social-links/${editingLink.id}`, {
                preserveScroll: true,
                onSuccess: () => cancelEditSocial(),
            });
        } else {
            socialForm.post('/admin/social-links', {
                preserveScroll: true,
                onSuccess: () => socialForm.reset(),
            });
        }
    };

    const executeDeleteSocial = () => {
        if (deleteId) {
            router.delete(`/admin/social-links/${deleteId}`, { preserveScroll: true });
            setDeleteId(null);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Site Settings & Social Links | Elhalc8n OS" />

            <div className="flex flex-col gap-6 p-4 sm:p-6 w-full max-w-6xl mx-auto">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-wide">Site Settings & Social Links</h1>
                    <p className="text-sm text-gray-400">
                        Configure your portfolio branding, hero copy, SEO metadata, and social links shown on the public hub.
                    </p>
                </div>

                {/* Branding & SEO Settings */}
                <GlassCard>
                    <GlassCardHeader>
                        <GlassCardTitle>Brand Identity & SEO</GlassCardTitle>
                    </GlassCardHeader>
                    <GlassCardContent>
                        <form onSubmit={submitSiteSettings} className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Site Title</label>
                                    <input
                                        type="text"
                                        value={siteForm.data.site_title}
                                        onChange={(e) => siteForm.setData('site_title', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="Elhalc8n Space"
                                    />
                                    {siteForm.errors.site_title && (
                                        <span className="text-red-400 text-xs">{siteForm.errors.site_title}</span>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Hero Title</label>
                                    <input
                                        type="text"
                                        value={siteForm.data.hero_title}
                                        onChange={(e) => siteForm.setData('hero_title', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="Peno Fahmi — Builder & Engineer."
                                    />
                                    {siteForm.errors.hero_title && (
                                        <span className="text-red-400 text-xs">{siteForm.errors.hero_title}</span>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#00FF41]">About / Bio Text</label>
                                <textarea
                                    rows={4}
                                    value={siteForm.data.about_text}
                                    onChange={(e) => siteForm.setData('about_text', e.target.value)}
                                    className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50 resize-none"
                                    placeholder="Describe yourself and your SaaS studio..."
                                />
                                {siteForm.errors.about_text && (
                                    <span className="text-red-400 text-xs">{siteForm.errors.about_text}</span>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">CV / Resume URL (Optional)</label>
                                    <input
                                        type="url"
                                        value={siteForm.data.cv_url}
                                        onChange={(e) => siteForm.setData('cv_url', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="https://..."
                                    />
                                    {siteForm.errors.cv_url && (
                                        <span className="text-red-400 text-xs">{siteForm.errors.cv_url}</span>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Avatar Image (Optional)</label>
                                    <div className="flex items-center gap-3">
                                        {setting?.avatar_url && (
                                            <img
                                                src={setting.avatar_url}
                                                alt="Avatar"
                                                className="h-11 w-11 rounded-full object-cover border border-white/20"
                                            />
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                siteForm.setData('avatar', e.target.files ? e.target.files[0] : null)
                                            }
                                            className="flex-1 bg-black/40 border border-white/10 rounded p-2 text-white text-sm file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#00FF41] file:text-black cursor-pointer"
                                        />
                                    </div>
                                    {siteForm.errors.avatar && (
                                        <span className="text-red-400 text-xs">{siteForm.errors.avatar}</span>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">SEO Meta Title</label>
                                    <input
                                        type="text"
                                        value={siteForm.data.meta_title}
                                        onChange={(e) => siteForm.setData('meta_title', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">SEO Meta Description</label>
                                    <input
                                        type="text"
                                        value={siteForm.data.meta_description}
                                        onChange={(e) => siteForm.setData('meta_description', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <button
                                    type="submit"
                                    disabled={siteForm.processing}
                                    className="flex items-center gap-2 bg-[#00FF41] hover:bg-[#00cc33] text-black px-6 py-2.5 rounded-md font-bold transition-all disabled:opacity-50"
                                >
                                    <Save className="w-4 h-4" />
                                    {siteForm.processing ? 'Saving...' : 'Save Site Settings'}
                                </button>
                            </div>
                        </form>
                    </GlassCardContent>
                </GlassCard>

                {/* Social Links */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <GlassCard className="lg:col-span-1">
                        <GlassCardHeader className="flex flex-row items-center justify-between">
                            <GlassCardTitle>{editingLink ? 'Edit Social Link' : 'Add Social Link'}</GlassCardTitle>
                            {editingLink && (
                                <button
                                    type="button"
                                    onClick={cancelEditSocial}
                                    className="text-gray-400 hover:text-white"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </GlassCardHeader>
                        <GlassCardContent>
                            <form onSubmit={submitSocial} className="flex flex-col gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-medium text-[#00FF41]">Platform</label>
                                    <input
                                        type="text"
                                        value={socialForm.data.platform}
                                        onChange={(e) => socialForm.setData('platform', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="GitHub, LinkedIn, X, Instagram"
                                    />
                                    {socialForm.errors.platform && (
                                        <span className="text-red-400 text-xs">{socialForm.errors.platform}</span>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-medium text-[#00FF41]">Profile URL</label>
                                    <input
                                        type="url"
                                        value={socialForm.data.url}
                                        onChange={(e) => socialForm.setData('url', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="https://github.com/penoFahmi"
                                    />
                                    {socialForm.errors.url && (
                                        <span className="text-red-400 text-xs">{socialForm.errors.url}</span>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-medium text-[#00FF41]">Order</label>
                                        <input
                                            type="number"
                                            value={socialForm.data.order_number}
                                            onChange={(e) => socialForm.setData('order_number', e.target.value)}
                                            className="bg-black/40 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#00FF41]/50"
                                            placeholder="1"
                                        />
                                    </div>
                                    <div className="flex items-end pb-2">
                                        <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={socialForm.data.is_active}
                                                onChange={(e) => socialForm.setData('is_active', e.target.checked)}
                                                className="accent-[#00FF41]"
                                            />
                                            Active
                                        </label>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={socialForm.processing}
                                    className="flex items-center justify-center gap-2 bg-[#00FF41] hover:bg-[#00cc33] text-black px-4 py-2 rounded-md font-semibold text-sm transition-all disabled:opacity-50"
                                >
                                    {editingLink ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    {editingLink ? 'Update Link' : 'Add Social Link'}
                                </button>
                            </form>
                        </GlassCardContent>
                    </GlassCard>

                    <GlassCard className="lg:col-span-2">
                        <GlassCardHeader>
                            <GlassCardTitle>Social Links</GlassCardTitle>
                        </GlassCardHeader>
                        <GlassCardContent>
                            <GlassTable>
                                <GlassTableHeader>
                                    <GlassTableRow>
                                        <GlassTableHead>Order</GlassTableHead>
                                        <GlassTableHead>Platform</GlassTableHead>
                                        <GlassTableHead>URL</GlassTableHead>
                                        <GlassTableHead>Status</GlassTableHead>
                                        <GlassTableHead className="text-right">Actions</GlassTableHead>
                                    </GlassTableRow>
                                </GlassTableHeader>
                                <GlassTableBody>
                                    {socialLinks.length === 0 ? (
                                        <GlassTableRow>
                                            <GlassTableCell colSpan={5} className="text-center py-8 text-gray-500">
                                                No social links configured yet.
                                            </GlassTableCell>
                                        </GlassTableRow>
                                    ) : (
                                        socialLinks.map((link) => (
                                            <GlassTableRow key={link.id}>
                                                <GlassTableCell className="text-gray-400">{link.order_number}</GlassTableCell>
                                                <GlassTableCell className="font-medium text-white">{link.platform}</GlassTableCell>
                                                <GlassTableCell>
                                                    <a
                                                        href={link.url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-1 text-xs text-gray-300 hover:text-[#00FF41]"
                                                    >
                                                        <span className="truncate max-w-[200px]">{link.url}</span>
                                                        <ExternalLink className="w-3 h-3 shrink-0" />
                                                    </a>
                                                </GlassTableCell>
                                                <GlassTableCell>
                                                    <span
                                                        className={`px-2 py-0.5 rounded text-xs ${
                                                            link.is_active
                                                                ? 'bg-[#00FF41]/20 text-[#00FF41]'
                                                                : 'bg-gray-500/20 text-gray-400'
                                                        }`}
                                                    >
                                                        {link.is_active ? 'ACTIVE' : 'HIDDEN'}
                                                    </span>
                                                </GlassTableCell>
                                                <GlassTableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => startEditSocial(link)}
                                                            className="p-2 hover:bg-white/10 rounded transition-colors text-blue-400"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setDeleteId(link.id)}
                                                            className="p-2 hover:bg-white/10 rounded transition-colors text-red-500"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </GlassTableCell>
                                            </GlassTableRow>
                                        ))
                                    )}
                                </GlassTableBody>
                            </GlassTable>
                        </GlassCardContent>
                    </GlassCard>
                </div>
            </div>

            <ConfirmModal
                isOpen={deleteId !== null}
                onClose={() => setDeleteId(null)}
                onConfirm={executeDeleteSocial}
                title="Delete Social Link"
                message="Are you sure you want to remove this social link?"
            />
        </AppLayout>
    );
}

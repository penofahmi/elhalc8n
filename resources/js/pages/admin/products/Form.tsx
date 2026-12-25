import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import type { Product } from '@/types/portfolio';
import { GlassCard, GlassCardContent } from '@/components/ui/glass-card';
import { Save, ArrowLeft } from 'lucide-react';
import { FormEventHandler } from 'react';

export default function ProductForm({ product }: { product: Product | null }) {
    const isEdit = !!product;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Products (SaaS)', href: '/admin/products' },
        { title: isEdit ? 'Edit Product' : 'New Product', href: '#' },
    ];

    const { data, setData, post, processing, errors } = useForm({
        name: product?.name || '',
        slug: product?.slug || '',
        tagline: product?.tagline || '',
        description: product?.description || '',
        app_url: product?.app_url || '',
        demo_url: product?.demo_url || '',
        launch_status: product?.launch_status || ('coming_soon' as Product['launch_status']),
        pricing_label: product?.pricing_label || '',
        highlights: product?.highlights?.join('\n') || '',
        is_featured: product?.is_featured ?? true,
        status: product?.status || ('published' as Product['status']),
        order_number: product?.order_number ?? '',
        thumbnail: null as File | null,
        _method: isEdit ? 'put' : 'post',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (isEdit && product) {
            post(`/admin/products/${product.id}`, { forceFormData: true });
        } else {
            post('/admin/products', { forceFormData: true });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${isEdit ? 'Edit' : 'New'} Product | Elhalc8n OS`} />

            <div className="flex flex-col gap-6 p-4 sm:p-6 w-full max-w-4xl mx-auto">
                <div className="flex items-center gap-4">
                    <Link href="/admin/products" className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-2xl font-bold text-white tracking-wide">
                        {isEdit ? 'Edit SaaS Product' : 'Add SaaS Product'}
                    </h1>
                </div>

                <GlassCard>
                    <GlassCardContent className="pt-6">
                        <form onSubmit={submit} className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Product Name</label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="e.g. Hadirku SaaS"
                                    />
                                    {errors.name && <span className="text-red-400 text-xs">{errors.name}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Slug (Optional)</label>
                                    <input
                                        type="text"
                                        value={data.slug}
                                        onChange={(e) => setData('slug', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="hadirku-saas"
                                    />
                                    {errors.slug && <span className="text-red-400 text-xs">{errors.slug}</span>}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#00FF41]">Tagline</label>
                                <input
                                    type="text"
                                    value={data.tagline}
                                    onChange={(e) => setData('tagline', e.target.value)}
                                    className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                    placeholder="Sistem Absensi & Manajemen Kehadiran Cloud untuk UMKM"
                                />
                                {errors.tagline && <span className="text-red-400 text-xs">{errors.tagline}</span>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Release Stage</label>
                                    <select
                                        value={data.launch_status}
                                        onChange={(e) => setData('launch_status', e.target.value as Product['launch_status'])}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                    >
                                        <option value="live" className="bg-gray-900">Live</option>
                                        <option value="beta" className="bg-gray-900">Beta</option>
                                        <option value="coming_soon" className="bg-gray-900">Coming Soon</option>
                                    </select>
                                    {errors.launch_status && <span className="text-red-400 text-xs">{errors.launch_status}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Pricing / Access Label</label>
                                    <input
                                        type="text"
                                        value={data.pricing_label}
                                        onChange={(e) => setData('pricing_label', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="e.g. Free & Pro, Early Access"
                                    />
                                    {errors.pricing_label && <span className="text-red-400 text-xs">{errors.pricing_label}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Display Order</label>
                                    <input
                                        type="number"
                                        value={data.order_number}
                                        onChange={(e) => setData('order_number', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="1"
                                    />
                                    {errors.order_number && <span className="text-red-400 text-xs">{errors.order_number}</span>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">App URL (Subdomain / Domain SaaS)</label>
                                    <input
                                        type="url"
                                        value={data.app_url}
                                        onChange={(e) => setData('app_url', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="https://hadirku.elhalc8n.space"
                                    />
                                    {errors.app_url && <span className="text-red-400 text-xs">{errors.app_url}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[#00FF41]">Demo / Docs URL (Optional)</label>
                                    <input
                                        type="url"
                                        value={data.demo_url}
                                        onChange={(e) => setData('demo_url', e.target.value)}
                                        className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50"
                                        placeholder="https://demo.hadirku.elhalc8n.space"
                                    />
                                    {errors.demo_url && <span className="text-red-400 text-xs">{errors.demo_url}</span>}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#00FF41]">Product Cover / Screenshot</label>
                                {product?.thumbnail_url && (
                                    <div className="mb-2">
                                        <img
                                            src={product.thumbnail_url}
                                            alt={product.name}
                                            className="h-32 rounded border border-white/20 object-cover"
                                        />
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('thumbnail', e.target.files ? e.target.files[0] : null)}
                                    className="bg-black/40 border border-white/10 rounded p-2 text-white file:mr-4 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#00FF41] file:text-black hover:file:bg-[#00cc33] cursor-pointer"
                                />
                                {errors.thumbnail && <span className="text-red-400 text-xs">{errors.thumbnail}</span>}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#00FF41]">Description</label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={4}
                                    className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50 resize-none"
                                    placeholder="Jelaskan masalah yang diselesaikan oleh layanan SaaS ini..."
                                />
                                {errors.description && <span className="text-red-400 text-xs">{errors.description}</span>}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[#00FF41]">Key Highlights (1 fitur per baris)</label>
                                <textarea
                                    value={data.highlights}
                                    onChange={(e) => setData('highlights', e.target.value)}
                                    rows={4}
                                    className="bg-black/40 border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-[#00FF41]/50 font-mono text-sm"
                                    placeholder={"Absensi GPS & Validasi Lokasi\nManajemen Shift & Cuti Otomatis\nExport Laporan Excel & PDF"}
                                />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-white/10">
                                <div className="flex flex-wrap items-center gap-6">
                                    <div className="flex items-center gap-2">
                                        <label className="text-sm font-medium text-gray-300">Visibility:</label>
                                        <select
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value as Product['status'])}
                                            className="bg-black/40 border border-white/10 rounded p-1.5 text-sm text-white focus:outline-none focus:border-[#00FF41]/50"
                                        >
                                            <option value="draft" className="bg-gray-900">Draft</option>
                                            <option value="published" className="bg-gray-900">Published</option>
                                        </select>
                                    </div>
                                    <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={data.is_featured}
                                            onChange={(e) => setData('is_featured', e.target.checked)}
                                            className="rounded border-white/20 accent-[#00FF41]"
                                        />
                                        Featured on homepage
                                    </label>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center gap-2 bg-[#00FF41] hover:bg-[#00cc33] text-black px-6 py-2.5 rounded-md font-bold transition-all disabled:opacity-50"
                                >
                                    <Save className="w-4 h-4" />
                                    {processing ? 'Saving...' : 'Save Product'}
                                </button>
                            </div>
                        </form>
                    </GlassCardContent>
                </GlassCard>
            </div>
        </AppLayout>
    );
}

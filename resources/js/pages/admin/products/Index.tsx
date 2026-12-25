import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import type { Product } from '@/types/portfolio';
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from '@/components/ui/glass-card';
import { GlassTable, GlassTableHeader, GlassTableRow, GlassTableHead, GlassTableBody, GlassTableCell } from '@/components/ui/glass-table';
import { Plus, Trash2, Edit, Search, ExternalLink, Star } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { ConfirmModal } from '@/components/ui/confirm-modal';
import { Pagination } from '@/components/ui/pagination';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Products (SaaS)', href: '/admin/products' },
];

const launchStatusMeta: Record<Product['launch_status'], { label: string; className: string }> = {
    live: { label: 'LIVE', className: 'bg-[#00FF41]/20 text-[#00FF41] border border-[#00FF41]/30' },
    beta: { label: 'BETA', className: 'bg-blue-500/20 text-blue-400 border border-blue-500/30' },
    coming_soon: { label: 'COMING SOON', className: 'bg-amber-500/20 text-amber-400 border border-amber-500/30' },
};

export default function ProductIndex({ products, filters }: any) {
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [search, setSearch] = useState(filters?.search || '');
    const [status, setStatus] = useState(filters?.status || '');
    const [launchStatus, setLaunchStatus] = useState(filters?.launch_status || '');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        const timer = setTimeout(() => {
            router.get(
                '/admin/products',
                { search, status, launch_status: launchStatus },
                { preserveState: true, preserveScroll: true, replace: true }
            );
        }, 300);
        return () => clearTimeout(timer);
    }, [search, status, launchStatus]);

    const executeDelete = () => {
        if (deleteId) {
            router.delete(`/admin/products/${deleteId}`);
            setDeleteId(null);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="SaaS Products CMS | Elhalc8n OS" />

            <div className="flex flex-col gap-6 p-4 sm:p-6 w-full max-w-7xl mx-auto">
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-wide">SaaS Products & Services</h1>
                        <p className="text-sm text-gray-400">Manage products published on your hub (e.g. Hadirku SaaS, ERP Repair SaaS).</p>
                    </div>
                    <Link
                        href="/admin/products/create"
                        className="flex items-center gap-2 bg-[#00FF41] hover:bg-[#00cc33] text-black px-4 py-2 rounded-md font-medium transition-all"
                    >
                        <Plus className="w-4 h-4" />
                        New Product
                    </Link>
                </div>

                <div className="bg-white/5 border border-white/10 p-3 rounded-2xl backdrop-blur-md flex flex-col sm:flex-row gap-3 shadow-lg">
                    <div className="relative flex-1">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search products or taglines..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00FF41]/30 focus:border-[#00FF41]/50 transition-all shadow-inner"
                        />
                    </div>
                    <div className="w-full sm:w-48">
                        <select
                            value={launchStatus}
                            onChange={(e) => setLaunchStatus(e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00FF41]/30 focus:border-[#00FF41]/50 transition-all cursor-pointer"
                        >
                            <option value="" className="bg-gray-900">All Release Stages</option>
                            <option value="live" className="bg-gray-900">Live</option>
                            <option value="beta" className="bg-gray-900">Beta</option>
                            <option value="coming_soon" className="bg-gray-900">Coming Soon</option>
                        </select>
                    </div>
                    <div className="w-full sm:w-44">
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00FF41]/30 focus:border-[#00FF41]/50 transition-all cursor-pointer"
                        >
                            <option value="" className="bg-gray-900">All Visibility</option>
                            <option value="published" className="bg-gray-900">Published</option>
                            <option value="draft" className="bg-gray-900">Draft</option>
                        </select>
                    </div>
                </div>

                <GlassCard>
                    <GlassCardHeader>
                        <GlassCardTitle>All Products</GlassCardTitle>
                    </GlassCardHeader>
                    <GlassCardContent>
                        <GlassTable>
                            <GlassTableHeader>
                                <GlassTableRow>
                                    <GlassTableHead>Order</GlassTableHead>
                                    <GlassTableHead>Product</GlassTableHead>
                                    <GlassTableHead>Stage</GlassTableHead>
                                    <GlassTableHead>Visibility</GlassTableHead>
                                    <GlassTableHead>Links</GlassTableHead>
                                    <GlassTableHead className="text-right">Actions</GlassTableHead>
                                </GlassTableRow>
                            </GlassTableHeader>
                            <GlassTableBody>
                                {products.data.length === 0 ? (
                                    <GlassTableRow>
                                        <GlassTableCell colSpan={6} className="text-center py-8 text-gray-500">
                                            No products found. Add your first SaaS product!
                                        </GlassTableCell>
                                    </GlassTableRow>
                                ) : (
                                    products.data.map((product: Product) => {
                                        const stage = launchStatusMeta[product.launch_status] ?? launchStatusMeta.coming_soon;
                                        return (
                                            <GlassTableRow key={product.id}>
                                                <GlassTableCell className="text-gray-400">{product.order_number}</GlassTableCell>
                                                <GlassTableCell>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium text-white">{product.name}</span>
                                                        {product.is_featured && (
                                                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                                        )}
                                                    </div>
                                                    {product.tagline && (
                                                        <p className="text-xs text-gray-400 line-clamp-1 max-w-md">{product.tagline}</p>
                                                    )}
                                                </GlassTableCell>
                                                <GlassTableCell>
                                                    <span className={`px-2 py-1 rounded text-[11px] font-semibold ${stage.className}`}>
                                                        {stage.label}
                                                    </span>
                                                </GlassTableCell>
                                                <GlassTableCell>
                                                    <span className={`px-2 py-1 rounded text-xs ${product.status === 'published' ? 'bg-[#00FF41]/20 text-[#00FF41]' : 'bg-yellow-500/20 text-yellow-500'}`}>
                                                        {product.status.toUpperCase()}
                                                    </span>
                                                </GlassTableCell>
                                                <GlassTableCell>
                                                    <div className="flex items-center gap-2 text-xs">
                                                        {product.app_url ? (
                                                            <a
                                                                href={product.app_url}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="inline-flex items-center gap-1 text-[#00FF41] hover:underline"
                                                            >
                                                                App <ExternalLink className="w-3 h-3" />
                                                            </a>
                                                        ) : (
                                                            <span className="text-gray-500">-</span>
                                                        )}
                                                    </div>
                                                </GlassTableCell>
                                                <GlassTableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Link
                                                            href={`/admin/products/${product.id}/edit`}
                                                            className="p-2 hover:bg-white/10 rounded transition-colors text-blue-400"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Link>
                                                        <button
                                                            onClick={() => setDeleteId(product.id)}
                                                            className="p-2 hover:bg-white/10 rounded transition-colors text-red-500"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </GlassTableCell>
                                            </GlassTableRow>
                                        );
                                    })
                                )}
                            </GlassTableBody>
                        </GlassTable>
                    </GlassCardContent>
                </GlassCard>

                <Pagination links={products.links} />
            </div>

            <ConfirmModal
                isOpen={deleteId !== null}
                onClose={() => setDeleteId(null)}
                onConfirm={executeDelete}
                title="Delete Product"
                message="Are you sure you want to delete this SaaS product?"
            />
        </AppLayout>
    );
}

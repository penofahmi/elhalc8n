import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { dashboard } from '@/routes';
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from '@/components/ui/glass-card';
import { GlassTable, GlassTableHeader, GlassTableRow, GlassTableHead, GlassTableBody, GlassTableCell } from '@/components/ui/glass-table';
import { Activity, Briefcase, MessageSquare, Rocket, Star } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ stats, recentMessages, systemLogs }: any) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard | Elhalc8n OS" />
            <div className="flex flex-col gap-6 p-4 sm:p-6 w-full max-w-7xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-wide">Command Center</h1>
                        <p className="text-sm text-gray-400">Overview of your SaaS products, portfolio projects, and inbox.</p>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] text-xs font-mono">
                        <Activity className="h-3.5 w-3.5" />
                        SYSTEM {stats.systemStatus}
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Link href="/admin/products" className="block">
                        <GlassCard className="hover:border-[#00FF41]/40 transition-colors">
                            <GlassCardHeader className="flex flex-row items-center justify-between pb-2">
                                <GlassCardTitle className="text-sm font-medium">SaaS Products</GlassCardTitle>
                                <Rocket className="h-4 w-4 text-[#00FF41]" />
                            </GlassCardHeader>
                            <GlassCardContent>
                                <div className="text-2xl font-bold text-white">{stats.totalProducts ?? 0}</div>
                                <p className="text-xs text-muted-foreground mt-1">Apps & services catalog</p>
                            </GlassCardContent>
                        </GlassCard>
                    </Link>

                    <Link href="/admin/projects" className="block">
                        <GlassCard className="hover:border-[#00FF41]/40 transition-colors">
                            <GlassCardHeader className="flex flex-row items-center justify-between pb-2">
                                <GlassCardTitle className="text-sm font-medium">Total Projects</GlassCardTitle>
                                <Briefcase className="h-4 w-4 text-[#00FF41]" />
                            </GlassCardHeader>
                            <GlassCardContent>
                                <div className="text-2xl font-bold text-white">{stats.totalProjects}</div>
                                <p className="text-xs text-muted-foreground mt-1">Portfolio & open source</p>
                            </GlassCardContent>
                        </GlassCard>
                    </Link>

                    <Link href="/admin/skills" className="block">
                        <GlassCard className="hover:border-[#00FF41]/40 transition-colors">
                            <GlassCardHeader className="flex flex-row items-center justify-between pb-2">
                                <GlassCardTitle className="text-sm font-medium">Total Skills</GlassCardTitle>
                                <Star className="h-4 w-4 text-[#00FF41]" />
                            </GlassCardHeader>
                            <GlassCardContent>
                                <div className="text-2xl font-bold text-white">{stats.totalSkills}</div>
                                <p className="text-xs text-muted-foreground mt-1">Available in database</p>
                            </GlassCardContent>
                        </GlassCard>
                    </Link>

                    <Link href="/admin/messages" className="block">
                        <GlassCard className="hover:border-[#00FF41]/40 transition-colors">
                            <GlassCardHeader className="flex flex-row items-center justify-between pb-2">
                                <GlassCardTitle className="text-sm font-medium">Unread Messages</GlassCardTitle>
                                <MessageSquare className="h-4 w-4 text-[#00FF41]" />
                            </GlassCardHeader>
                            <GlassCardContent>
                                <div className="text-2xl font-bold text-white">{stats.unreadMessages}</div>
                                <p className="text-xs text-muted-foreground mt-1">Need your attention</p>
                            </GlassCardContent>
                        </GlassCard>
                    </Link>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <GlassCard className="h-full">
                            <GlassCardHeader>
                                <GlassCardTitle>Recent Messages</GlassCardTitle>
                            </GlassCardHeader>
                            <GlassCardContent>
                                <GlassTable>
                                    <GlassTableHeader>
                                        <GlassTableRow>
                                            <GlassTableHead>Name</GlassTableHead>
                                            <GlassTableHead>Email</GlassTableHead>
                                            <GlassTableHead>Date</GlassTableHead>
                                            <GlassTableHead className="text-right">Status</GlassTableHead>
                                        </GlassTableRow>
                                    </GlassTableHeader>
                                    <GlassTableBody>
                                        {recentMessages.length === 0 ? (
                                            <GlassTableRow>
                                                <GlassTableCell colSpan={4} className="text-center py-4 text-gray-500">
                                                    No recent messages
                                                </GlassTableCell>
                                            </GlassTableRow>
                                        ) : (
                                            recentMessages.map((msg: any) => (
                                                <GlassTableRow key={msg.id}>
                                                    <GlassTableCell className="font-medium text-white">{msg.name}</GlassTableCell>
                                                    <GlassTableCell>{msg.email}</GlassTableCell>
                                                    <GlassTableCell>{new Date(msg.created_at).toLocaleDateString()}</GlassTableCell>
                                                    <GlassTableCell className={`text-right ${msg.is_read ? 'text-gray-400' : 'text-[#00FF41]'}`}>
                                                        {msg.is_read ? 'Read' : 'Unread'}
                                                    </GlassTableCell>
                                                </GlassTableRow>
                                            ))
                                        )}
                                    </GlassTableBody>
                                </GlassTable>
                            </GlassCardContent>
                        </GlassCard>
                    </div>

                    <div className="lg:col-span-1">
                        <GlassCard className="h-full">
                            <GlassCardHeader>
                                <GlassCardTitle>System Logs</GlassCardTitle>
                            </GlassCardHeader>
                            <GlassCardContent>
                                <div className="space-y-4">
                                    {systemLogs.map((item: any, i: number) => (
                                        <div key={i} className="flex flex-col gap-1 border-b border-[#00FF41]/10 pb-2 last:border-0">
                                            <span className="text-[#FFB000] text-xs">{item.time}</span>
                                            <span className="text-gray-300 text-sm">{item.log}</span>
                                        </div>
                                    ))}
                                </div>
                            </GlassCardContent>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

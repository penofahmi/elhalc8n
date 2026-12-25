import { Head, Link, useForm } from '@inertiajs/react';
import { ThemeProps } from './TerminalTheme';
import {
    Github,
    ExternalLink,
    Briefcase,
    GraduationCap,
    ChevronRight,
    Rocket,
    CheckCircle2,
    Send,
    Sparkles,
    ArrowUpRight,
    FileText,
    MessageSquare,
} from 'lucide-react';
import { login } from '@/routes';
import { FormEventHandler, useState } from 'react';
import type { Product } from '@/types/portfolio';

const stageBadge: Record<Product['launch_status'], { label: string; badgeClass: string; dotClass: string }> = {
    live: {
        label: 'Live',
        badgeClass: 'bg-[#00FF41]/15 text-[#00FF41] border-[#00FF41]/30',
        dotClass: 'bg-[#00FF41] animate-pulse',
    },
    beta: {
        label: 'Beta',
        badgeClass: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
        dotClass: 'bg-blue-400',
    },
    coming_soon: {
        label: 'Coming Soon',
        badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
        dotClass: 'bg-amber-400',
    },
};

export function ModernTheme({
    settings,
    products = [],
    projects = [],
    skills = [],
    experiences = [],
    socialLinks = [],
}: ThemeProps) {
    const workExperiences = experiences.filter((e) => e.type === 'work');
    const eduExperiences = experiences.filter((e) => e.type === 'education');

    const [activeFilter, setActiveFilter] = useState('All');
    const allProjectSkills = projects.flatMap((p) => p.skills?.map((s) => s.name) || []);
    const uniqueProjectSkills = Array.from(new Set(allProjectSkills)).slice(0, 6);
    const filters = ['All', ...uniqueProjectSkills];

    const filteredProjects =
        activeFilter === 'All'
            ? projects
            : projects.filter((p) => p.skills?.some((s) => s.name === activeFilter));

    const [contactSubmitted, setContactSubmitted] = useState(false);
    const contactForm = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleInquiryProduct = (productName: string) => {
        contactForm.setData('subject', `Inquiry: ${productName}`);
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    const submitContact: FormEventHandler = (e) => {
        e.preventDefault();
        setContactSubmitted(false);
        contactForm.post('/contact', {
            preserveScroll: true,
            onSuccess: () => {
                contactForm.reset();
                setContactSubmitted(true);
            },
        });
    };

    const siteTitle = settings?.site_title || 'Elhalc8n Space';
    const heroTitle = settings?.hero_title || 'Peno Fahmi — Builder & Engineer.';
    const aboutText =
        settings?.about_text ||
        'Software engineer & indie SaaS builder crafting practical web applications and cloud products.';

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-[#00FF41]/30 font-sans">
            <Head title={settings?.meta_title || `${siteTitle} | Portfolio & SaaS Hub`} />

            {/* Ambient Background Gradients */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/20 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] rounded-full bg-blue-600/10 blur-[120px]" />
                <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-[#00FF41]/10 blur-[100px]" />
            </div>

            <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10 shadow-lg">
                <nav className="container mx-auto px-6 h-20 flex justify-between items-center max-w-6xl">
                    <a href="#" className="text-2xl font-black tracking-tighter">
                        {siteTitle.split(' ').map((word, i) => (
                            <span key={i} className={i === 0 ? 'text-white' : 'text-[#00FF41]'}>
                                {word}{' '}
                            </span>
                        ))}
                    </a>

                    <div className="hidden md:flex items-center gap-7 text-sm font-medium">
                        {products.length > 0 && (
                            <a href="#products" className="text-gray-300 hover:text-[#00FF41] transition-colors">
                                Products
                            </a>
                        )}
                        <a href="#projects" className="text-gray-400 hover:text-white transition-colors">
                            Projects
                        </a>
                        <a href="#skills" className="text-gray-400 hover:text-white transition-colors">
                            Skills
                        </a>
                        <a href="#experience" className="text-gray-400 hover:text-white transition-colors">
                            Experience
                        </a>
                        <a
                            href="#contact"
                            className="px-5 py-2.5 bg-[#00FF41]/15 hover:bg-[#00FF41] text-[#00FF41] hover:text-black rounded-full border border-[#00FF41]/30 transition-all font-semibold"
                        >
                            Contact Me
                        </a>
                    </div>
                </nav>
            </header>

            <main className="relative z-10 container mx-auto px-6 pt-32 pb-12 md:pb-24 max-w-6xl">
                {/* Hero Section */}
                <section className="min-h-[55vh] flex flex-col justify-center mb-28 animate-in fade-in duration-700">
                    <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#00FF41] animate-pulse" />
                        Portfolio & SaaS Product Hub
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-8 mb-8">
                        {settings?.avatar_url && (
                            <img
                                src={settings.avatar_url}
                                alt={siteTitle}
                                className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover border border-white/15 shadow-xl shrink-0"
                            />
                        )}
                        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
                                {heroTitle}
                            </span>
                        </h1>
                    </div>

                    <p className="max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed mb-10">
                        {aboutText}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mb-8">
                        {products.length > 0 && (
                            <a
                                href="#products"
                                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#00FF41] text-black font-bold rounded-full hover:bg-[#00e038] transition-transform hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(0,255,65,0.25)]"
                            >
                                <Rocket className="w-4 h-4" />
                                Explore SaaS Products
                            </a>
                        )}
                        <a
                            href="#projects"
                            className="px-7 py-3.5 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-transform hover:scale-105 active:scale-95"
                        >
                            View Portfolio
                        </a>
                        {settings?.cv_url && (
                            <a
                                href={settings.cv_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-colors"
                            >
                                <FileText className="w-4 h-4" />
                                Resume
                            </a>
                        )}
                    </div>

                    {socialLinks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-3">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:text-[#00FF41] hover:border-[#00FF41]/40 transition-colors"
                                >
                                    {link.platform}
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                            ))}
                        </div>
                    )}
                </section>

                {/* SaaS Products & Services Section */}
                {products.length > 0 && (
                    <section id="products" className="mb-32 scroll-mt-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                            <div>
                                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#00FF41] font-semibold mb-2">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    SaaS & Cloud Services
                                </div>
                                <h2 className="text-4xl font-bold">
                                    Built by <span className="text-gray-500">{siteTitle}</span>
                                </h2>
                            </div>
                            <p className="text-sm text-gray-400 max-w-md">
                                Layanan SaaS dan aplikasi bisnis yang saya bangun dan operasikan secara mandiri.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {products.map((product) => {
                                const stage = stageBadge[product.launch_status] ?? stageBadge.coming_soon;
                                return (
                                    <div
                                        key={product.id}
                                        className="group relative flex flex-col rounded-3xl overflow-hidden bg-gradient-to-b from-white/[0.07] to-white/[0.02] border border-white/10 hover:border-[#00FF41]/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#00FF41]/10"
                                    >
                                        {product.thumbnail_url && (
                                            <div className="aspect-[16/8] w-full bg-black/50 overflow-hidden border-b border-white/10">
                                                <img
                                                    src={product.thumbnail_url}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                                />
                                            </div>
                                        )}

                                        <div className="p-7 flex flex-col flex-1">
                                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${stage.badgeClass}`}
                                                >
                                                    <span className={`w-1.5 h-1.5 rounded-full ${stage.dotClass}`} />
                                                    {stage.label}
                                                </span>
                                                {product.pricing_label && (
                                                    <span className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-gray-300">
                                                        {product.pricing_label}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="text-2xl font-bold text-white mb-1">{product.name}</h3>
                                            {product.tagline && (
                                                <p className="text-sm font-medium text-[#00FF41]/90 mb-3">
                                                    {product.tagline}
                                                </p>
                                            )}
                                            {product.description && (
                                                <p className="text-sm text-gray-400 leading-relaxed mb-5">
                                                    {product.description}
                                                </p>
                                            )}

                                            {product.highlights && product.highlights.length > 0 && (
                                                <ul className="space-y-2 mb-6">
                                                    {product.highlights.map((item, idx) => (
                                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                                                            <CheckCircle2 className="w-4 h-4 text-[#00FF41] shrink-0 mt-0.5" />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}

                                            <div className="mt-auto pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                                                {product.app_url && product.launch_status !== 'coming_soon' ? (
                                                    <a
                                                        href={product.app_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00FF41] hover:bg-[#00e038] text-black text-sm font-bold transition-all"
                                                    >
                                                        Launch App
                                                        <ArrowUpRight className="w-4 h-4" />
                                                    </a>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleInquiryProduct(product.name)}
                                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#00FF41] text-white hover:text-black text-sm font-semibold transition-all"
                                                    >
                                                        <MessageSquare className="w-4 h-4" />
                                                        Request Early Access
                                                    </button>
                                                )}

                                                {product.demo_url && (
                                                    <a
                                                        href={product.demo_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-gray-200 transition-colors"
                                                    >
                                                        Demo
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </a>
                                                )}

                                                {product.app_url && product.launch_status !== 'coming_soon' && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleInquiryProduct(product.name)}
                                                        className="text-xs text-gray-400 hover:text-white ml-auto transition-colors"
                                                    >
                                                        Tanya layanan →
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* Projects Section */}
                <section id="projects" className="mb-32 scroll-mt-24">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <h2 className="text-4xl font-bold">
                                Selected <span className="text-gray-500">Projects</span>
                            </h2>
                            <p className="text-sm text-gray-400 mt-2">
                                Open-source work, client projects, and engineering experiments.
                            </p>
                        </div>

                        {filters.length > 1 && (
                            <div className="flex flex-wrap gap-2">
                                {filters.map((filter) => (
                                    <button
                                        key={filter}
                                        onClick={() => setActiveFilter(filter)}
                                        className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                                            activeFilter === filter
                                                ? 'bg-[#00FF41] text-black shadow-[0_0_15px_rgba(0,255,65,0.4)]'
                                                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {filteredProjects.length === 0 ? (
                        <div className="rounded-3xl bg-white/5 border border-white/10 p-12 text-center text-gray-500">
                            No published projects yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {filteredProjects.map((project) => (
                                <div
                                    key={project.id}
                                    className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-[#00FF41]/10 flex flex-col"
                                >
                                    <div className="aspect-video w-full bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
                                        {project.thumbnail_url ? (
                                            <img
                                                src={project.thumbnail_url}
                                                alt={project.title}
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-32 h-32 rounded-full bg-[#00FF41]/15 blur-2xl" />
                                            </div>
                                        )}

                                        {project.category && (
                                            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs text-gray-200">
                                                {project.category.name}
                                            </span>
                                        )}

                                        <div className="absolute top-4 right-4 flex gap-2">
                                            {project.repo_url && (
                                                <a
                                                    href={project.repo_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="p-2.5 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-black transition-colors"
                                                    title="View Repository"
                                                >
                                                    <Github className="w-4 h-4" />
                                                </a>
                                            )}
                                            {project.demo_url && (
                                                <a
                                                    href={project.demo_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="p-2.5 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-[#00FF41] hover:text-black transition-colors"
                                                    title="Open Demo"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <div className="p-7 flex flex-col flex-1">
                                        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                                        <p className="text-gray-400 text-sm mb-6 line-clamp-3">{project.content}</p>
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {project.skills?.map((s) => (
                                                <span
                                                    key={s.id}
                                                    className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-xs font-medium border border-white/10"
                                                >
                                                    {s.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Skills Section */}
                {skills.length > 0 && (
                    <section id="skills" className="mb-32 scroll-mt-24">
                        <h2 className="text-4xl font-bold mb-12">
                            Technical <span className="text-gray-500">Arsenal</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {skills.map((skill) => (
                                <div
                                    key={skill.id}
                                    className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <div>
                                            <h4 className="font-semibold text-lg">{skill.name}</h4>
                                            <span className="text-xs text-gray-500">{skill.category}</span>
                                        </div>
                                        <span className="text-[#00FF41] font-mono text-sm">{skill.percentage}%</span>
                                    </div>
                                    <div className="w-full bg-black/50 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-emerald-500 to-[#00FF41] h-2 rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: `${skill.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience Section */}
                {experiences.length > 0 && (
                    <section id="experience" className="mb-32 scroll-mt-24">
                        <h2 className="text-4xl font-bold mb-12">
                            Journey <span className="text-gray-500">& Timeline</span>
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Work */}
                            <div>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Work Experience</h3>
                                </div>
                                <div className="space-y-6 border-l border-white/10 pl-6 ml-3">
                                    {workExperiences.map((exp) => (
                                        <div key={exp.id} className="relative">
                                            <span className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.6)]" />
                                            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                                                <div className="text-blue-400 text-xs font-mono font-bold mb-2">
                                                    {exp.start_date} — {exp.end_date || 'Present'}
                                                </div>
                                                <h4 className="text-xl font-bold">{exp.title}</h4>
                                                <div className="text-gray-400 text-sm mb-3">{exp.institution}</div>
                                                <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Education */}
                            <div>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                                        <GraduationCap className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Education</h3>
                                </div>
                                <div className="space-y-6 border-l border-white/10 pl-6 ml-3">
                                    {eduExperiences.length === 0 ? (
                                        <p className="text-sm text-gray-500">No education entries added yet.</p>
                                    ) : (
                                        eduExperiences.map((exp) => (
                                            <div key={exp.id} className="relative">
                                                <span className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.6)]" />
                                                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                                                    <div className="text-purple-400 text-xs font-mono font-bold mb-2">
                                                        {exp.start_date} — {exp.end_date || 'Present'}
                                                    </div>
                                                    <h4 className="text-xl font-bold">{exp.title}</h4>
                                                    <div className="text-gray-400 text-sm mb-3">{exp.institution}</div>
                                                    <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Contact Section */}
                <section id="contact" className="mb-24 scroll-mt-24">
                    <div className="rounded-3xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 p-8 md:p-12 backdrop-blur-md">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                            <div className="lg:col-span-2 flex flex-col justify-between">
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-[#00FF41] font-semibold">
                                        Get in Touch
                                    </span>
                                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                                        Mari Diskusi <span className="text-gray-400">Proyek atau SaaS</span>
                                    </h2>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                        Tertarik mencoba Hadirku, ERP Repair, atau ingin membangun sistem kustom untuk bisnis kamu? Kirim pesan langsung—akan masuk ke dashboard saya.
                                    </p>
                                </div>

                                {socialLinks.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {socialLinks.map((link) => (
                                            <a
                                                key={link.id}
                                                href={link.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-gray-300 hover:text-[#00FF41] hover:border-[#00FF41]/40 transition-colors"
                                            >
                                                {link.platform}
                                                <ArrowUpRight className="w-3.5 h-3.5" />
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <form onSubmit={submitContact} className="lg:col-span-3 flex flex-col gap-4">
                                {contactSubmitted && (
                                    <div className="p-4 rounded-xl bg-[#00FF41]/15 border border-[#00FF41]/40 text-[#00FF41] text-sm">
                                        Pesan kamu berhasil dikirim! Terima kasih sudah menghubungi.
                                    </div>
                                )}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-medium text-gray-300">Nama</label>
                                        <input
                                            type="text"
                                            required
                                            value={contactForm.data.name}
                                            onChange={(e) => contactForm.setData('name', e.target.value)}
                                            className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00FF41]/60"
                                            placeholder="Nama lengkap"
                                        />
                                        {contactForm.errors.name && (
                                            <span className="text-red-400 text-xs">{contactForm.errors.name}</span>
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-medium text-gray-300">Email</label>
                                        <input
                                            type="email"
                                            required
                                            value={contactForm.data.email}
                                            onChange={(e) => contactForm.setData('email', e.target.value)}
                                            className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00FF41]/60"
                                            placeholder="nama@email.com"
                                        />
                                        {contactForm.errors.email && (
                                            <span className="text-red-400 text-xs">{contactForm.errors.email}</span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-medium text-gray-300">Topik / Subjek</label>
                                    <input
                                        type="text"
                                        value={contactForm.data.subject}
                                        onChange={(e) => contactForm.setData('subject', e.target.value)}
                                        className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00FF41]/60"
                                        placeholder="Contoh: Tanya Hadirku SaaS / ERP Repair / Custom Project"
                                    />
                                    {contactForm.errors.subject && (
                                        <span className="text-red-400 text-xs">{contactForm.errors.subject}</span>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-medium text-gray-300">Pesan</label>
                                    <textarea
                                        rows={4}
                                        required
                                        value={contactForm.data.message}
                                        onChange={(e) => contactForm.setData('message', e.target.value)}
                                        className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00FF41]/60 resize-none"
                                        placeholder="Ceritakan kebutuhanmu..."
                                    />
                                    {contactForm.errors.message && (
                                        <span className="text-red-400 text-xs">{contactForm.errors.message}</span>
                                    )}
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={contactForm.processing}
                                        className="inline-flex items-center gap-2 px-7 py-3 bg-[#00FF41] hover:bg-[#00e038] text-black font-bold rounded-full text-sm transition-all disabled:opacity-50"
                                    >
                                        <Send className="w-4 h-4" />
                                        {contactForm.processing ? 'Mengirim...' : 'Kirim Pesan'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-white/10 pt-10 pb-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} {siteTitle}. All rights reserved.
                    </p>
                    <Link
                        href={login()}
                        className="text-gray-500 hover:text-white transition-colors text-sm flex items-center gap-1"
                    >
                        System Admin <ChevronRight className="w-4 h-4" />
                    </Link>
                </footer>
            </main>
        </div>
    );
}

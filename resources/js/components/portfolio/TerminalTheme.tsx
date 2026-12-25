import { Head, Link, useForm } from '@inertiajs/react';
import { login } from '@/routes';
import { Setting, Product, Project, Skill, Experience, SocialLink } from '@/types/portfolio';
import { FormEventHandler, useState, useEffect } from 'react';
import { Typewriter } from '@/components/terminal/Typewriter';
import { CommandPrompt } from '@/components/terminal/CommandPrompt';

export interface ThemeProps {
    canRegister?: boolean;
    settings: Setting;
    products?: Product[];
    projects: Project[];
    skills: Skill[];
    experiences: Experience[];
    socialLinks?: SocialLink[];
}

const stageColors: Record<Product['launch_status'], { label: string; className: string }> = {
    live: { label: 'LIVE', className: 'text-[#00FF41] border-[#00FF41]/40 bg-[#00FF41]/10' },
    beta: { label: 'BETA', className: 'text-blue-400 border-blue-400/40 bg-blue-400/10' },
    coming_soon: { label: 'COMING_SOON', className: 'text-[#FFB000] border-[#FFB000]/40 bg-[#FFB000]/10' },
};

export function TerminalTheme({
    settings,
    products = [],
    projects = [],
    skills = [],
    experiences = [],
    socialLinks = [],
}: ThemeProps) {
    const [bootPhase, setBootPhase] = useState(0);
    const [sent, setSent] = useState(false);

    const contactForm = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    useEffect(() => {
        const timers = [
            setTimeout(() => setBootPhase(1), 600),
            setTimeout(() => setBootPhase(2), 1200),
            setTimeout(() => setBootPhase(3), 1800),
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    const submitContact: FormEventHandler = (e) => {
        e.preventDefault();
        setSent(false);
        contactForm.post('/contact', {
            preserveScroll: true,
            onSuccess: () => {
                contactForm.reset();
                setSent(true);
            },
        });
    };

    const siteTitle = settings?.site_title || 'Elhalc8n Space';

    return (
        <>
            <Head title={`${siteTitle} | Terminal`} />
            <div className="min-h-screen bg-[#0c0c0c] text-[#00FF41] font-mono p-4 sm:p-8 relative overflow-hidden">
                {/* CRT Scanline effect */}
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-50 opacity-20" />

                <div className="max-w-4xl mx-auto relative z-10 pb-20">
                    <div className="mb-6 space-y-1 text-sm">
                        <div>
                            <Typewriter text="[OK] Initializing Elhalc8n OS..." delay={18} />
                        </div>
                        {bootPhase >= 1 && (
                            <div>
                                <Typewriter text="[OK] Mounting SaaS services & portfolio modules..." delay={18} />
                            </div>
                        )}
                        {bootPhase >= 2 && (
                            <div>
                                <Typewriter text="[OK] Establishing secure connection..." delay={18} />
                            </div>
                        )}
                    </div>

                    {bootPhase >= 3 && (
                        <div className="animate-in fade-in duration-700 mt-8">
                            <pre className="text-[#FFB000] text-xs sm:text-sm mb-6 whitespace-pre-wrap">
{`
  _____ _ _           _      ___      
 | ____| | |__   __ _| | ___( _ ) _ __ 
 |  _| | | '_ \\ / _\` | |/ __/ _ \\| '_ \\
 | |___| | | | | (_| | | (__| (_) | | | |
 |_____|_|_| |_|\\__,_|_|\\___\\___/|_| |_|
                                      
`}
                            </pre>

                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Welcome to <span className="text-white font-bold">{siteTitle}</span>.
                                <br />
                                {settings?.hero_title}
                                <br />
                                <span className="text-gray-400">{settings?.about_text}</span>
                            </p>

                            {/* SaaS Products */}
                            {products.length > 0 && (
                                <>
                                    <CommandPrompt command="./list-saas.sh --published" />
                                    <div className="mb-8 mt-2 space-y-4">
                                        {products.map((product) => {
                                            const stage = stageColors[product.launch_status] ?? stageColors.coming_soon;
                                            return (
                                                <div
                                                    key={product.id}
                                                    className="border border-[#00FF41]/30 bg-[#111] p-4 rounded hover:border-[#00FF41] transition-colors"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <h3 className="text-white font-bold text-lg">{product.name}</h3>
                                                        <div className="flex items-center gap-2 text-xs">
                                                            {product.pricing_label && (
                                                                <span className="text-gray-400">[{product.pricing_label}]</span>
                                                            )}
                                                            <span className={`px-2 py-0.5 border rounded ${stage.className}`}>
                                                                {stage.label}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    {product.tagline && (
                                                        <p className="text-[#00FF41] text-sm mt-1">{product.tagline}</p>
                                                    )}
                                                    {product.description && (
                                                        <p className="text-gray-400 text-sm mt-2">{product.description}</p>
                                                    )}
                                                    {product.highlights && product.highlights.length > 0 && (
                                                        <ul className="mt-3 space-y-1 text-xs text-gray-300">
                                                            {product.highlights.map((item, idx) => (
                                                                <li key={idx}>+ {item}</li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                    <div className="flex flex-wrap gap-4 mt-3 text-xs">
                                                        {product.app_url && product.launch_status !== 'coming_soon' && (
                                                            <a
                                                                href={product.app_url}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="text-[#00FF41] hover:text-white underline underline-offset-4"
                                                            >
                                                                [Launch App →]
                                                            </a>
                                                        )}
                                                        {product.demo_url && (
                                                            <a
                                                                href={product.demo_url}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="text-blue-400 hover:text-white underline underline-offset-4"
                                                            >
                                                                [Live Demo]
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </>
                            )}

                            {/* Skills */}
                            <CommandPrompt command="./show-skills.sh" />
                            <div className="mb-8 pl-4 border-l border-gray-700">
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-sm">
                                    {skills.map((skill) => (
                                        <li key={skill.id} className="flex items-center gap-2">
                                            <span className="text-blue-400">[{skill.category}]</span>
                                            <span className="text-gray-300">{skill.name}</span>
                                            <span className="text-gray-600">
                                                {'.'.repeat(Math.max(2, 18 - skill.name.length))}
                                            </span>
                                            <span className="text-[#00FF41]">{skill.percentage}%</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Experiences */}
                            <CommandPrompt command="cat experiences.log" />
                            <div className="mb-8 pl-4 border-l border-gray-700 space-y-4 mt-2">
                                {experiences.map((exp) => (
                                    <div key={exp.id}>
                                        <div className="text-[#FFB000] text-sm">
                                            {exp.start_date} - {exp.end_date || 'Present'} [{exp.type.toUpperCase()}]
                                        </div>
                                        <div className="text-white font-bold">
                                            {exp.title} <span className="text-gray-500">@</span> {exp.institution}
                                        </div>
                                        <div className="text-gray-400 text-sm mt-1">{exp.description}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Projects */}
                            <CommandPrompt command="ls -la ./projects" />
                            <div className="mb-8 mt-2 space-y-4">
                                {projects.length === 0 ? (
                                    <p className="text-gray-500 text-sm pl-4">No published projects found.</p>
                                ) : (
                                    projects.map((project) => (
                                        <div
                                            key={project.id}
                                            className="border border-gray-800 bg-[#111] p-4 rounded hover:border-[#00FF41] transition-colors"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <h3 className="text-white font-bold text-lg">{project.title}</h3>
                                                <div className="flex gap-3 text-xs">
                                                    {project.repo_url && (
                                                        <a
                                                            href={project.repo_url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-gray-400 hover:text-white underline"
                                                        >
                                                            [git]
                                                        </a>
                                                    )}
                                                    {project.demo_url && (
                                                        <a
                                                            href={project.demo_url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-[#00FF41] hover:text-white underline"
                                                        >
                                                            [demo]
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                            <p className="text-gray-400 text-sm mt-1">{project.content}</p>
                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {project.skills?.map((s) => (
                                                    <span
                                                        key={s.id}
                                                        className="px-2 py-0.5 bg-gray-800 text-xs rounded text-gray-300"
                                                    >
                                                        {s.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Contact Form */}
                            <CommandPrompt command="./send-message.sh" />
                            <form
                                onSubmit={submitContact}
                                className="mb-8 mt-2 border border-gray-800 bg-[#111] p-4 rounded space-y-3"
                            >
                                {sent && (
                                    <div className="text-xs text-[#00FF41] border border-[#00FF41]/40 bg-[#00FF41]/10 p-2 rounded">
                                        [OK] Message transmitted to Elhalc8n OS inbox.
                                    </div>
                                )}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <input
                                            type="text"
                                            required
                                            placeholder="name="
                                            value={contactForm.data.name}
                                            onChange={(e) => contactForm.setData('name', e.target.value)}
                                            className="w-full bg-black border border-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00FF41]"
                                        />
                                        {contactForm.errors.name && (
                                            <span className="text-red-400 text-xs">{contactForm.errors.name}</span>
                                        )}
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            required
                                            placeholder="email="
                                            value={contactForm.data.email}
                                            onChange={(e) => contactForm.setData('email', e.target.value)}
                                            className="w-full bg-black border border-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00FF41]"
                                        />
                                        {contactForm.errors.email && (
                                            <span className="text-red-400 text-xs">{contactForm.errors.email}</span>
                                        )}
                                    </div>
                                </div>
                                <input
                                    type="text"
                                    placeholder="subject= (e.g. Hadirku SaaS / ERP Repair / Custom)"
                                    value={contactForm.data.subject}
                                    onChange={(e) => contactForm.setData('subject', e.target.value)}
                                    className="w-full bg-black border border-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00FF41]"
                                />
                                <div>
                                    <textarea
                                        rows={3}
                                        required
                                        placeholder="message="
                                        value={contactForm.data.message}
                                        onChange={(e) => contactForm.setData('message', e.target.value)}
                                        className="w-full bg-black border border-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00FF41] resize-none"
                                    />
                                    {contactForm.errors.message && (
                                        <span className="text-red-400 text-xs">{contactForm.errors.message}</span>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    disabled={contactForm.processing}
                                    className="px-4 py-1.5 bg-[#00FF41]/15 border border-[#00FF41]/50 hover:bg-[#00FF41] hover:text-black text-xs font-bold transition-colors disabled:opacity-50"
                                >
                                    {contactForm.processing ? '[TRANSMITTING...]' : '[EXECUTE SEND]'}
                                </button>
                            </form>

                            <CommandPrompt command="whoami" />
                            <div className="mt-2 flex flex-wrap gap-4 text-sm">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="hover:text-white underline decoration-gray-600 underline-offset-4"
                                    >
                                        {link.platform}
                                    </a>
                                ))}
                                {settings?.cv_url && (
                                    <a
                                        href={settings.cv_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="hover:text-white underline decoration-gray-600 underline-offset-4"
                                    >
                                        Resume
                                    </a>
                                )}
                                <Link
                                    href={login()}
                                    className="hover:text-white underline decoration-gray-600 underline-offset-4 text-gray-400"
                                >
                                    Admin Login
                                </Link>
                            </div>

                            <div className="mt-10 flex items-center gap-2">
                                <span className="text-[#00FF41] font-bold">guest@elhalc8n.space</span>
                                <span className="text-white">:</span>
                                <span className="text-blue-400 font-bold">~</span>
                                <span className="text-white">$</span>
                                <span className="inline-block w-2.5 h-4 bg-[#00FF41] animate-pulse" />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

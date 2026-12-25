import { useState, useEffect } from 'react';
import { Setting, Product, Project, Skill, Experience, SocialLink } from '@/types/portfolio';
import { TerminalTheme } from '@/components/portfolio/TerminalTheme';
import { ModernTheme } from '@/components/portfolio/ModernTheme';
import { ThemeSwitcher } from '@/components/portfolio/ThemeSwitcher';

type ThemeMode = 'terminal' | 'modern';

export default function Welcome({
    canRegister = true,
    settings,
    products = [],
    projects = [],
    skills = [],
    experiences = [],
    socialLinks = [],
}: {
    canRegister?: boolean;
    settings: Setting;
    products?: Product[];
    projects?: Project[];
    skills?: Skill[];
    experiences?: Experience[];
    socialLinks?: SocialLink[];
}) {
    const [theme, setTheme] = useState<ThemeMode>('modern');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('portfolio_theme') as ThemeMode;
        if (savedTheme === 'terminal' || savedTheme === 'modern') {
            setTheme(savedTheme);
        }
        setMounted(true);
    }, []);

    const handleThemeChange = (newTheme: ThemeMode) => {
        setTheme(newTheme);
        localStorage.setItem('portfolio_theme', newTheme);
    };

    if (!mounted) {
        return <div className="min-h-screen bg-[#050505]" />;
    }

    return (
        <>
            {theme === 'terminal' ? (
                <TerminalTheme
                    canRegister={canRegister}
                    settings={settings}
                    products={products}
                    projects={projects}
                    skills={skills}
                    experiences={experiences}
                    socialLinks={socialLinks}
                />
            ) : (
                <ModernTheme
                    canRegister={canRegister}
                    settings={settings}
                    products={products}
                    projects={projects}
                    skills={skills}
                    experiences={experiences}
                    socialLinks={socialLinks}
                />
            )}

            <ThemeSwitcher currentTheme={theme} onChange={handleThemeChange} />
        </>
    );
}

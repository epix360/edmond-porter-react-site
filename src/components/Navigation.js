'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navigation = () => {
    const pathname = usePathname();
    const isHome = pathname === '/';
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeAnchor, setActiveAnchor] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        if (pathname !== '/') {
            setActiveAnchor(null);
        }
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleAnchorClick = (e, targetId) => {
        if (isHome) {
            e.preventDefault();
            setActiveAnchor(`#${targetId}`);
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
        setMobileMenuOpen(false);
    };

    return (
        <>
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm">
                {/* Main Flex Container */}
                <div
                    className="flex justify-between items-center w-full px-4 sm:px-6 max-w-7xl mx-auto md:!py-4"
                    style={{
                        paddingTop: scrolled ? '0.25rem' : '1rem',
                        paddingBottom: scrolled ? '0.25rem' : '1rem',
                        transition: 'padding-top 0.3s ease, padding-bottom 0.3s ease',
                    }}
                >
                    
                    <Link href="/" className="text-lg sm:text-xl md:text-2xl font-headline font-bold text-primary uppercase tracking-widest italic truncate">
                        Edmond A Porter
                    </Link>

                    <div className="hidden md:flex items-center space-x-4 sm:space-x-8 font-label text-sm sm:text-base tracking-tight">
                        <Link className={`${pathname === '/' && !activeAnchor ? 'text-secondary font-bold border-b-2 border-secondary' : 'text-slate-600 hover:text-secondary'} transition-all py-1`} href="/" onClick={() => {setActiveAnchor(null); if (pathname === '/') { window.scrollTo({ top: 0, behavior: 'smooth' }) }}}>Home</Link>
                        <Link className={`${activeAnchor === '#published-works' ? 'text-secondary font-bold border-b-2 border-secondary' : 'text-slate-600 hover:text-secondary'} transition-all py-1`} href={isHome ? "#published-works" : "/#published-works"} onClick={(e) => handleAnchorClick(e, 'published-works')}>Books</Link>
                        <Link className={`${activeAnchor === '#medium' ? 'text-secondary font-bold border-b-2 border-secondary' : 'text-slate-600 hover:text-secondary'} transition-all py-1`} href={isHome ? "#medium" : "/#medium"} onClick={(e) => handleAnchorClick(e, 'medium')}>Medium</Link>
                        <Link className={`${activeAnchor === '#contact' ? 'text-secondary font-bold border-b-2 border-secondary' : 'text-slate-600 hover:text-secondary'} transition-all py-1`} href={isHome ? "#contact" : "/#contact"} onClick={(e) => handleAnchorClick(e, 'contact')}>Contact</Link>
                        <Link className={`${pathname === '/about' ? 'text-secondary font-bold border-b-2 border-secondary' : 'text-slate-600 hover:text-secondary'} transition-all py-1`} href="/about" onClick={() => setActiveAnchor(null)}>About</Link>
                    </div>

                    <div className="flex items-center space-x-2 sm:space-x-4">
                        <a className="hidden sm:inline-flex bg-primary text-white px-4 sm:px-6 py-2 rounded-lg font-label font-semibold tracking-wide hover:bg-primary/90 transition-all text-sm" href="https://www.amazon.com/stores/Edmond-A-Porter/author/B0FXDLK38Y" target="_blank" rel="noopener noreferrer">
                            Amazon Store
                        </a>
                        <button
                            type="button"
                            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileMenuOpen}
                            className="md:hidden text-primary p-2 z-[10001] relative flex-shrink-0"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <span className="material-symbols-outlined text-2xl sm:text-3xl" aria-hidden="true">{mobileMenuOpen ? 'close' : 'menu'}</span>
                        </button>
                    </div>
                </div> 
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-black/50 z-[99999] transition-opacity duration-300 md:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div className={`fixed top-0 h-full w-80 max-w-[80vw] bg-white shadow-2xl transition-all duration-300 ease-in-out z-[100000] ${mobileMenuOpen ? 'right-0' : 'right-[-100%]'}`}>
                    <button
                        type="button"
                        aria-label="Close navigation menu"
                        className="absolute top-4 right-4 text-primary p-2 z-[100001]"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <span className="material-symbols-outlined text-3xl" aria-hidden="true">close</span>
                    </button>
                    <div className="flex flex-col p-8 gap-8 text-2xl font-headline text-primary">
                        <Link href="/" onClick={() => { setMobileMenuOpen(false); setActiveAnchor(null); if (pathname === '/') { window.scrollTo({ top: 0, behavior: 'smooth' }); } }} className={pathname === '/' && !activeAnchor ? 'text-secondary' : ''}>Home</Link>
                        <Link href={isHome ? "#published-works" : "/#published-works"} onClick={(e) => handleAnchorClick(e, 'published-works')} className={activeAnchor === '#published-works' ? 'text-secondary' : ''}>Books</Link>
                        <Link href={isHome ? "#medium" : "/#medium"} onClick={(e) => handleAnchorClick(e, 'medium')} className={activeAnchor === '#medium' ? 'text-secondary' : ''}>Medium</Link>
                        <Link href={isHome ? "#contact" : "/#contact"} onClick={(e) => handleAnchorClick(e, 'contact')} className={activeAnchor === '#contact' ? 'text-secondary' : ''}>Contact</Link>
                        <Link href="/about" onClick={() => { setMobileMenuOpen(false); setActiveAnchor(null); }} className={pathname === '/about' ? 'text-secondary' : ''}>About</Link>
                        <hr className="border-slate-300/30 shadow-sm" />
                        <a className="bg-secondary text-white text-center py-4 rounded-xl text-lg font-label shadow-xl hover:shadow-2xl transition-shadow" href="https://www.amazon.com/stores/Edmond-A-Porter/author/B0FXDLK38Y" target="_blank" rel="noopener noreferrer">
                            Amazon Store
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navigation;
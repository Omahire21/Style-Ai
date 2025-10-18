import React, { useState, useRef, useEffect } from 'react';
import { SunIcon, MoonIcon } from '../constants';

interface HeaderProps {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
    onHowToUseClick: () => void;
}

const MenuIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
    </svg>
);

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, onHowToUseClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuRef]);

    const handleHowToUse = () => {
        onHowToUseClick();
        setIsMenuOpen(false);
    };

    return (
        <header className="flex justify-between items-center py-2">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-text-light dark:text-text-dark">
                Style<span className="text-accent-light dark:text-accent-dark">AI</span> - Your Styling Partner
            </h1>
            <div className="flex items-center gap-2">
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-primary-light dark:bg-primary-dark text-text-light dark:text-text-dark hover:bg-secondary-light dark:hover:bg-secondary-dark transition-colors"
                    aria-label="Toggle theme"
                >
                    {theme === 'light' ? (
                        <MoonIcon className="w-6 h-6" />
                    ) : (
                        <SunIcon className="w-6 h-6" />
                    )}
                </button>
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 rounded-full bg-primary-light dark:bg-primary-dark text-text-light dark:text-text-dark hover:bg-secondary-light dark:hover:bg-secondary-dark transition-colors"
                        aria-label="Open menu"
                    >
                        <MenuIcon className="w-6 h-6" />
                    </button>
                    {isMenuOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white/80 dark:bg-bkg-dark-end/90 backdrop-blur-sm rounded-lg shadow-xl z-50 ring-1 ring-black ring-opacity-5">
                            <div className="py-1">
                                <button
                                    onClick={handleHowToUse}
                                    className="w-full text-left block px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-primary-light dark:hover:bg-primary-dark transition-colors"
                                >
                                    How to Use
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
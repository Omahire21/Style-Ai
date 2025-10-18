import React from 'react';
// Fix: Import the shared 'Screen' type.
import { Screen } from '../types';

// Icons
const HomeIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive ? 2.5 : 2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

const ClosetIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive ? 2.5 : 2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
);

const InsightsIcon = ({ isActive }: { isActive: boolean }) => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive ? 2.5 : 2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

// Fix: Update prop types to use the specific 'Screen' type instead of the generic 'string'.
interface BottomNavProps {
    activeScreen: Screen;
    setActiveScreen: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
    // Fix: Use 'as const' to ensure item.screen is inferred as a literal type assignable to 'Screen'.
    const navItems = [
        { name: 'Home', screen: 'home', icon: HomeIcon },
        { name: 'Closet', screen: 'closet', icon: ClosetIcon },
        { name: 'Insights', screen: 'insights', icon: InsightsIcon },
    ] as const;

    return (
        <div className="fixed bottom-0 left-0 right-0 h-20 bg-white/80 dark:bg-bkg-dark-start/80 backdrop-blur-sm border-t border-secondary-light dark:border-primary-dark shadow-t-lg z-50">
            <div className="flex justify-around items-center h-full max-w-4xl mx-auto px-4">
                {navItems.map((item) => {
                    const isActive = activeScreen === item.screen;
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.name}
                            onClick={() => setActiveScreen(item.screen)}
                            className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ease-in-out
                                ${isActive ? 'text-accent-light dark:text-accent-dark' : 'text-gray-500 dark:text-gray-400 hover:text-accent-light dark:hover:text-accent-dark'}`
                            }
                            aria-current={isActive ? 'page' : undefined}
                        >
                            <Icon isActive={isActive} />
                            <span className={`text-xs font-bold ${isActive ? 'font-extrabold' : 'font-medium'}`}>{item.name}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default BottomNav;
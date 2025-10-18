import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeScreen from './screens/HomeScreen';
import ClosetScreen from './screens/ClosetScreen';
import InsightsScreen from './screens/InsightsScreen';
import BottomNav from './components/BottomNav';
import HowToUseModal from './components/HowToUseModal';
// Fix: Import 'Screen' type from the central types file.
import { ClosetItem, Screen } from './types';

// Fix: Removed duplicate 'Screen' type definition. It's now imported from types.ts.

const App: React.FC = () => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [activeScreen, setActiveScreen] = useState<Screen>('home');
    const [closetItems, setClosetItems] = useState<ClosetItem[]>([]);
    const [isHowToUseModalOpen, setIsHowToUseModalOpen] = useState(false);


    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const handleAddItem = (newItem: Omit<ClosetItem, 'id'>) => {
        setClosetItems(prevItems => [...prevItems, { ...newItem, id: Date.now().toString() }]);
    };
    
    const handleUpdateItem = (updatedItem: ClosetItem) => {
        setClosetItems(prevItems =>
            prevItems.map(item => (item.id === updatedItem.id ? updatedItem : item))
        );
    };

    const handleDeleteItem = (itemId: string) => {
        setClosetItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const renderScreen = () => {
        switch (activeScreen) {
            case 'home':
                return <HomeScreen />;
            case 'closet':
                return <ClosetScreen items={closetItems} onAddItem={handleAddItem} onUpdateItem={handleUpdateItem} onDeleteItem={handleDeleteItem} />;
            case 'insights':
                return <InsightsScreen items={closetItems} />;
            default:
                return <HomeScreen />;
        }
    }

    return (
        <div className="min-h-screen font-sans text-text-light dark:text-text-dark transition-colors duration-300">
            <div className="container mx-auto max-w-4xl p-4 pb-28"> {/* Added pb-28 for bottom nav */}
                <Header 
                    theme={theme} 
                    toggleTheme={toggleTheme} 
                    onHowToUseClick={() => setIsHowToUseModalOpen(true)}
                />
                <main className="mt-4">
                    {renderScreen()}
                </main>
                <footer className="text-center py-6 mt-12 border-t border-gray-200 dark:border-black-700">
                    <p className="text-sm text-gray-600 dark:text-gray-500">
                        <span className="font-bold font-serif">Style<span className="text-accent-light dark:text-accent-dark">AI</span></span> - Developed by Om Ahire
                    </p>
                </footer>
            </div>
            <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
            <HowToUseModal isOpen={isHowToUseModalOpen} onClose={() => setIsHowToUseModalOpen(false)} />
        </div>
    );
};

export default App;
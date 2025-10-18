import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ClosetItem } from '../types';

// Helper to find the most frequent string in an array
const getMostFrequent = (arr: string[]): string => {
    if (arr.length === 0) return 'N/A';
    
    const counts = arr.reduce((acc, value) => {
        const key = value.trim() || 'Unspecified';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
};

const vibeData = [
    { name: 'Comfortable', value: 40 },
    { name: 'Classic', value: 30 },
    { name: 'Trendy', value: 15 },
    { name: 'Minimalist', value: 15 },
];
const VIBE_COLORS = ['#F472B6', '#C7D2FE', '#FB7185', '#A4907C'];

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white/60 dark:bg-bkg-dark-end/60 backdrop-blur-sm p-4 rounded-xl shadow-lg flex items-center">
        <div className="p-3 rounded-full bg-primary-light dark:bg-primary-dark mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
            <p className="text-xl font-bold text-text-light dark:text-text-dark">{value}</p>
        </div>
    </div>
);

const InsightsIconLarge = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300 dark:text-gray-600" fill="none" viewBox="0 0 24" stroke="currentColor" strokeWidth={1}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
   </svg>
);


interface InsightsScreenProps {
    items: ClosetItem[];
}

const InsightsScreen: React.FC<InsightsScreenProps> = ({ items }) => {
    
    if (items.length === 0) {
        return (
            <div>
                 <h2 className="text-2xl sm:text-3xl font-bold font-serif mb-6 text-text-light dark:text-text-dark">Your Style Insights</h2>
                 <div className="flex flex-col items-center justify-center text-center h-[50vh] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-white/20 dark:bg-black/20">
                    <InsightsIconLarge />
                    <p className="mt-4 text-text-light/80 dark:text-text-dark/80 max-w-md">
                        Your insights are waiting!
                    </p>
                    <p className="text-text-light/80 dark:text-text-dark/80 max-w-md">
                        Add items to your Digital Closet to see a breakdown of your style.
                    </p>
                </div>
            </div>
        );
    }

    // --- Calculate dynamic insights ---
    const totalItems = items.length;
    const favoriteColor = getMostFrequent(items.map(i => i.color).filter(Boolean)); // .filter(Boolean) removes empty/null/undefined strings
    const topCategory = getMostFrequent(items.map(i => i.category));
    
    const colorCounts = items.reduce((acc, item) => {
        if (item.color && item.color.trim()) {
            const key = item.color.trim().charAt(0).toUpperCase() + item.color.trim().slice(1).toLowerCase();
            acc[key] = (acc[key] || 0) + 1;
        }
        return acc;
    }, {} as Record<string, number>);

    const colorData = Object.entries(colorCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => Number(b.count) - Number(a.count));


    const isDarkMode = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

    return (
        <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif mb-6 text-text-light dark:text-text-dark">Your Style Insights</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <StatCard 
                    title="Total Items" 
                    value={String(totalItems)} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent-light dark:text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>}
                />
                <StatCard 
                    title="Favorite Color" 
                    value={favoriteColor} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent-light dark:text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>}
                />
                 <StatCard 
                    title="Top Category" 
                    value={topCategory} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent-light dark:text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>}
                />
            </div>
            
            <div className="bg-white/60 dark:bg-bkg-dark-end/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg mb-8">
                <h3 className="text-xl font-bold font-serif mb-4 text-text-light dark:text-text-dark">Your Color Palette</h3>
                {colorData.length > 0 ? (
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={colorData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'currentColor', className: 'text-sm dark:fill-gray-300' }} width={80} />
                                <Tooltip cursor={{fill: 'rgba(199, 210, 254, 0.3)'}} contentStyle={{ backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255,255,255,0.8)', borderRadius: '0.5rem', border: 'none' }}/>
                                <Bar dataKey="count" barSize={20}>
                                    {colorData.map((entry, index) => (
                                        <Cell 
                                            key={`cell-${index}`} 
                                            fill={entry.name}
                                            stroke={isDarkMode ? '#4A5568' : '#E2E8F0'}
                                            strokeWidth={1}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <p className="text-center text-gray-500 dark:text-gray-400 py-10">Add colors to your items to see your palette.</p>
                )}
            </div>

            <div className="bg-white/60 dark:bg-bkg-dark-end/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
                <h3 className="text-xl font-bold font-serif mb-1 text-text-light dark:text-text-dark">Your Style Vibe</h3>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">(Sample data based on common styles)</p>
                 <div className="space-y-3">
                    {vibeData.map((vibe, index) => (
                        <div key={vibe.name}>
                            <div className="flex justify-between mb-1">
                                <span className="text-base font-medium text-text-light dark:text-text-dark">{vibe.name}</span>
                                <span className="text-sm font-medium text-text-light dark:text-text-dark">{vibe.value}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                                <div className="h-2.5 rounded-full" style={{ width: `${vibe.value}%`, backgroundColor: VIBE_COLORS[index % VIBE_COLORS.length] }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default InsightsScreen;
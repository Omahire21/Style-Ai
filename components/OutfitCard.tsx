
import React, { useState } from 'react';
import { GeneratedOutfit, OutfitItem } from '../types';
import ShoppingModal from './ShoppingModal';
import LazyImage from './LazyImage';

const ShoppingBagIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H5.502c-.656 0-1.19-.585-1.12-1.243l1.263-12A1.125 1.125 0 015.502 7.5h12.996c.616 0 1.127.465 1.139.987a1.125 1.125 0 01-.283.71z" />
  </svg>
);


interface OutfitCardProps {
    outfit: GeneratedOutfit;
}

const OutfitCard: React.FC<OutfitCardProps> = ({ outfit }) => {
    const [selectedItem, setSelectedItem] = useState<OutfitItem | null>(null);

    const openShoppingModal = (item: OutfitItem) => {
        setSelectedItem(item);
    };

    const closeShoppingModal = () => {
        setSelectedItem(null);
    };

    const renderImageState = () => {
        if (outfit.imageUrl === 'ERROR') {
            return (
                <div className="w-full h-96 bg-red-100 dark:bg-red-900/50 flex items-center justify-center text-center p-4">
                    <div>
                        <svg className="w-12 h-12 mx-auto text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="mt-2 text-red-700 dark:text-red-300 font-semibold">Failed to generate image.</p>
                        <p className="text-sm text-red-600 dark:text-red-400">Please try again.</p>
                    </div>
                </div>
            );
        }

        if (outfit.imageUrl) {
            return <LazyImage src={outfit.imageUrl} alt={outfit.title} className="w-full h-96 object-cover" />;
        }

        return (
            <div className="w-full h-96 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-pulse">
                        <svg className="w-12 h-12 mx-auto text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <p className="mt-2 text-gray-500">Generating image...</p>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-white/60 dark:bg-bkg-dark-end/60 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-2xl">
            <div className="relative">
                {renderImageState()}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-16">
                    <h2 className="text-2xl font-bold font-serif text-white">{outfit.title}</h2>
                </div>
            </div>
            <div className="p-6">
                <p className="text-text-light dark:text-text-dark mb-4 italic">"{outfit.justification}"</p>
                
                <h3 className="text-lg font-semibold mb-3 text-text-light dark:text-text-dark">Outfit Items:</h3>
                <ul className="space-y-2">
                    {outfit.items.map((item, index) => (
                        <li key={index} className="flex justify-between items-center bg-primary-light/50 dark:bg-primary-dark/50 p-3 rounded-lg">
                            <span className="flex-grow text-text-light dark:text-text-dark">{item.itemName}</span>
                            <button 
                                onClick={() => openShoppingModal(item)}
                                className="ml-4 p-2 rounded-full bg-primary-light dark:bg-primary-dark text-text-light dark:text-text-dark hover:bg-secondary-light dark:hover:bg-secondary-dark transition-colors"
                                aria-label={`Shop for ${item.itemName}`}
                            >
                                <ShoppingBagIcon className="w-5 h-5" />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            {selectedItem && (
                <ShoppingModal 
                    isOpen={!!selectedItem}
                    onClose={closeShoppingModal}
                    item={selectedItem}
                />
            )}
        </div>
    );
};

export default OutfitCard;

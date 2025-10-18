import React from 'react';
import { OutfitItem } from '../types';

interface ShoppingModalProps {
    isOpen: boolean;
    onClose: () => void;
    item: OutfitItem;
}

const ShoppingModal: React.FC<ShoppingModalProps> = ({ isOpen, onClose, item }) => {
    if (!isOpen) return null;

    const amazonUrl = `https://www.amazon.in/s?k=${encodeURIComponent(item.searchTerm)}`;
    const flipkartUrl = `https://www.flipkart.com/search?q=${encodeURIComponent(item.searchTerm)}`;
    const meeshoUrl = `https://www.meesho.com/search?q=${encodeURIComponent(item.searchTerm)}`;

    return (
        <div 
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 transition-opacity duration-300"
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                className="bg-bkg-light-start dark:bg-bkg-dark-end p-6 rounded-2xl shadow-2xl w-full max-w-sm m-4 flex flex-col transform transition-all duration-300 scale-95 hover:scale-100"
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold font-serif text-text-light dark:text-text-dark">{item.itemName}</h2>
                    <button onClick={onClose} className="text-2xl text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">&times;</button>
                </div>
                
                <div className="space-y-3">
                     <p className="text-sm text-center font-medium text-gray-600 dark:text-gray-400 mb-4">Search for this item on your favorite platform:</p>
                     <a href={amazonUrl} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-3 px-4 rounded-lg font-semibold text-white bg-[#FF9900] hover:bg-opacity-90 transition-all">
                        Amazon.in
                     </a>
                     <a href={flipkartUrl} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-3 px-4 rounded-lg font-semibold text-white bg-[#2874F0] hover:bg-opacity-90 transition-all">
                        Flipkart
                     </a>
                      <a href={meeshoUrl} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-3 px-4 rounded-lg font-semibold text-white bg-[#F43397] hover:bg-opacity-90 transition-all">
                        Meesho
                     </a>
                </div>
            </div>
        </div>
    );
};

export default ShoppingModal;
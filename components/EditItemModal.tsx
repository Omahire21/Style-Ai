import React, { useState, useRef, useEffect } from 'react';
import { ClosetItem } from '../types';

interface EditItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    item: ClosetItem | null;
    onUpdate: (item: ClosetItem) => void;
}

const CATEGORIES = ['Topwear', 'Bottomwear', 'Outerwear', 'Footwear', 'Accessory', 'Dress'];

const EditItemModal: React.FC<EditItemModalProps> = ({ isOpen, onClose, item, onUpdate }) => {
    const [name, setName] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [color, setColor] = useState('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (item) {
            setName(item.name);
            setCategory(item.category);
            setColor(item.color);
            setImagePreview(item.imageUrl);
        } else {
            // Reset form when modal is closed or item is null
            setName('');
            setCategory(CATEGORIES[0]);
            setColor('');
            setImagePreview(null);
            setError(null);
        }
    }, [item]);

    if (!isOpen || !item) return null;

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.size > 16 * 1024 * 1024) { // 16MB limit
                setError("Image size cannot exceed 16MB.");
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                const imageUrl = reader.result as string;
                setImagePreview(imageUrl);
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !category || !imagePreview) {
            setError("Please fill out all fields and upload an image.");
            return;
        }
        onUpdate({ ...item, name, category, color, imageUrl: imagePreview });
    };

    return (
        <div 
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 transition-opacity duration-300 p-4"
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                className="bg-bkg-light-start dark:bg-bkg-dark-end p-6 rounded-2xl shadow-2xl w-full max-w-md flex flex-col transform transition-all duration-300"
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold font-serif text-text-light dark:text-text-dark">Edit Item</h2>
                    <button onClick={onClose} className="text-2xl text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">&times;</button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div 
                        className="w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-center cursor-pointer hover:bg-primary-light/50 dark:hover:bg-primary-dark/50"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-contain rounded-lg p-1" />
                        ) : (
                            <div className="text-gray-500">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <p>Click to upload image</p>
                                <p className="text-xs mt-1">PNG, JPG up to 16MB</p>
                            </div>
                        )}
                    </div>
                    
                    <div>
                        <label htmlFor="editItemName" className="block mb-2 text-sm font-semibold text-text-light dark:text-text-dark">Item Name</label>
                        <input type="text" id="editItemName" value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 rounded-md bg-white/80 dark:bg-primary-dark/50 border border-secondary-light dark:border-primary-dark" required />
                    </div>

                    <div>
                        <label htmlFor="editCategory" className="block mb-2 text-sm font-semibold text-text-light dark:text-text-dark">Category</label>
                        <select id="editCategory" value={category} onChange={e => setCategory(e.target.value)} className="w-full px-3 py-2 rounded-md bg-white/80 dark:bg-primary-dark/50 border border-secondary-light dark:border-primary-dark" required>
                            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="editColor" className="block mb-2 text-sm font-semibold text-text-light dark:text-text-dark">Color</label>
                         <div className="relative">
                            <input 
                                type="text" 
                                id="editColor" 
                                value={color} 
                                onChange={e => setColor(e.target.value)}
                                placeholder="e.g., Royal Blue"
                                className="w-full px-3 py-2 rounded-md bg-white/80 dark:bg-primary-dark/50 border border-secondary-light dark:border-primary-dark"
                            />
                        </div>
                    </div>
                    
                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={onClose} className="py-2 px-4 rounded-lg font-semibold bg-primary-light dark:bg-primary-dark hover:bg-secondary-light dark:hover:bg-secondary-dark transition-colors">Cancel</button>
                        <button type="submit" className="py-2 px-4 rounded-lg font-semibold text-white bg-accent-light dark:bg-accent-dark hover:opacity-90 transition-opacity">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditItemModal;
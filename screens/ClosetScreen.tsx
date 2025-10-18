
import React, { useState } from 'react';
import { ClosetItem } from '../types';
import AddItemModal from '../components/AddItemModal';
import EditItemModal from '../components/EditItemModal';
import ConfirmationModal from '../components/ConfirmationModal';
import LazyImage from '../components/LazyImage';

const ClosetIconLarge = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
);

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const EditIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
);

const DeleteIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.134H8.09a2.09 2.09 0 00-2.09 2.134v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);


interface ClosetScreenProps {
    items: ClosetItem[];
    onAddItem: (item: Omit<ClosetItem, 'id'>) => void;
    onUpdateItem: (item: ClosetItem) => void;
    onDeleteItem: (id: string) => void;
}

const ClosetScreen: React.FC<ClosetScreenProps> = ({ items, onAddItem, onUpdateItem, onDeleteItem }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<ClosetItem | null>(null);
    const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);


    const handleAddItem = (newItem: Omit<ClosetItem, 'id'>) => {
        onAddItem(newItem);
        setIsAddModalOpen(false);
    };
    
    const handleOpenEditModal = (item: ClosetItem) => {
        setEditingItem(item);
        setIsEditModalOpen(true);
    };

    const handleCloseEditModal = () => {
        setIsEditModalOpen(false);
        setEditingItem(null);
    };

    const handleUpdateItem = (updatedItem: ClosetItem) => {
        onUpdateItem(updatedItem);
        handleCloseEditModal();
    };

    const handleDeleteClick = (itemId: string) => {
        setItemToDelete(itemId);
        setIsDeleteConfirmOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            onDeleteItem(itemToDelete);
        }
        setIsDeleteConfirmOpen(false);
        setItemToDelete(null);
    };


    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl sm:text-3xl font-bold font-serif text-text-light dark:text-text-dark">My Digital Closet</h2>
                 <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 py-2 px-4 text-sm font-semibold text-white rounded-lg bg-accent-light dark:bg-accent-dark hover:opacity-90 transition-all transform hover:scale-105"
                >
                    <PlusIcon className="w-5 h-5"/>
                    Add Item
                </button>
            </div>

            {items.length === 0 ? (
                 <div className="flex flex-col items-center justify-center text-center h-[50vh] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-white/20 dark:bg-black/20">
                    <ClosetIconLarge />
                    <p className="mt-4 text-text-light/80 dark:text-text-dark/80 max-w-md">
                        Your closet is empty.
                    </p>
                    <p className="text-text-light/80 dark:text-text-dark/80 max-w-md">
                        Click "Add Item" to build your digital wardrobe!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {items.map(item => (
                        <div 
                            key={item.id} 
                            className="bg-white/60 dark:bg-bkg-dark-end/60 backdrop-blur-sm rounded-lg shadow-md overflow-hidden group flex flex-col"
                        >
                            <div className="relative">
                                <LazyImage src={item.imageUrl} alt={item.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"/>
                            </div>
                            <div className="p-3 flex-grow flex flex-col">
                                <h3 className="font-semibold text-text-light dark:text-text-dark truncate flex-grow">{item.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                                <div className="flex justify-end items-center gap-2 mt-2">
                                     <button
                                        onClick={() => handleOpenEditModal(item)}
                                        className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-accent-light dark:hover:text-accent-dark hover:bg-primary-light dark:hover:bg-secondary-dark rounded-full transition-colors"
                                        aria-label="Edit item"
                                    >
                                        <EditIcon className="w-5 h-5"/>
                                    </button>
                                     <button
                                        onClick={() => handleDeleteClick(item.id)}
                                        className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full transition-colors"
                                        aria-label="Delete item"
                                    >
                                        <DeleteIcon className="w-5 h-5"/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <AddItemModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAddItem={handleAddItem}
            />
            
            <EditItemModal
                isOpen={isEditModalOpen}
                onClose={handleCloseEditModal}
                item={editingItem}
                onUpdate={handleUpdateItem}
            />

            <ConfirmationModal
                isOpen={isDeleteConfirmOpen}
                onClose={() => setIsDeleteConfirmOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Delete Item"
                message="Are you sure you want to delete this item? This action cannot be undone."
            />
        </div>
    );
};

export default ClosetScreen;

import React from 'react';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
    if (!isOpen) return null;

    return (
        <div 
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 transition-opacity duration-300 p-4"
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                className="bg-bkg-light-start dark:bg-bkg-dark-end p-6 rounded-2xl shadow-2xl w-full max-w-sm flex flex-col transform transition-all duration-300"
            >
                <h2 className="text-xl font-bold font-serif text-text-light dark:text-text-dark mb-4">{title}</h2>
                <p className="text-text-light dark:text-text-dark/80 mb-6">{message}</p>
                <div className="flex justify-end gap-3">
                    <button 
                        onClick={onClose} 
                        className="py-2 px-4 rounded-lg font-semibold bg-primary-light dark:bg-primary-dark hover:bg-secondary-light dark:hover:bg-secondary-dark transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={onConfirm} 
                        className="py-2 px-4 rounded-lg font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;
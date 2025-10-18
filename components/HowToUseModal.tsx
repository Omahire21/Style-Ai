import React, { useState } from 'react';

interface HowToUseModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// --- NEW UI-based SVG Illustrations for the slides ---

const WelcomeVisual = () => (
    <g transform="translate(5, 5)">
        <path d="M50 10 L60 30 L80 35 L65 50 L70 70 L50 60 L30 70 L35 50 L20 35 L40 30 Z" className="text-accent-light dark:text-accent-dark" fill="currentColor" opacity="0.2" transform="scale(1.2) translate(-8, -8)"/>
        <text x="45" y="45" fontFamily="serif" fontSize="16" fontWeight="bold" textAnchor="middle" className="fill-text-light dark:fill-text-dark">
            Style
            <tspan className="fill-accent-light dark:fill-accent-dark">AI</tspan>
        </text>
    </g>
);

const GenerateVisual = () => (
    <g className="text-text-light dark:text-text-dark">
        <rect x="10" y="10" width="80" height="60" rx="5" className="fill-white/50 dark:fill-bkg-dark-end/50" />
        <text x="15" y="22" fontSize="5" fontWeight="bold">Occasion</text>
        <rect x="15" y="26" width="20" height="6" rx="3" className="fill-accent-light dark:fill-accent-dark" />
        <rect x="37" y="26" width="20" height="6" rx="3" className="fill-white dark:fill-primary-dark/50" />
        <text x="15" y="40" fontSize="5" fontWeight="bold">Vibe / Style</text>
        <rect x="15" y="44" width="20" height="6" rx="3" className="fill-white dark:fill-primary-dark/50" />
        <rect x="37" y="44" width="20" height="6" rx="3" className="fill-accent-light dark:fill-accent-dark" />
        <rect x="15" y="55" width="70" height="10" rx="3" className="fill-accent-light dark:fill-accent-dark" />
        <text x="50" y="61.5" textAnchor="middle" fontSize="5" fontWeight="bold" className="fill-white">Generate Outfits</text>
    </g>
);

const ClosetVisual = () => (
    <g className="text-text-light dark:text-text-dark">
        <rect x="10" y="10" width="80" height="60" rx="5" className="fill-white/50 dark:fill-bkg-dark-end/50" />
        <text x="15" y="20" fontSize="5" fontWeight="bold">My Digital Closet</text>
        <rect x="70" y="15" width="15" height="6" rx="3" className="fill-accent-light dark:fill-accent-dark" />
        <text x="77.5" y="19" textAnchor="middle" fontSize="3" fontWeight="bold" className="fill-white">+ Add</text>
        {/* Closet Items */}
        <rect x="15" y="25" width="18" height="22" rx="2" className="fill-white dark:fill-primary-dark" />
        <rect x="16" y="26" width="16" height="14" rx="1" className="fill-secondary-light dark:fill-secondary-dark" />
        <rect x="38" y="25" width="18" height="22" rx="2" className="fill-white dark:fill-primary-dark" />
        <rect x="39" y="26" width="16" height="14" rx="1" className="fill-secondary-light dark:fill-secondary-dark" />
        <rect x="61" y="25" width="18" height="22" rx="2" className="fill-white dark:fill-primary-dark" />
        <rect x="62" y="26" width="16" height="14" rx="1" className="fill-secondary-light dark:fill-secondary-dark" />
    </g>
);

const ManageVisual = () => (
    <g className="text-text-light dark:text-text-dark">
        <rect x="25" y="20" width="50" height="40" rx="5" className="fill-white dark:fill-primary-dark" stroke="#E0E7FF" strokeWidth="0.5"/>
        <rect x="27" y="22" width="46" height="25" rx="2" className="fill-secondary-light dark:fill-secondary-dark" />
        <text x="30" y="52" fontSize="3">Item Name</text>
         {/* Buttons */}
        <g transform="translate(60, 48)">
            <circle r="4" className="fill-primary-light dark:fill-secondary-dark" />
             <path d="M-1.5 -0.5 l1 -1 l1.5 1.5 l-1 1z M0.5 -1.5 l1 1" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
        </g>
         <g transform="translate(68, 48)">
            <circle r="4" className="fill-primary-light dark:fill-secondary-dark" />
            <path d="M-1 -1 l2 2 M1 -1 l-2 2" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
        </g>
    </g>
);

const InsightsVisual = () => (
    <g className="text-text-light dark:text-text-dark">
        <rect x="10" y="10" width="80" height="60" rx="5" className="fill-white/50 dark:fill-bkg-dark-end/50" />
        {/* Stat Cards */}
        <rect x="15" y="15" width="20" height="10" rx="3" className="fill-white dark:fill-primary-dark" />
        <rect x="40" y="15" width="20" height="10" rx="3" className="fill-white dark:fill-primary-dark" />
        <rect x="65" y="15" width="20" height="10" rx="3" className="fill-white dark:fill-primary-dark" />
         {/* Bar Chart */}
        <text x="15" y="35" fontSize="4" fontWeight="bold">Your Color Palette</text>
        <rect x="15" y="40" width="60" height="25" rx="3" className="fill-white dark:fill-primary-dark" />
        <rect x="25" y="45" width="45" height="3" rx="1" className="fill-accent-light dark:fill-accent-dark" />
        <rect x="25" y="52" width="35" height="3" rx="1" className="fill-secondary-light dark:fill-secondary-dark" />
    </g>
);


const slides = [
    {
        title: { en: "Welcome to StyleAI!", hi: "StyleAI में आपका स्वागत है!" },
        description: { en: "Your personal styling partner. Let's walk through how to get the most out of the app.", hi: "आपका व्यक्तिगत स्टाइलिंग पार्टनर। आइए देखें कि ऐप का अधिकतम लाभ कैसे उठाया जाए।" },
        visual: WelcomeVisual
    },
    {
        title: { en: "1. Generate AI Looks", hi: "१. AI लुक्स जेनरेट करें" },
        description: { en: "On the Home screen, select your preferences like occasion and vibe, then tap 'Generate Outfits' to get three unique, AI-curated looks.", hi: "होम स्क्रीन पर, अपनी पसंद जैसे अवसर और वाइब चुनें, फिर तीन अद्वितीय, AI-क्यूरेटेड लुक्स पाने के लिए 'जेनरेट आउटफिट्स' पर टैप करें।" },
        visual: GenerateVisual
    },
    {
        title: { en: "2. Build Your Digital Closet", hi: "२. अपना डिजिटल क्लोसेट बनाएं" },
        description: { en: "Navigate to the Closet tab and tap 'Add Item'. Upload a photo of your clothing to create your personal digital wardrobe.", hi: "क्लोसेट टैब पर जाएं और 'आइटम जोड़ें' पर टैप करें। अपनी व्यक्तिगत डिजिटल अलमारी बनाने के लिए अपने कपड़ों की एक तस्वीर अपलोड करें।" },
        visual: ClosetVisual
    },
    {
        title: { en: "3. Manage Your Wardrobe", hi: "३. अपनी अलमारी प्रबंधित करें" },
        description: { en: "Easily manage your items in the closet. Use the icons on each item to edit details or delete it from your collection.", hi: "क्लोसेट में अपने आइटम आसानी से प्रबंधित करें। विवरण संपादित करने या इसे अपने संग्रह से हटाने के लिए प्रत्येक आइटम पर दिए गए आइकन का उपयोग करें।" },
        visual: ManageVisual
    },
    {
        title: { en: "4. Discover Your Style Insights", hi: "४. अपनी स्टाइल इनसाइट्स खोजें" },
        description: { en: "The Insights tab analyzes your closet to reveal your color palette, top categories, and more. The more items you add, the smarter it gets!", hi: "इनसाइट्स टैब आपके क्लोसेट का विश्लेषण करके आपके रंग पैलेट, शीर्ष श्रेणियों और बहुत कुछ को प्रकट करता है। आप जितने अधिक आइटम जोड़ेंगे, यह उतना ही स्मार्ट होता जाएगा!" },
        visual: InsightsVisual
    }
];

const HowToUseModal: React.FC<HowToUseModalProps> = ({ isOpen, onClose }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    if (!isOpen) return null;

    const handleClose = () => {
        onClose();
        setTimeout(() => setCurrentSlide(0), 300);
    };

    const goToNext = () => setCurrentSlide(s => Math.min(s + 1, slides.length - 1));
    const goToPrev = () => setCurrentSlide(s => Math.max(s - 1, 0));

    const Slide = slides[currentSlide];
    const Visual = Slide.visual;

    return (
        <div 
            onClick={handleClose}
            className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 transition-opacity duration-300 p-4"
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                className="bg-bkg-light-start dark:bg-bkg-dark-end p-6 rounded-2xl shadow-2xl w-full max-w-md flex flex-col transform transition-all duration-300"
            >
                <div className="flex justify-between items-center mb-4">
                     <div>
                        <h2 className="text-xl font-bold font-serif text-text-light dark:text-text-dark">{Slide.title.en}</h2>
                        <h3 className="text-lg font-serif text-accent-light dark:text-accent-dark">{Slide.title.hi}</h3>
                    </div>
                    <button onClick={handleClose} className="text-2xl text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">&times;</button>
                </div>

                <div className="h-48 bg-primary-light/50 dark:bg-primary-dark/50 rounded-lg my-4 flex items-center justify-center">
                    <svg viewBox="0 0 100 80" className="w-full h-full p-2">
                      <Visual />
                    </svg>
                </div>

                <div className="text-center mb-6 min-h-[80px]">
                    <p className="text-text-light dark:text-text-dark/90">{Slide.description.en}</p>
                    <p className="text-sm text-text-light/80 dark:text-text-dark/70 mt-1">{Slide.description.hi}</p>
                </div>
                
                <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                        {slides.map((_, index) => (
                            <div 
                                key={index}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-6 bg-accent-light dark:bg-accent-dark' : 'w-2 bg-gray-300 dark:bg-gray-600'}`}
                            />
                        ))}
                    </div>

                    <div className="flex gap-3">
                        {currentSlide > 0 && (
                            <button onClick={goToPrev} className="py-2 px-4 rounded-lg font-semibold bg-primary-light dark:bg-primary-dark hover:bg-secondary-light dark:hover:bg-secondary-dark transition-colors">
                                Prev <span className="hidden sm:inline">/ पिछला</span>
                            </button>
                        )}
                        {currentSlide < slides.length - 1 ? (
                            <button onClick={goToNext} className="py-2 px-4 rounded-lg font-semibold text-white bg-accent-light dark:bg-accent-dark hover:opacity-90 transition-opacity">
                                Next <span className="hidden sm:inline">/ अगला</span>
                            </button>
                        ) : (
                             <button onClick={handleClose} className="py-2 px-4 rounded-lg font-semibold text-white bg-accent-light dark:bg-accent-dark hover:opacity-90 transition-opacity">
                                Got It! <span className="hidden sm:inline">/ समझ गया!</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowToUseModal;
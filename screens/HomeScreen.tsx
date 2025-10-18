
import React, { useState, useEffect } from 'react';
import { 
    GENDER_OPTIONS, AGE_GROUP_OPTIONS, OCCASION_OPTIONS, 
    VIBE_OPTIONS, BUDGET_OPTIONS, SunIcon, CloudIcon, PartlyCloudyIcon 
} from '../constants';
import { generateOutfitSuggestions, generateOutfitImage } from '../services/geminiService';
import { GeneratedOutfit } from '../types';
import OutfitCard from '../components/OutfitCard';

const HomeScreen: React.FC = () => {
    const [gender, setGender] = useState(GENDER_OPTIONS[0]);
    const [ageGroup, setAgeGroup] = useState(AGE_GROUP_OPTIONS[0]);
    const [occasion, setOccasion] = useState(OCCASION_OPTIONS[0]);
    const [vibe, setVibe] = useState(VIBE_OPTIONS[0]);
    const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
    
    const [weather, setWeather] = useState<string | null>(null);
    const [weatherLoading, setWeatherLoading] = useState(true);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [outfits, setOutfits] = useState<GeneratedOutfit[]>([]);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`);
                    const data = await response.json();
                    const temp = data.current.temperature_2m;
                    const weatherCode = data.current.weather_code;
                    const weatherDesc = getWeatherDescription(weatherCode);
                    setWeather(`${weatherDesc}, ${temp}°C`);
                } catch (e) {
                    setWeather("Could not fetch weather");
                } finally {
                    setWeatherLoading(false);
                }
            }, () => {
                setWeather("Location access denied.");
                setWeatherLoading(false);
            });
        } else {
            setWeather("Geolocation not supported.");
            setWeatherLoading(false);
        }
    }, []);

    const getWeatherDescription = (code: number) => {
        if (code === 0) return "Clear sky";
        if (code >= 1 && code <= 3) return "Partly cloudy";
        if (code >= 45 && code <= 48) return "Foggy";
        if (code >= 51 && code <= 67) return "Rainy";
        if (code >= 71 && code <= 77) return "Snowy";
        if (code >= 80 && code <= 82) return "Rain showers";
        if (code >= 95 && code <= 99) return "Thunderstorm";
        return "Cloudy";
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setOutfits([]);

        try {
            // 1. Get text suggestions first
            const outfitDetailsArray = await generateOutfitSuggestions(gender, ageGroup, occasion, vibe, budget, weather ?? undefined);
            
            // 2. Generate all images in parallel and create complete outfit objects
            const outfitsWithImages = await Promise.all(
                outfitDetailsArray.map(async (detail) => {
                    try {
                        const imageUrl = await generateOutfitImage(detail.mainImagePrompt);
                        return { ...detail, imageUrl }; // Return the complete outfit object
                    } catch (imageError) {
                        console.error(`Error generating image for outfit:`, imageError);
                        return { ...detail, imageUrl: 'ERROR' }; // Handle image generation error
                    }
                })
            );
            
            // 3. Set the state once with all the data ready
            setOutfits(outfitsWithImages);

        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred.');
            }
        } finally {
            setLoading(false);
        }
    };

    const renderButtonSelect = (label: string, value: string, setter: (val: string) => void, options: string[]) => (
        <div>
            <label className="block mb-3 text-sm font-semibold text-text-light dark:text-text-dark">{label}</label>
            <div className="flex flex-wrap gap-2 sm:gap-3">
                {options.map(option => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => setter(option)}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ease-in-out border
                            ${value === option 
                                ? 'bg-accent-light dark:bg-accent-dark text-white border-transparent shadow-md' 
                                : 'bg-white/60 dark:bg-primary-dark/50 text-text-light dark:text-text-dark border-secondary-light dark:border-primary-dark hover:bg-secondary-light dark:hover:bg-primary-dark'
                            }`
                        }
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
    
    const WeatherDisplay = () => {
        if (weatherLoading) {
            return <div className="text-center p-3 bg-white/50 dark:bg-primary-dark/40 rounded-lg animate-pulse">Fetching your local weather...</div>;
        }
        if (!weather || weather.includes("Could not") || weather.includes("denied") || weather.includes("not supported")) {
            return <div className="text-center p-3 bg-red-100 dark:bg-red-900/50 rounded-lg text-sm">{weather}</div>;
        }
        const Icon = weather.includes('Clear') ? SunIcon : weather.includes('Partly') ? PartlyCloudyIcon : CloudIcon;
        return (
             <div className="flex items-center justify-center p-3 rounded-lg bg-primary-light/50 dark:bg-primary-dark/50">
                <Icon className="w-6 h-6 mr-3 text-accent-light dark:text-accent-dark" />
                <span className="font-semibold text-text-light dark:text-text-dark">{weather}</span>
            </div>
        );
    }
    
    return (
        <div>
            <div className="bg-white/50 dark:bg-bkg-dark-end/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg">
                <h2 className="text-xl sm:text-2xl font-bold font-serif mb-2 text-text-light dark:text-text-dark">Describe Your Style Needs</h2>
                <p className="mb-6 text-text-light dark:text-text-dark/80 text-sm sm:text-base">Select your preferences, and let our AI create three unique looks for you.</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="space-y-6">
                        <WeatherDisplay />
                        {renderButtonSelect('Gender', gender, setGender, GENDER_OPTIONS)}
                        {renderButtonSelect('Age Group', ageGroup, setAgeGroup, AGE_GROUP_OPTIONS)}
                        {renderButtonSelect('Occasion', occasion, setOccasion, OCCASION_OPTIONS)}
                        {renderButtonSelect('Vibe / Style', vibe, setVibe, VIBE_OPTIONS)}
                        {renderButtonSelect('Budget', budget, setBudget, BUDGET_OPTIONS)}
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full mt-8 py-4 px-6 text-lg font-semibold text-white rounded-lg bg-accent-light dark:bg-accent-dark hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                    >
                        {loading ? 'Crafting Your Looks...' : 'Generate Outfits'}
                    </button>
                </form>
            </div>

            {error && (
                <div className="mt-8 p-4 text-center text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/50 rounded-lg">
                    <p><strong>Oops!</strong> {error}</p>
                </div>
            )}

            {loading && outfits.length === 0 && (
                 <div className="mt-8 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-light dark:border-accent-dark mx-auto"></div>
                    <p className="mt-4 text-lg font-semibold text-text-light dark:text-text-dark">Generating your personalized styles...</p>
                    <p className="text-sm text-text-light/80 dark:text-text-dark/80">This may take a moment.</p>
                </div>
            )}

            {outfits.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-2xl sm:text-3xl font-bold font-serif mb-6 text-center text-text-light dark:text-text-dark">Your AI-Generated Looks</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {outfits.map((outfit, index) => (
                            <OutfitCard key={index} outfit={outfit} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HomeScreen;

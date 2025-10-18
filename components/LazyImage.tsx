
import React, { useState, useEffect } from 'react';

interface LazyImageProps {
    src: string;
    alt: string;
    className?: string;
}

const LazyImage: React.FC<LazyImageProps> = ({ src, alt, className }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Reset loaded state if src changes to handle re-renders
        setIsLoaded(false);
    }, [src]);

    return (
        <img
            src={src}
            alt={alt}
            onLoad={() => setIsLoaded(true)}
            className={`${className} transition-opacity duration-500 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
    );
};

export default LazyImage;

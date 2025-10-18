// --- An expanded mapping of common color names to HEX values ---
const COLOR_MAP: { name: string; hex: string }[] = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Gray', hex: '#808080' },
    { name: 'Silver', hex: '#C0C0C0' },
    { name: 'Maroon', hex: '#800000' },
    { name: 'Red', hex: '#FF0000' },
    { name: 'Olive', hex: '#808000' },
    { name: 'Yellow', hex: '#FFFF00' },
    { name: 'Green', hex: '#008000' },
    { name: 'Lime', hex: '#00FF00' },
    { name: 'Teal', hex: '#008080' },
    { name: 'Aqua', hex: '#00FFFF' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Dark Blue', hex: '#00008B' },
    { name: 'Blue', hex: '#0000FF' },
    { name: 'Light Blue', hex: '#ADD8E6' },
    { name: 'Purple', hex: '#800080' },
    { name: 'Fuchsia', hex: '#FF00FF' },
    { name: 'Brown', hex: '#A52A2A' },
    { name: 'Beige', hex: '#F5F5DC' },
    { name: 'Cream', hex: '#FFFDD0' },
    { name: 'Tan', hex: '#D2B48C' },
    { name: 'Pink', hex: '#FFC0CB' },
    { name: 'Orange', hex: '#FFA500' },
    { name: 'Gold', hex: '#FFD700' },
    { name: 'Khaki', hex: '#F0E68C'},
    { name: 'Indigo', hex: '#4B0082'},
    { name: 'Burgundy', hex: '#800020' },
];

// --- Helper functions to convert between HEX and RGB ---
const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? {
              r: parseInt(result[1], 16),
              g: parseInt(result[2], 16),
              b: parseInt(result[3], 16),
          }
        : null;
};

// --- Function to find the closest color name from our map ---
const findClosestColorName = (hex: string): string => {
    const targetRgb = hexToRgb(hex);
    if (!targetRgb) return 'Unknown';

    let closestColor = { name: 'Unknown', distance: Infinity };

    for (const color of COLOR_MAP) {
        const colorRgb = hexToRgb(color.hex);
        if (colorRgb) {
            // Calculate Euclidean distance in 3D RGB space
            const distance = Math.sqrt(
                Math.pow(targetRgb.r - colorRgb.r, 2) +
                Math.pow(targetRgb.g - colorRgb.g, 2) +
                Math.pow(targetRgb.b - colorRgb.b, 2)
            );

            if (distance < closestColor.distance) {
                closestColor = { name: color.name, distance };
            }
        }
    }
    return closestColor.name;
};


// --- Main function to get the dominant color from an image URL ---
const getDominantColorHex = (imageUrl: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.src = imageUrl;

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                reject(new Error('Could not get canvas context'));
                return;
            }

            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            let data;
            try {
                data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            } catch (e) {
                reject(e);
                return;
            }

            const colorCounts: { [key: string]: number } = {};
            let maxCount = 0;
            let dominantColor = '';

            // --- Primary Method: Filter out irrelevant pixels ---
            for (let i = 0; i < data.length; i += 20) { // Sample every 5th pixel for performance
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const alpha = data[i + 3];

                // 1. Skip transparent/semi-transparent pixels
                if (alpha < 128) continue;
                // 2. Skip very light pixels (background)
                if (r > 250 && g > 250 && b > 250) continue;
                // 3. Skip very dark pixels (shadows)
                if (r < 10 && g < 10 && b < 10) continue;
                // 4. Skip desaturated (grayscale) pixels to focus on the actual color
                const max = Math.max(r, g, b);
                const min = Math.min(r, g, b);
                if (max - min < 20) continue;

                const rgb = `${r},${g},${b}`;
                colorCounts[rgb] = (colorCounts[rgb] || 0) + 1;

                if (colorCounts[rgb] > maxCount) {
                    maxCount = colorCounts[rgb];
                    dominantColor = rgb;
                }
            }
            
            // --- Fallback Method: If filtering removed all pixels (e.g., for a grayscale item) ---
            if (!dominantColor) {
                maxCount = 0; // Reset count
                for (let i = 0; i < data.length; i += 20) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];
                    const alpha = data[i + 3];

                    // Use only basic filtering for the fallback
                    if (alpha < 128 || (r > 250 && g > 250 && b > 250) || (r < 10 && g < 10 && b < 10)) {
                        continue;
                    }
                    
                    const rgb = `${r},${g},${b}`;
                    colorCounts[rgb] = (colorCounts[rgb] || 0) + 1;
                    if (colorCounts[rgb] > maxCount) {
                        maxCount = colorCounts[rgb];
                        dominantColor = rgb;
                    }
                }
            }

            // If still no color found, default to a fallback gray.
            if (!dominantColor) {
                resolve('#808080');
                return;
            }

            const [r, g, b] = dominantColor.split(',').map(Number);
            const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
            resolve(hex);
        };
        img.onerror = (err) => {
            reject(err);
        };
    });
};

export const getDominantColorNameFromUrl = async (imageUrl: string): Promise<string> => {
    const hex = await getDominantColorHex(imageUrl);
    return findClosestColorName(hex);
};

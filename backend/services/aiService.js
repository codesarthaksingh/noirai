// Service to handle AI generation using Stable Diffusion (via Pollinations)
export const generateImageFromAPI = async (prompt, style, size) => {
    
    // 1. Modify prompt based on style
    const styleModifiers = {
        anime: "anime artwork, anime style, highly detailed",
        cartoon: "cartoonish, 2d vector art, flat colors",
        "3d": "3d render, unreal engine 5, octane render",
        realistic: "photorealistic, 8k resolution, highly detailed"
    };
    
    const finalPrompt = encodeURIComponent(`${prompt}, ${styleModifiers[style] || ''}`);
    const randomSeed = Math.floor(Math.random() * 1000000);

    // 2. Determine Dimensions based on Size Selection
    let width = 1024;
    let height = 1024; // Default to Square

    if (size === 'portrait') {
        width = 768;
        height = 1024;
    } else if (size === 'landscape') {
        width = 1024;
        height = 768;
    }

    // 3. Fetch from the API using dynamic dimensions
    const url = `https://image.pollinations.ai/prompt/${finalPrompt}?width=${width}&height=${height}&nologo=true&seed=${randomSeed}`;

    // 4. Disguise as a browser to prevent Cloudflare blocking
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'image/jpeg'
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to generate image. Status: ${response.status}`);
    }

    // 5. Convert binary image blob to Base64
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = `data:image/jpeg;base64,${buffer.toString('base64')}`;
    
    return base64Image;
};
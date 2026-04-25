// --- API Configuration ---
const API_URL = 'http://localhost:5000/api';

// --- Global Variables ---
let currentImageData = null;

// --- Navigation Logic (Single Page App behavior) ---
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.page-section');

function navigateTo(targetId) {
    // Hide all sections
    sections.forEach(section => section.classList.add('hidden'));
    // Remove active class from all links
    navLinks.forEach(link => link.classList.remove('active'));

    // Show target section
    document.getElementById(targetId).classList.remove('hidden');
    
    // Highlight active nav link
    const activeLink = document.querySelector(`.nav-links a[data-target="${targetId}"]`);
    if(activeLink) activeLink.classList.add('active');

    // If navigating to gallery, fetch images
    if (targetId === 'gallery-section') {
        fetchGallery();
    }
}

// Add click listeners to nav items
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = e.target.getAttribute('data-target');
        navigateTo(targetId);
    });
});


// --- Generator Logic ---
const generateForm = document.getElementById('generate-form');
const generateBtn = document.getElementById('generate-btn');
const btnText = document.getElementById('btn-text');
const errorMessage = document.getElementById('error-message');

const previewContainer = document.getElementById('preview-container');
const emptyText = document.querySelector('.empty-text');
const loader = document.getElementById('loader');
const resultImage = document.getElementById('result-image');
const imageActions = document.getElementById('image-actions');
const downloadBtn = document.getElementById('download-btn');

generateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const prompt = document.getElementById('prompt').value;
    const style = document.getElementById('style').value;
    const size = document.getElementById('size').value;

    if (!prompt.trim()) {
        errorMessage.textContent = "Prompt is required.";
        return;
    }

    // Reset UI for loading state
    errorMessage.textContent = "";
    generateBtn.disabled = true;
    btnText.textContent = "PROCESSING...";
    
    emptyText.classList.add('hidden');
    resultImage.classList.add('hidden');
    imageActions.classList.add('hidden');
    loader.classList.remove('hidden');

    try {
        const response = await fetch(`${API_URL}/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt, style, size })
        });

        const data = await response.json();

        if (data.success) {
            currentImageData = data.image.imageUrl;
            resultImage.src = currentImageData;
            
            // Show image and actions, hide loader
            loader.classList.add('hidden');
            resultImage.classList.remove('hidden');
            imageActions.classList.remove('hidden');
        } else {
            throw new Error(data.error || 'Failed to generate');
        }
    } catch (error) {
        console.error("Error:", error);
        errorMessage.textContent = "Failed to generate image. Please try again.";
        loader.classList.add('hidden');
        emptyText.classList.remove('hidden');
    } finally {
        generateBtn.disabled = false;
        btnText.textContent = "GENERATE";
    }
});

// Download Logic
downloadBtn.addEventListener('click', () => {
    if (!currentImageData) return;
    const a = document.createElement('a');
    a.href = currentImageData;
    a.download = `noir-ai-${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
});


// --- Gallery Logic ---
async function fetchGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    const galleryLoader = document.getElementById('gallery-loader');

    // Reset Gallery
    galleryGrid.innerHTML = '';
    galleryLoader.classList.remove('hidden');

    try {
        const response = await fetch(`${API_URL}/images`);
        const data = await response.json();

        if (data.success) {
            galleryLoader.classList.add('hidden');
            
            if (data.images.length === 0) {
                galleryGrid.innerHTML = '<p style="color:#666">No images generated yet.</p>';
                return;
            }

            data.images.forEach(image => {
                const date = new Date(image.createdAt).toLocaleDateString();
                
                // Construct card HTML safely
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${image.imageUrl}" alt="AI Art">
                    <p class="card-title">"${image.prompt}"</p>
                    <div class="card-meta">
                        <span>${image.style}</span>
                        <span>${date}</span>
                    </div>
                `;
                galleryGrid.appendChild(card);
            });
        }
    } catch (error) {
        console.error("Error fetching gallery:", error);
        galleryLoader.classList.add('hidden');
        galleryGrid.innerHTML = '<p style="color:#ff4444">Failed to load archives.</p>';
    }
}
// --- API Configuration ---
const API_URL = 'http://localhost:5000/api';
<<<<<<< HEAD
const REQUEST_TIMEOUT_MS = 20000;

async function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timeoutId);
    }
}
=======
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35

// --- Global Variables ---
let currentImageData = null;

// --- Download Helper ---
function downloadImage(imageUrl, filename) {
    // Handle both base64 data URLs and remote URLs
    if (imageUrl.startsWith('data:')) {
        const a = document.createElement('a');
        a.href = imageUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    } else {
        fetch(imageUrl)
            .then(res => res.blob())
            .then(blob => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            })
            .catch(err => console.error('Download failed:', err));
    }
}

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
<<<<<<< HEAD
        const response = await fetchWithTimeout(`${API_URL}/generate`, {
=======
        const response = await fetch(`${API_URL}/generate`, {
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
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
<<<<<<< HEAD
        errorMessage.textContent = error.name === 'AbortError'
            ? "Request timed out. Please try again."
            : (error.message || "Failed to generate image. Please try again.");
=======
        errorMessage.textContent = "Failed to generate image. Please try again.";
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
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
let deleteTargetId = null;
let deleteTargetCard = null;
const deleteModal = document.getElementById('delete-modal');
const modalCancelBtn = document.getElementById('modal-cancel-btn');
const modalConfirmBtn = document.getElementById('modal-confirm-btn');

function showDeleteModal(imageId, cardElement) {
    deleteTargetId = imageId;
    deleteTargetCard = cardElement;
    deleteModal.classList.remove('hidden');
    // Trigger reflow for animation
    deleteModal.offsetHeight;
    deleteModal.classList.add('visible');
}

function hideDeleteModal() {
    deleteModal.classList.remove('visible');
    setTimeout(() => {
        deleteModal.classList.add('hidden');
        deleteTargetId = null;
        deleteTargetCard = null;
    }, 250);
}

modalCancelBtn.addEventListener('click', hideDeleteModal);
deleteModal.addEventListener('click', (e) => {
    if (e.target === deleteModal) hideDeleteModal();
});

modalConfirmBtn.addEventListener('click', async () => {
    if (!deleteTargetId) return;

    modalConfirmBtn.disabled = true;
    modalConfirmBtn.querySelector('span').textContent = 'Deleting...';

    try {
<<<<<<< HEAD
        const response = await fetchWithTimeout(`${API_URL}/images/${deleteTargetId}`, {
=======
        const response = await fetch(`${API_URL}/images/${deleteTargetId}`, {
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
            method: 'DELETE'
        });
        const data = await response.json();

        if (data.success) {
            // Animate card removal
            deleteTargetCard.classList.add('card-removing');
            setTimeout(() => {
                deleteTargetCard.remove();
                // Check if gallery is now empty
                const galleryGrid = document.getElementById('gallery-grid');
                if (galleryGrid.children.length === 0) {
                    galleryGrid.innerHTML = '<p style="color:#666">No images generated yet.</p>';
                }
            }, 400);
            hideDeleteModal();
        } else {
            alert('Failed to delete image.');
        }
    } catch (error) {
        console.error('Delete error:', error);
        alert('Failed to delete image. Please try again.');
    } finally {
        modalConfirmBtn.disabled = false;
        modalConfirmBtn.querySelector('span').textContent = 'Delete';
    }
});

async function fetchGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    const galleryLoader = document.getElementById('gallery-loader');

    // Reset Gallery
    galleryGrid.innerHTML = '';
    galleryLoader.classList.remove('hidden');

    try {
<<<<<<< HEAD
        const response = await fetchWithTimeout(`${API_URL}/images`);
=======
        const response = await fetch(`${API_URL}/images`);
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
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
                    <div class="card-img-wrapper">
                        <img src="${image.imageUrl}" alt="AI Art">
                        <div class="card-overlay-actions">
                            <button class="card-download-btn" title="Download">↓</button>
                            <button class="card-delete-btn" title="Delete">✕</button>
                        </div>
                    </div>
                    <div class="card-body">
                        <p class="card-title">"${image.prompt}"</p>
                        <div class="card-meta">
                            <span class="style-badge">${image.style}</span>
                            <span>${date}</span>
                        </div>
                    </div>
                `;

                // Attach download handler
                card.querySelector('.card-download-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    downloadImage(image.imageUrl, `noir-ai-${Date.now()}.jpg`);
                });

                // Attach delete handler
                card.querySelector('.card-delete-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    showDeleteModal(image._id, card);
                });

                galleryGrid.appendChild(card);
            });
<<<<<<< HEAD
        } else {
            galleryLoader.classList.add('hidden');
            galleryGrid.innerHTML = `<p style="color:#f5365c">${data.error || 'Failed to load gallery.'}</p>`;
=======
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
        }
    } catch (error) {
        console.error("Error fetching gallery:", error);
        galleryLoader.classList.add('hidden');
<<<<<<< HEAD
        galleryGrid.innerHTML = error.name === 'AbortError'
            ? '<p style="color:#f5365c">Gallery request timed out. Please try again.</p>'
            : '<p style="color:#f5365c">Failed to load gallery.</p>';
=======
        galleryGrid.innerHTML = '<p style="color:#f5365c">Failed to load gallery.</p>';
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
    }
}
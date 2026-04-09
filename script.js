/* script.js */

let audioStarted = false;
let historyStack = [];
let currentView = 'view-home';

function toggleMute() {
    const audio = document.getElementById('kohaAudio');
    const muteIcon = document.getElementById('muteIcon');
    
    if (audio.muted) {
        audio.muted = false;
        muteIcon.className = 'fas fa-volume-up text-white text-xl';
    } else {
        audio.muted = true;
        muteIcon.className = 'fas fa-volume-mute text-white text-xl';
    }
}

document.getElementById('muteBtn').addEventListener('click', toggleMute);

function updateNav(viewId) {
    const navBar = document.getElementById('navBar');
    if (viewId === 'view-home') {
        navBar.classList.add('hidden');
    } else {
        navBar.classList.remove('hidden');
    }
}

function goToView(viewId, isBack = false) {
    if (!isBack && currentView !== viewId) {
        historyStack.push(currentView);
    }
    
    // Hide all views
    const views = document.querySelectorAll('.view');
    views.forEach(v => {
        v.classList.remove('active');
        // We use a timeout to let the CSS opacity transition run before setting display:none
        setTimeout(() => {
            if (!v.classList.contains('active')) {
                 v.classList.add('hidden');
            }
        }, 500); 
    });
    
    // Show target view
    const targetView = document.getElementById(viewId);
    targetView.classList.remove('hidden');
    // small timeout to allow layout to compute before applying opacity transition
    setTimeout(() => {
        targetView.classList.add('active');
    }, 50);

    currentView = viewId;
    updateNav(viewId);

    // Start audio on first interaction if not started 
    if (!audioStarted) {
        const audio = document.getElementById('kohaAudio');
        audio.volume = 0.5;
        audio.play().catch(e => console.log('Audio autoplay prevented by browser policy:', e));
        audioStarted = true;
        // Show the mute toggle button once audio starts
        document.getElementById('muteBtn').classList.remove('hidden');
    }
    
    // Scroll to top when changing views
    targetView.scrollTo(0, 0);
}

function goBack() {
    if (historyStack.length > 0) {
        const prevView = historyStack.pop();
        goToView(prevView, true);
    } else {
        goToView('view-home', true);
    }
}

// Review functionality
function addReview() {
    const nameInput = document.getElementById('reviewerName');
    const textInput = document.getElementById('reviewText');
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    
    if (name === '' || text === '') {
        alert('කරුණාකර නම සහ අදහස ඇතුලත් කරන්න. (Please enter your name and review.)');
        return;
    }
    
    const reviewsList = document.getElementById('reviewsList');
    
    // Create new review element
    const reviewEl = document.createElement('div');
    reviewEl.className = 'bg-black/60 border border-yellow-500/30 rounded-xl p-5 shadow-md animate-fade-in mt-4';
    
    reviewEl.innerHTML = `
        <h4 class="font-bold text-yellow-300 mb-2 text-xl flex items-center"><i class="fas fa-user-circle mr-3 text-2xl text-blue-400"></i>${escapeHtml(name)}</h4>
        <p class="text-gray-100 text-lg">${escapeHtml(text)}</p>
    `;
    
    // Add to top of list
    reviewsList.prepend(reviewEl);
    
    // Clear inputs
    nameInput.value = '';
    textInput.value = '';
}

// Basic HTML sanitizer for review text
function escapeHtml(unsafe) {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

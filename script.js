// DOM Elements
const initialOverlay = document.getElementById('initial-overlay');
const jumpscareOverlay = document.getElementById('jumpscare-overlay');
const jumpscareImage = document.querySelector('.jumpscare-image');
const mainContent = document.getElementById('main-content');
const eerieAudio = document.getElementById('eerie-audio');

// State management
let hasTriggered = false;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Preload audio
    eerieAudio.load();
    
    // Add click event to initial overlay
    initialOverlay.addEventListener('click', handleInitialClick);
    
    // Add touch event for mobile devices
    initialOverlay.addEventListener('touchend', handleInitialClick);
    
    // Prevent context menu on long press
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });
});

// Handle initial click/tap
function handleInitialClick(e) {
    e.preventDefault();
    
    if (hasTriggered) return;
    hasTriggered = true;
    
    // Start the jumpscare sequence
    triggerJumpscareSequence();
}

// Main jumpscare sequence with enhanced timing
function triggerJumpscareSequence() {
    // 1. Show jumpscare image instantly (no transition)
    showJumpscare();
    
    // 2. Start eerie audio simultaneously
    playEerieAudio();
    
    // 3. Add extra visual effects with blur
    setTimeout(() => {
        if (jumpscareImage) {
            jumpscareImage.style.filter = 'brightness(1.3) contrast(1.1) saturate(1.2) blur(0.5px)';
        }
    }, 500);
    
    // 4. Hide jumpscare and show greeting after 3 seconds for longer scare
    setTimeout(() => {
        hideJumpscareAndShowGreeting();
    }, 3000);
}

// Show jumpscare image with enhanced effects
function showJumpscare() {
    // Hide initial overlay
    initialOverlay.classList.add('hidden');
    
    // Show jumpscare overlay instantly
    jumpscareOverlay.classList.remove('hidden');
    
    // Force a reflow to ensure instant display
    jumpscareOverlay.offsetHeight;
    
    // Add intense visual effects
    if (jumpscareImage) {
        // Start with a flash effect and blur
        jumpscareImage.style.filter = 'brightness(1.5) contrast(1.2) blur(2px)';
        
        // Add screen shake effect
        document.body.style.animation = 'jumpscareShake 0.05s ease-in-out infinite';
        
        // Gradually reduce blur and effects
        setTimeout(() => {
            jumpscareImage.style.filter = 'brightness(1.2) contrast(1.1) blur(1px)';
        }, 200);
        
        // Remove effects after a short time
        setTimeout(() => {
            jumpscareImage.style.filter = 'none';
            document.body.style.animation = 'none';
        }, 500);
    }
}

// Play eerie audio with enhanced effects
function playEerieAudio() {
    // Set volume to maximum for maximum scare effect
    eerieAudio.volume = 1.0;
    
    // Play the audio
    eerieAudio.play().catch(error => {
        console.log('Audio autoplay blocked:', error);
        // Fallback: try to play on next user interaction
        document.addEventListener('click', function playAudio() {
            eerieAudio.volume = 1.0;
            eerieAudio.play().catch(() => {});
            document.removeEventListener('click', playAudio);
        }, { once: true });
    });
    
    // Add audio effects for extra creepiness
    setTimeout(() => {
        // Sudden volume spike for extra scare
        eerieAudio.volume = 0.8;
    }, 1000);
    
    setTimeout(() => {
        eerieAudio.volume = 1.0;
    }, 1500);
}



// Hide jumpscare and show greeting
function hideJumpscareAndShowGreeting() {
    // Stop any ongoing effects
    if (jumpscareImage) {
        jumpscareImage.style.filter = 'none';
    }
    document.body.style.animation = 'none';
    
    // Get the jumpscare image source to use as background
    const jumpscareSrc = jumpscareImage ? jumpscareImage.src : '';
    
    // Hide jumpscare overlay instantly
    jumpscareOverlay.classList.add('hidden');
    
    // Set the jumpscare image as background of main content
    if (jumpscareSrc) {
        mainContent.style.backgroundImage = `url(${jumpscareSrc})`;
    }
    
    // Show main content
    mainContent.classList.remove('hidden');
    
    // Trigger decorative elements animation
    animateDecorativeElements();
}

// Animate decorative elements
function animateDecorativeElements() {
    // Decorative elements are now always visible
    const hearts = document.querySelectorAll('.heart, .sparkle');
    hearts.forEach((element) => {
        element.style.opacity = '1';
    });
}

// Handle audio errors gracefully
eerieAudio.addEventListener('error', function() {
    console.log('Audio file not found or cannot be loaded');
});

// Handle audio ended
eerieAudio.addEventListener('ended', function() {
    // Loop the audio for continuous eerie effect
    eerieAudio.currentTime = 0;
    eerieAudio.play().catch(() => {});
});

// Prevent accidental audio stops
document.addEventListener('visibilitychange', function() {
    if (document.hidden && !eerieAudio.paused) {
        // Keep audio playing even when tab is not active
        eerieAudio.play().catch(() => {});
    }
});

// Mobile-specific optimizations
if ('ontouchstart' in window) {
    // Disable double-tap zoom on mobile
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Prevent pull-to-refresh on mobile
    document.body.style.overscrollBehavior = 'none';
}

 
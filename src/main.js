// main.js

document.addEventListener('DOMContentLoaded', () => {
    initAntigravity();
    initIntersectionObserver();
    initFullPageScroll();
    setupAudio();
    setupStartOverlay();
});

// ==========================================
// 1. Antigravity Skill Implementation
// ==========================================
function initAntigravity() {
    const container = document.getElementById('antigravityContainer');
    const emojis = ['☕', '💻', '🤡', '🍕', '🎉', '✨', '🔥', '🚀', '🧠', '🎈'];
    const numItems = 12; // 8-12 elements as requested
    
    for (let i = 0; i < numItems; i++) {
        const span = document.createElement('span');
        span.classList.add('antigravity-item');
        
        // Randomly pick an emoji
        span.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Random horizontal and vertical starting positions
        const leftPos = Math.random() * 90; // 0 to 90vw
        const topPos = Math.random() * 90; // 0 to 90vh
        span.style.left = `${leftPos}vw`;
        span.style.top = `${topPos}vh`;
        
        // Random animation durations between 8s and 15s for ambient drift
        const duration = 8 + Math.random() * 7; 
        span.style.animationDuration = `${duration}s`;
        
        // Random animation delays
        const delay = Math.random() * 10;
        span.style.animationDelay = `-${delay}s`; // Start mid-animation
        
        // Random sizing for depth effect
        const baseSize = 2 + Math.random() * 3; // 2rem to 5rem
        span.style.fontSize = `${baseSize}rem`;

        container.appendChild(span);
    }
}

// ==========================================
// 2. Intersection Observer & Typewriter
// ==========================================
function initIntersectionObserver() {
    const slides = document.querySelectorAll('.slide');
    
    const observerOptions = {
        root: null, // Use the browser viewport as root
        threshold: 0.3 // Trigger when 30% of the slide is visible for smoother fade-ins
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Determine which slide it is and play animations
                handleSlideEnter(entry.target);
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    slides.forEach(slide => observer.observe(slide));
}

function handleSlideEnter(slideNode) {
    // 1. Find Typewriter targets in this slide
    const titleObj = slideNode.querySelector('.stat-title');
    const valueObj = slideNode.querySelector('.stat-value');

    // Only run if it hasn't run yet
    if (titleObj && !titleObj.classList.contains('typed')) {
        titleObj.classList.add('typed'); // mark as done
        const textToType = titleObj.getAttribute('data-text');
        
        // Reset text
        titleObj.innerHTML = '';
        titleObj.classList.add('typewriter-cursor');
        
        typeText(titleObj, textToType, 0, () => {
            // Callback when typing completes
            titleObj.classList.remove('typewriter-cursor');
            if (valueObj) {
                valueObj.classList.add('show-stat');
            }
        });
    }

    // 2. Final Slide Logic
    if (slideNode.id === 'slide-final') {
        const messages = slideNode.querySelectorAll('.message');
        const btn = slideNode.querySelector('#giftBtn');
        
        // Check if the first message is hidden
        if (messages.length > 0 && messages[0].style.opacity == 0) {
            setTimeout(() => {
                triggerConfetti();
                
                // Stagger the reveal of each message!
                messages.forEach((msg, index) => {
                    setTimeout(() => {
                        msg.style.opacity = 1;
                    }, index * 1000); // Wait 1 second between each message
                });

                // Show audio trigger button after the last message drops
                setTimeout(() => {
                    btn.classList.remove('hidden');
                    requestAnimationFrame(() => btn.classList.add('show'));
                }, messages.length * 1000); 
            }, 500);
        }
    }
}

// Recursive function for typewriter effect
function typeText(element, text, index, callback) {
    if (index < text.length) {
        element.innerHTML += text.charAt(index);
        setTimeout(() => {
            typeText(element, text, index + 1, callback);
        }, 50 + Math.random() * 50); // randomized typing speed
    } else {
        if (callback) callback();
    }
}

// ==========================================
// 3. Canvas Confetti
// ==========================================
function triggerConfetti() {
    // Requires canvas-confetti library mapped globally via CDN
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// ==========================================
// 4. Audio Setup
// ==========================================
function setupAudio() {
    const btn = document.getElementById('giftBtn');
    const giftContainer = document.getElementById('giftContainer');
    
    // Create an audio context (Since we don't have an asset, we'll synthesize a tiny celebration chord)
    // In a real scenario, this would be: const audio = new Audio('./assets/party.mp3'); audio.play();
    
    if (btn) {
        btn.addEventListener('click', () => {
            btn.innerText = "Enjoy! 🎉";
            btn.style.background = "#D7FF00"; // Theme lime green
            btn.style.color = "#000";
            
            playPartyChime();
            
            // Blast extreme confetti (fire works effect)
            triggerConfetti(); 
            setTimeout(triggerConfetti, 500); 

            // Reveal the photo polaroid
            if (giftContainer) {
                giftContainer.classList.remove('hidden');
                // Allow display: block to apply before animating
                setTimeout(() => {
                    // We apply 'show' which triggers opacity=1 and transform bounce!
                    giftContainer.classList.add('show');
                }, 50);
            }
            
            // Hide the button after opening
            setTimeout(() => {
                btn.style.display = 'none';
            }, 2000);
        });
    }
}

function playPartyChime() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        
        const playTone = (freq, type, time, duration) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.frequency.setValueAtTime(freq, ctx.currentTime + time);
            osc.type = type;
            
            gain.gain.setValueAtTime(0, ctx.currentTime + time);
            gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + time + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + time + duration);
            
            osc.start(ctx.currentTime + time);
            osc.stop(ctx.currentTime + time + duration);
        };

        // F major 7
        playTone(349.23, 'sine', 0, 1.5); // F
        playTone(440.00, 'sine', 0.1, 1.5); // A
        playTone(523.25, 'sine', 0.2, 1.5); // C
        playTone(659.25, 'sine', 0.3, 1.5); // E
    } catch(e) {
        console.warn('Audio Context not supported', e);
    }
}

// ==========================================
// 5. Full Page Smooth Scrolling
// ==========================================
function initFullPageScroll() {
    const container = document.querySelector('.scroll-container');
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentSlideIndex = 0;
    let isScrolling = false;
    let touchStartY = 0;

    function goToSlide(index) {
        if (index < 0 || index >= totalSlides) return;
        currentSlideIndex = index;
        container.style.transform = `translateY(-${currentSlideIndex * 100}vh)`;
        
        isScrolling = true;
        setTimeout(() => {
            isScrolling = false;
        }, 1000); // Prevents rapid scrolling during animation
    }

    // Mouse wheel scrolling
    window.addEventListener('wheel', (e) => {
        if (isScrolling) return;
        if (e.deltaY > 0) goToSlide(currentSlideIndex + 1);
        else goToSlide(currentSlideIndex - 1);
    }, { passive: false });

    // Touch screen scrolling
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
        e.preventDefault(); // Prevent native scroll
    }, { passive: false });

    window.addEventListener('touchend', (e) => {
        if (isScrolling) return;
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchStartY - touchEndY;
        
        if (deltaY > 40) goToSlide(currentSlideIndex + 1);
        else if (deltaY < -40) goToSlide(currentSlideIndex - 1);
    });
}

// ==========================================
// 6. Start Overlay & Background Music
// ==========================================
function setupStartOverlay() {
    const startBtn = document.getElementById('startBtn');
    const overlay = document.getElementById('start-overlay');
    const bgMusic = document.getElementById('bgMusic');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            // Start the music
            bgMusic.volume = 0.5; // Start at 50% volume
            bgMusic.play().catch(e => console.log('Audio playback failed', e));

            // Hide the overlay
            overlay.classList.add('hidden-overlay');
        });
    }
}

// Enhanced cursor system
let cursor = document.getElementById('customCursor');
let isMoving = false;
const kawaiiEmojis = ['🎂', '🎈', '🎁', '✨', '🌟', '💖', '🌸', '💕', '🍰', '🎊', '🍫'];
let emojiIndex = 0;

document.addEventListener('mousemove', (e) => {
    if (!isMoving) {
        requestAnimationFrame(() => {
            cursor.style.left = (e.clientX - 14) + 'px';
            cursor.style.top = (e.clientY - 14) + 'px';
            isMoving = false;
        });
        isMoving = true;
    }
});

// Change cursor emoji
setInterval(() => {
    const cursorMain = document.querySelector('.cursor-main');
    if (cursorMain) {
        cursorMain.textContent = kawaiiEmojis[emojiIndex];
        emojiIndex = (emojiIndex + 1) % kawaiiEmojis.length;
    }
}, 1800);

// Enhanced confetti system
function createSuperKawaiiConfetti() {
    const confettiCount = 25;
    const colors = ['#ff9a9e', '#fecfef', '#a8edea', '#fed6e3', '#ffd3e4', '#ffb3ff'];
    const emojis = ['💖', '💕', '✨', '🌟', '🎂', '🎈', '🌸', '🍫'];

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            if (currentSection !== 0) return;

            const confetti = document.createElement('div');

            if (Math.random() < 0.6) {
                // Emoji confetti
                confetti.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
                confetti.style.fontSize = (Math.random() * 8 + 14) + 'px';
            } else {
                // Shape confetti
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.width = confetti.style.height = (Math.random() * 6 + 8) + 'px';
                confetti.style.borderRadius = '50%';
            }

            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDelay = Math.random() * 1 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';

            const welcomeScreen = document.querySelector('.welcome-screen');
            if (welcomeScreen) {
                welcomeScreen.appendChild(confetti);
            }

            setTimeout(() => {
                if (confetti.parentNode) confetti.remove();
            }, 5000);
        }, i * 50);
    }
}

// Enhanced Section Management with Perfect Transitions
let currentSection = 0;
const sections = document.querySelectorAll('.section');
const navDots = document.querySelectorAll('.nav-dot');
let isTransitioning = false;

function goToSection(targetSection) {
    if (isTransitioning || targetSection === currentSection || targetSection < 0 || targetSection >= sections.length) {
        return;
    }

    isTransitioning = true;
    const direction = targetSection > currentSection ? 'next' : 'prev';

    // Add transition classes
    sections[currentSection].classList.add('section-exit', `section-exit-${direction}`);
    sections[targetSection].classList.add('section-enter', `section-enter-${direction}`);

    // Update navigation dots immediately for visual feedback
    navDots[currentSection].classList.remove('active');
    navDots[targetSection].classList.add('active');

    // Start the transition
    requestAnimationFrame(() => {
        sections[currentSection].classList.remove('active');
        sections[targetSection].classList.add('active');

        // Trigger enter animation
        requestAnimationFrame(() => {
            sections[currentSection].classList.add(`section-exit-${direction}-active`);
            sections[targetSection].classList.add(`section-enter-${direction}-active`);
        });
    });

    // Clean up after transition completes
    setTimeout(() => {
        // Clean up previous section
        sections[currentSection].classList.remove(
            'section-exit',
            `section-exit-${direction}`,
            `section-exit-${direction}-active`
        );

        // Clean up current section
        sections[targetSection].classList.remove(
            'section-enter',
            `section-enter-${direction}`,
            `section-enter-${direction}-active`
        );

        // Update current section
        currentSection = targetSection;

        // Section-specific initialization
        initializeSection(currentSection);

        isTransitioning = false;
    }, 800); // Match the CSS transition duration
}

function initializeSection(sectionIndex) {
    switch (sectionIndex) {
        case 0:
            setTimeout(createSuperKawaiiConfetti, 300);
            break;
        case 1:
            // Reset unlock game if needed
            resetUnlockGame();
            break;
        case 2:
            // Reset cake section if needed
            resetCakeSection();
            break;
        case 3:
            // Poetry section initialization
            initPoetrySection();
            break;
        case 4:
            setTimeout(startFloatingHearts, 800);
            break;
    }
}

function resetUnlockGame() {
    // Reset unlock game state when returning to section
    if (currentSection === 1) {
        unlockProgress = 0;
        lockClicks = 0;
        const lockEmoji = document.getElementById('lockEmoji');
        const progressFill = document.getElementById('progressFill');

        if (lockEmoji) {
            lockEmoji.textContent = '🔒';
            lockEmoji.className = 'lock';
        }
        if (progressFill) {
            progressFill.style.width = '0%';
        }
    }
}

function resetCakeSection() {
    // Reset cake section if needed
    candlesBlown = false;
    const blowBtn = document.getElementById('blowButton');
    const cakeContainer = document.getElementById('cakeContainer');
    const giftContainer = document.getElementById('giftBox');
    const cakeTitle = document.getElementById('cakeTitle');
    const cakeDescription = document.getElementById('cakeDescription');

    if (blowBtn) {
        blowBtn.innerHTML = '💨✨Blow the Candles & Make Magic!💨✨';
        blowBtn.style.background = '';
        blowBtn.style.transform = '';
        blowBtn.style.pointerEvents = '';
        blowBtn.style.display = '';
    }

    if (cakeContainer) {
        cakeContainer.style.display = '';
        cakeContainer.style.opacity = '';
        cakeContainer.style.transform = '';
        cakeContainer.classList.remove('cake-disappearing');
    }

    if (giftContainer) {
        giftContainer.classList.remove('appear');
        giftContainer.style.display = 'none';
        giftContainer.style.transform = '';
        giftContainer.style.opacity = '';
    }

    if (cakeTitle) {
        cakeTitle.innerHTML = 'Yeeeee! HAPPPPPYYYYY BIRTHDAYYYY!';
    }

    if (cakeDescription) {
        cakeDescription.innerHTML = 'Close your eyes, think of something wonderful, and let the birthday magic begin! 💫✨';
    }
}

function initPoetrySection() {
    // Add any poetry section specific animations
    const poetryContainer = document.getElementById('poetryContainer');
    if (poetryContainer) {
        poetryContainer.classList.add('poetry-fade-in');
    }
}

function nextSection() {
    goToSection(currentSection + 1);
}

function prevSection() {
    goToSection(currentSection - 1);
}

// Navigation dots functionality with improved feedback
navDots.forEach((dot, index) => {
    dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Add click feedback
        dot.style.transform = 'scale(0.9)';
        setTimeout(() => {
            dot.style.transform = '';
        }, 150);

        goToSection(index);
    });
});

// Unlock to Reveal Game
let unlockProgress = 0;
let lockClicks = 0;
const totalClicksNeeded = 15;

function initUnlockGame() {
    const lockEmoji = document.getElementById('lockEmoji');
    const progressFill = document.getElementById('progressFill');

    if (!lockEmoji || !progressFill) return;

    lockEmoji.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        lockClicks++;
        unlockProgress = (lockClicks / totalClicksNeeded) * 100;

        // Update progress bar with smooth transition
        progressFill.style.width = unlockProgress + '%';

        // Add shake animation
        lockEmoji.classList.add('shaking');
        setTimeout(() => {
            lockEmoji.classList.remove('shaking');
        }, 500);

        // Create sparkles on click
        createMagicalSparkles();

        if (unlockProgress >= 100) {
            // Unlock complete
            lockEmoji.classList.add('unlocking');
            lockEmoji.textContent = '🔓';

            setTimeout(() => {
                lockEmoji.textContent = '✨🎉✨';
                setTimeout(() => {
                    nextSection();
                }, 1500);
            }, 500);
        }
    });
}

// Function to play Lottie confetti animation
function playConfettiAnimation() {
    // Create a container for the confetti animation
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100vw';
    confettiContainer.style.height = '100vh';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '9999';
    confettiContainer.style.opacity = '0';
    confettiContainer.style.transition = 'opacity 0.3s ease-in';

    // Create Lottie player element
    const lottiePlayer = document.createElement('lottie-player');
    lottiePlayer.setAttribute('src', 'assets/animations/confetti.json');
    lottiePlayer.setAttribute('background', 'transparent');
    lottiePlayer.setAttribute('speed', '1');
    lottiePlayer.style.width = '100%';
    lottiePlayer.style.height = '100%';
    lottiePlayer.setAttribute('autoplay', '');

    confettiContainer.appendChild(lottiePlayer);
    document.body.appendChild(confettiContainer);

    // Fade in the confetti
    requestAnimationFrame(() => {
        confettiContainer.style.opacity = '1';
    });

    // Listen for animation complete event
    lottiePlayer.addEventListener('complete', () => {
        // Fade out and remove confetti animation
        confettiContainer.style.opacity = '0';
        setTimeout(() => {
            if (confettiContainer.parentNode) {
                confettiContainer.remove();
            }
            // After confetti ends, make cake disappear and show gift
            makeCakeDisappearAndShowGift();
        }, 300);
    });

    // Fallback: Remove after 5 seconds in case complete event doesn't fire
    setTimeout(() => {
        if (confettiContainer.parentNode) {
            confettiContainer.style.opacity = '0';
            setTimeout(() => {
                if (confettiContainer.parentNode) {
                    confettiContainer.remove();
                }
                // After confetti ends, make cake disappear and show gift
                makeCakeDisappearAndShowGift();
            }, 300);
        }
    }, 5000);
}

// NEW FUNCTION: Make cake disappear and show gift
function makeCakeDisappearAndShowGift() {
    const cakeContainer = document.getElementById('cakeContainer');
    const blowBtn = document.getElementById('blowButton');

    // Hide cake with animation
    if (cakeContainer) {
        cakeContainer.style.transition = 'all 1s ease-out';
        cakeContainer.style.opacity = '0';
        cakeContainer.style.transform = 'scale(0) rotateY(360deg)';

        setTimeout(() => {
            cakeContainer.style.display = 'none';
            // Now show the gift
            showGiftBox();
        }, 1000);
    }

    // Hide blow button
    if (blowBtn) {
        blowBtn.style.transition = 'all 0.8s ease-out';
        blowBtn.style.opacity = '0';
        blowBtn.style.transform = 'scale(0)';

        setTimeout(() => {
            blowBtn.style.display = 'none';
        }, 800);
    }
}

// Function to show gift box and prepare for next section
function showGiftBox() {
    const giftContainer = document.getElementById('giftBox');

    if (giftContainer) {
        giftContainer.style.display = 'block';
        giftContainer.classList.add('appear');
    }

    // Update section title and description
    const sectionTitle = document.querySelector('#section-2 .section-title');
    if (sectionTitle) {
        sectionTitle.innerHTML = 'A Special Surprise Awaits!';
    }

    const description = document.querySelector('#section-2 .cake-description');
    if (description) {
        description.innerHTML = 'Woooohoooo! Now click the gift box! ';
    }
}

// Enhanced cake blowing
let candlesBlown = false;

function blowCandles() {
    if (candlesBlown) return;
    candlesBlown = true;

    const candles = document.querySelectorAll('.candle');
    const blowBtn = document.getElementById('blowButton');
    const cake = document.getElementById('birthdayCake');

    // Create wind and smoke effects for visual candles
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            // Create smoke effect
            const smoke = document.createElement('div');
            smoke.innerHTML = '💨✨';
            smoke.style.position = 'absolute';
            smoke.style.top = '20%';
            smoke.style.left = (20 + i * 15) + '%';
            smoke.style.fontSize = '18px';
            smoke.style.opacity = '0.8';
            smoke.style.animation = 'floatUp 2s ease-out forwards';
            smoke.style.pointerEvents = 'none';

            const cakeContainer = document.querySelector('.cake-container');
            if (cakeContainer) {
                cakeContainer.appendChild(smoke);
            }

            setTimeout(() => {
                if (smoke.parentNode) smoke.remove();
            }, 2000);
        }, i * 200);
    }

    setTimeout(() => {
        if (blowBtn) {
            blowBtn.innerHTML = '🎉✨ Yeeeeee! Your Gift is one the way! ✨🎉';
            blowBtn.style.background = 'linear-gradient(135deg, #ff9a9e, #fecfef, #a8edea)';
            blowBtn.style.transform = 'scale(1.1)';
            blowBtn.style.pointerEvents = 'none';
        }

        // Play the Lottie confetti animation
        playConfettiAnimation();

    }, 1200);
}

function openGift() {
    const giftContainer = document.getElementById('giftBox');
    const giftsLottie = document.getElementById('birthdayGiftsLottie');

    if (!giftContainer) return;

    // Gift opening animation with scale and rotation
    giftContainer.style.transform = 'scale(1.2) rotateY(360deg)';
    giftContainer.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';

    // Create sparkles around the gift
    createMagicalSparkles();

    // Pause the Lottie animation briefly for effect
    if (giftsLottie) {
        giftsLottie.pause();
        setTimeout(() => {
            if (giftsLottie) {
                giftsLottie.play();
            }
        }, 400);
    }

    setTimeout(() => {
        // Add scaling effect before transition
        giftContainer.style.transform = 'scale(0) rotateY(720deg)';
        giftContainer.style.opacity = '0';

        setTimeout(() => {
            nextSection(); // Go to poetry section
        }, 400);
    }, 800);
}

function createMagicalSparkles() {
    const sparkleEmojis = ['✨', '⭐', '💫', '🌟', '💖'];
    const sparkleCount = 15;

    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
            sparkle.className = 'magic-sparkle';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * window.innerWidth + 'px';
            sparkle.style.top = Math.random() * window.innerHeight + 'px';
            sparkle.style.fontSize = (Math.random() * 12 + 18) + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '9998';
            sparkle.style.animation = 'sparkleLife 2s ease-out forwards';
            document.body.appendChild(sparkle);

            setTimeout(() => {
                if (sparkle.parentNode) sparkle.remove();
            }, 2000);
        }, i * 80);
    }
}

// Voice wish functionality
function playVoiceWish() {
    const voiceWish = document.getElementById('voiceWish');
    const voiceButton = document.getElementById('voiceButton');

    if (voiceButton) {
        voiceButton.innerHTML = '🎤 Playing Voice Message...';
        voiceButton.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        voiceButton.style.pointerEvents = 'none';
    }

    if (voiceWish) {
        voiceWish.volume = 0.8;
        voiceWish.play().catch(() => {
            // If audio fails to play, show a message
            if (voiceButton) {
                voiceButton.innerHTML = '🎤 Audio not available - but my wishes are with you!';
            }
        });

        voiceWish.addEventListener('ended', () => {
            if (voiceButton) {
                voiceButton.innerHTML = '💖 Thank you for listening!';
                voiceButton.style.background = 'linear-gradient(135deg, #8e44ad, #9b59b6)';
            }
        });
    }
}

// Enhanced floating hearts for final section
function createFloatingHearts() {
    if (currentSection !== 4) return;

    const heartEmojis = ['💖', '💝', '💕', '💗', '🩷', '🌸', '🌺', '✨', '💫'];
    const heartCount = 8;

    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.className = 'floating-heart';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.bottom = '-50px';
            heart.style.fontSize = (Math.random() * 12 + 18) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9997';
            heart.style.animation = `floatUp ${(Math.random() * 1.5 + 4)}s ease-out forwards`;
            document.body.appendChild(heart);

            setTimeout(() => {
                if (heart.parentNode) heart.remove();
            }, 6000);
        }, i * 300);
    }
}

function startFloatingHearts() {
    if (currentSection === 4) {
        createFloatingHearts();
        setTimeout(startFloatingHearts, 8000);
    }
}

// Audio management
function initAudio() {
    const bgMusic = document.getElementById('bgMusic');
    if (!bgMusic) return;

    // Try to play background music
    const playMusic = () => {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(() => {
            // Audio autoplay blocked - show a note or handle gracefully
            console.log('Background music blocked by browser policy');
        });
    };

    // Start music on first user interaction
    document.addEventListener('click', playMusic, { once: true });
    document.addEventListener('touchstart', playMusic, { once: true });
}

// Improved Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (isTransitioning) return;

    switch (e.key) {
        case 'ArrowDown':
        case ' ':
        case 'Enter':
            e.preventDefault();
            nextSection();
            break;
        case 'ArrowUp':
            e.preventDefault();
            prevSection();
            break;
        case 'Escape':
            e.preventDefault();
            goToSection(0);
            break;
        case 'Home':
            e.preventDefault();
            goToSection(0);
            break;
        case 'End':
            e.preventDefault();
            goToSection(sections.length - 1);
            break;
    }
});

// Enhanced Touch navigation for mobile
let startY = 0;
let startTime = 0;
let touchStarted = false;

document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) return; // Ignore multi-touch

    startY = e.touches[0].clientY;
    startTime = Date.now();
    touchStarted = true;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    if (!touchStarted || e.changedTouches.length === 0) return;

    const endY = e.changedTouches[0].clientY;
    const endTime = Date.now();
    const diff = startY - endY;
    const timeDiff = endTime - startTime;

    touchStarted = false;

    // Only trigger if it's a quick swipe and significant distance
    if (Math.abs(diff) > 50 && timeDiff < 300 && !isTransitioning) {
        if (diff > 0) {
            nextSection();
        } else {
            prevSection();
        }
    }
}, { passive: true });

// Improved scroll navigation with better throttling
let scrollTimeout;
let lastScrollTime = 0;
let scrollDelta = 0;

window.addEventListener('wheel', (e) => {
    if (isTransitioning) return;

    const now = Date.now();
    scrollDelta += e.deltaY;

    clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {
        if (now - lastScrollTime < 800) {
            scrollDelta = 0;
            return;
        }

        if (Math.abs(scrollDelta) > 100) {
            if (scrollDelta > 0) {
                nextSection();
            } else {
                prevSection();
            }
            lastScrollTime = Date.now();
        }
        scrollDelta = 0;
    }, 150);
}, { passive: true });

// Enhanced click effects
document.addEventListener('click', (e) => {
    // Skip if clicking on interactive elements
    if (e.target.matches('button, .nav-dot, #lockEmoji, #giftBox, lottie-player')) {
        return;
    }

    // Create sparkle effect on click
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨💖✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.fontSize = '16px';
    sparkle.style.animation = 'sparkleLife 1s ease-out forwards';
    sparkle.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(sparkle);

    setTimeout(() => {
        if (sparkle.parentNode) sparkle.remove();
    }, 1000);
});

// Initialize everything when page loads
window.addEventListener('load', () => {
    // Initialize audio
    initAudio();

    // Initialize unlock game
    initUnlockGame();

    // Initialize first section
    initializeSection(0);

    // Add transition event listeners to all sections
    sections.forEach((section, index) => {
        section.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
});

// Prevent right-click context menu for smoother experience
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Enhanced easter egg
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > 10) {
        konamiCode.shift();
    }

    if (konamiCode.join('') === konamiSequence.join('')) {
        // Easter egg: Super confetti explosion!
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createSuperKawaiiConfetti();
            }, i * 200);
        }
        konamiCode = [];
    }
});

// Add resize handler for responsive behavior
window.addEventListener('resize', () => {
    // Recalculate any position-dependent elements
    if (currentSection === 4) {
        // Restart floating hearts with new dimensions
        clearTimeout(startFloatingHearts);
        setTimeout(startFloatingHearts, 100);
    }
});
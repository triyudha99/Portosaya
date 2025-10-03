document.addEventListener('DOMContentLoaded', () => {
    // --- Element Refs ---
    const spinButton = document.getElementById('spin-button');
    const stopButton = document.getElementById('stop-button');
    const balanceDisplay = document.getElementById('balance');
    const messageDisplay = document.getElementById('message');
    const slotGrid = document.getElementById('slot-grid');
    const winAnimationEl = document.getElementById('win-animation');
    const coinRainContainer = document.getElementById('coin-rain-container');
    const prizePopupEl = document.getElementById('prize-popup');
    const freeSpinsIndicator = document.getElementById('free-spins-indicator');
    const freeSpinsCount = document.getElementById('free-spins-count');

    // Modal Refs
    const modalOverlay = document.getElementById('modal-overlay');
    const profileButton = document.getElementById('profile-button');
    const profileModal = document.getElementById('profile-modal');
    const playerNameInput = document.getElementById('player-name');
    const profileScoreDisplay = document.getElementById('profile-score');
    const saveProfileButton = document.getElementById('save-profile-button');

    // Spin Wheel Refs
    const wheelButton = document.getElementById('wheel-button');
    const wheelModal = document.getElementById('wheel-modal');
    const wheelImg = document.getElementById('wheel-img');
    const spinTheWheelButton = document.getElementById('spin-the-wheel-button');
    let isWheelSpinning = false;
    
    const API_URL = 'http://localhost:3000';
    let currentBalance = 10000; // Let's track balance on the client now

    // --- Game Config ---
    const SYMBOL_ORDER = ['bar', 'bell', 'cherries', 'diamond', 'dollar', 'lemon', 'watermelon', 'jackpot-machine'];
    const SCATTER_SYMBOL = 'diamond'; // Define Scatter symbol for client-side logic
    const SYMBOL_HEIGHT = 110; // Corresponds to .reel-column height / 3
    const REEL_SETS = 5;
    let isAutoSpinning = false;
    let freeSpinsRemaining = 0; // Track free spins

    // --- Initialize Reels ---
    const reels = [];
    slotGrid.innerHTML = '';
    for (let i = 0; i < 3; i++) {
        const column = document.createElement('div');
        column.classList.add('reel-column');
        const strip = document.createElement('div');
        strip.classList.add('reel-strip');
        const symbols = [];
        for (let s = 0; s < REEL_SETS; s++) {
            symbols.push(...SYMBOL_ORDER);
        }
        symbols.forEach(symbolName => {
            const symbolContainer = document.createElement('div');
            symbolContainer.classList.add('symbol-container');
            
            const img = document.createElement('img');
            img.src = `gambarbet/${symbolName}.png`;
            img.alt = symbolName;

            symbolContainer.appendChild(img);
            strip.appendChild(symbolContainer);
        });
        column.appendChild(strip);
        slotGrid.appendChild(column);
        reels.push(strip);
    }

    // --- Animations ---
    const triggerCoinRain = () => {
        coinRainContainer.innerHTML = '';
        for (let i = 0; i < 50; i++) {
            const coin = document.createElement('div');
            coin.classList.add('coin');
            coin.style.left = `${Math.random() * 100}vw`;
            const duration = 1 + Math.random() * 1.5;
            const delay = Math.random() * 2;
            coin.style.animationDuration = `${duration}s`;
            coin.style.animationDelay = `${delay}s`;
            coinRainContainer.appendChild(coin);
        }
        setTimeout(() => coinRainContainer.innerHTML = '', 4000);
    };

    const triggerWinAnimation = () => {
        winAnimationEl.classList.remove('hidden');
        winAnimationEl.classList.add('play-animation');

        setTimeout(() => {
            winAnimationEl.classList.add('hidden');
            winAnimationEl.classList.remove('play-animation');
        }, 2500);
    };

    const showPrizePopup = (prize) => {
        prizePopupEl.textContent = `+${prize}`;
        prizePopupEl.classList.remove('hidden', 'show');
        
        // This forces a reflow, allowing the animation to re-trigger
        void prizePopupEl.offsetWidth; 
        
        prizePopupEl.classList.add('show');

        // Hide after animation is done
        setTimeout(() => {
            prizePopupEl.classList.remove('show');
            prizePopupEl.classList.add('hidden');
        }, 2000);
    };

    const highlightWinningSymbols = (winDetails, resultSymbols) => {
        if (!winDetails || !resultSymbols) return;

        const messages = winDetails.messages || [];

        // Highlight winning line (jackpot, bonus, or regular line win)
        const isLineWin = messages.some(msg => msg.includes('Line Win') || msg.includes('JACKPOT') || msg.includes('BONUS'));
        if (isLineWin) {
            for (let colIndex = 0; colIndex < 3; colIndex++) {
                const middleSymbolName = resultSymbols[1][colIndex];
                const symbolIndex = SYMBOL_ORDER.indexOf(middleSymbolName);
                if (symbolIndex === -1) continue;

                const targetSet = REEL_SETS - 2;
                const finalPositionIndex = (targetSet * SYMBOL_ORDER.length) + symbolIndex;
                
                const middleSymbolEl = reels[colIndex].children[finalPositionIndex];
                if(middleSymbolEl) middleSymbolEl.classList.add('winning-symbol');
            }
        }

        // Highlight scatter symbols
        if (messages.some(msg => msg.includes('Scatter'))) {
            for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
                for (let colIndex = 0; colIndex < 3; colIndex++) {
                    if (resultSymbols[rowIndex][colIndex] === SCATTER_SYMBOL) {
                        const middleSymbolName = resultSymbols[1][colIndex];
                        const symbolIndex = SYMBOL_ORDER.indexOf(middleSymbolName);
                        if (symbolIndex === -1) continue;
                        
                        const targetSet = REEL_SETS - 2;
                        const basePositionIndex = (targetSet * SYMBOL_ORDER.length) + symbolIndex;
                        const finalPositionIndex = basePositionIndex - 1 + rowIndex;

                        const scatterSymbolEl = reels[colIndex].children[finalPositionIndex];
                         if(scatterSymbolEl) scatterSymbolEl.classList.add('winning-symbol');
                    }
                }
            }
        }
    };

    const clearHighlights = () => {
        document.querySelectorAll('.symbol-container.winning-symbol').forEach(el => {
            el.classList.remove('winning-symbol');
        });
    };

    const updateUIText = (data) => {
        balanceDisplay.textContent = data.balance;
        messageDisplay.className = '';

        if (data.win) {
            triggerCoinRain(); // Trigger for every win
            showPrizePopup(data.winDetails.prize); // Trigger for every win

            messageDisplay.textContent = data.winDetails.messages.join(' + ');
            const winMessages = data.winDetails.messages.join(' ');
            
            // Handle free spins bonus
            if (data.winDetails.freeSpins > 0) {
                freeSpinsRemaining += data.winDetails.freeSpins;
                updateFreeSpinsDisplay(); // Update the display
                messageDisplay.classList.add('win-bonus');
                // Bonus animation and message will show automatically without alert
            } else if (winMessages.includes('JACKPOT')) {
                messageDisplay.classList.add('win-jackpot');
                triggerWinAnimation(); // Keep big "WIN!" overlay for jackpots only
            } else if (winMessages.includes('Scatter')) {
                messageDisplay.classList.add('win-scatter');
            } else {
                messageDisplay.classList.add('win-regular');
            }
            highlightWinningSymbols(data.winDetails, data.symbols);
        } else {
            messageDisplay.textContent = ''; // Hide message on loss for cleaner look
        }
        messageDisplay.style.visibility = 'visible';
    };

    const runSpinAnimation = (result) => {
        return new Promise(resolve => {
            reels.forEach((strip, colIndex) => {
                // Find the index of the middle symbol from the server result
                const middleSymbolName = result.symbols[1][colIndex];
                const symbolIndex = SYMBOL_ORDER.indexOf(middleSymbolName);
                if (symbolIndex === -1) return;

                // This is the index of the MIDDLE symbol in our target reel set
                const targetSet = REEL_SETS - 2;
                const finalMiddleIndex = (targetSet * SYMBOL_ORDER.length) + symbolIndex;
                
                // --- The Fix: Dynamically update the reel strip ---
                // Before the animation ends, we ensure the visible symbols match the server result.
                const symbolsToDisplay = [
                    result.symbols[0][colIndex], // Top
                    result.symbols[1][colIndex], // Middle
                    result.symbols[2][colIndex]  // Bottom
                ];

                // Update the images for the three symbols that will be visible
                for (let i = 0; i < 3; i++) {
                    const symbolEl = strip.children[finalMiddleIndex - 1 + i];
                    if (symbolEl) {
                        const img = symbolEl.querySelector('img');
                        img.src = `gambarbet/${symbolsToDisplay[i]}.png`;
                        img.alt = symbolsToDisplay[i];
                    }
                }
                // --- End of Fix ---

                // Correctly calculate the final transform to center the middle symbol.
                // We need to stop at the position of the TOP symbol.
                const finalTopIndex = finalMiddleIndex - 1;
                const finalTransform = `translateY(-${finalTopIndex * SYMBOL_HEIGHT}px)`;

                // Start the animation from a random position
                strip.style.transition = 'none';
                const startOffset = -Math.floor(Math.random() * SYMBOL_ORDER.length) * SYMBOL_HEIGHT;
                strip.style.transform = `translateY(${startOffset}px)`;
                strip.offsetHeight; // Force reflow

                // Apply the final transition
                const spinDuration = 2 + colIndex * 0.5;
                strip.style.transition = `transform ${spinDuration}s cubic-bezier(.4,0,.2,1)`;
                strip.style.transform = finalTransform;
            });
            
            // Resolve the promise after the longest animation has finished
            setTimeout(resolve, 2000 + (reels.length - 1) * 500);
        });
    };

    // --- Balance Management ---
    const updateBalance = (newBalance) => {
        currentBalance = newBalance;
        balanceDisplay.textContent = currentBalance;
        profileScoreDisplay.textContent = currentBalance; // Also update profile score display
    };
    
    const updateFreeSpinsDisplay = () => {
        if (freeSpinsRemaining > 0) {
            freeSpinsIndicator.classList.remove('hidden');
            freeSpinsCount.textContent = freeSpinsRemaining;
        } else {
            freeSpinsIndicator.classList.add('hidden');
        }
    };
    
    updateBalance(10000); // Initial balance set

    // --- Modal Logic ---
    const openModal = (modal) => {
        modalOverlay.classList.remove('hidden');
        modal.classList.remove('hidden');
    };
    const closeModal = () => {
        modalOverlay.classList.add('hidden');
        document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
    };
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // --- Profile Logic ---
    profileButton.addEventListener('click', () => {
        playerNameInput.value = localStorage.getItem('playerName') || '';
        profileScoreDisplay.textContent = currentBalance;
        openModal(profileModal);
    });
    saveProfileButton.addEventListener('click', () => {
        localStorage.setItem('playerName', playerNameInput.value);
        localStorage.setItem('lastScore', currentBalance);
        closeModal();
    });
    
    // --- Spin Wheel Logic ---
    // This array now matches the visual layout of the wheel image, starting from the top and going clockwise.
    const wheelPrizes = [300, 100, 100, 0, 50, 500, 300, 0]; 
    const segmentAngle = 360 / wheelPrizes.length;

    wheelButton.addEventListener('click', () => openModal(wheelModal));
    
    spinTheWheelButton.addEventListener('click', () => {
        if (isWheelSpinning || currentBalance < 200) return;

        isWheelSpinning = true;
        spinTheWheelButton.disabled = true;
        updateBalance(currentBalance - 200);

        // --- New, Simplified, and Corrected Animation Logic ---
        // 1. Remove the transition to allow for an instant reset.
        wheelImg.style.transition = 'none';
        
        // 2. Reset the wheel's rotation to a known, clean state (0 degrees).
        //    This prevents the "wobble" and ensures the spin is always smooth.
        wheelImg.style.transform = 'rotate(0deg)';

        // 3. Force the browser to apply the reset, then re-add the transition for the new spin.
        void wheelImg.offsetWidth; // A concise way to force a browser reflow.
        wheelImg.style.transition = 'transform 5s cubic-bezier(0.25, 1, 0.5, 1)';
        
        // --- Final, Corrected Prize and Rotation Logic ---
        // 1. Decide the winning prize FIRST.
        const winningPrizeIndex = Math.floor(Math.random() * wheelPrizes.length);
        const prize = wheelPrizes[winningPrizeIndex];

        // 2. Calculate the exact angle needed to bring the center of the winning segment to the bottom (180 degrees).
        // The initial angle of a segment is its index * segmentAngle.
        const targetAngle = 180 - (winningPrizeIndex * segmentAngle);
        
        // 3. Add a small random offset for variety.
        const randomOffset = (Math.random() * (segmentAngle * 0.8)) - (segmentAngle * 0.4);
        
        // 4. Calculate the final rotation, adding multiple full spins for effect.
        const targetRotation = (360 * 5) + targetAngle + randomOffset;

        wheelImg.style.transform = `rotate(${targetRotation}deg)`;

        setTimeout(() => {
            alert(`You won ${prize} points!`);
            updateBalance(currentBalance + prize);
            isWheelSpinning = false;
            spinTheWheelButton.disabled = false;
        }, 5500);
    });

    // --- Game Loop ---
    const performSpin = async () => {
        if (!isAutoSpinning) return false;
        messageDisplay.style.visibility = 'hidden';
        clearHighlights();

        try {
            // Check if we have free spins available
            const isFreeSpin = freeSpinsRemaining > 0;
            
            const response = await fetch(`${API_URL}/api/spin`, { 
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ freeSpin: isFreeSpin })
            });
            const data = await response.json();

            // Run spin animation first, then update balance and UI
            await runSpinAnimation(data);
            
            // Update balance from server response after animation completes
            updateBalance(data.balance);
            updateUIText(data);
            
            // Decrease free spins if this was a free spin
            if (isFreeSpin) {
                freeSpinsRemaining--;
                updateFreeSpinsDisplay(); // Update the display
                console.log(`Free spins remaining: ${freeSpinsRemaining}`);
            }
            return data.win;
        } catch (error) {
            console.error('Error during spin:', error);
            isAutoSpinning = false;
            return false;
        }
    };

    const autoSpinLoop = async () => {
        while (isAutoSpinning) {
            const wasWin = await performSpin();
            if (!isAutoSpinning) break;
            const delay = wasWin ? 3500 : 1500;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
        spinButton.classList.remove('hidden');
        stopButton.classList.add('hidden');
        spinButton.disabled = false;
    };

    spinButton.addEventListener('click', () => {
        isAutoSpinning = true;
        spinButton.disabled = true;
        spinButton.classList.add('hidden');
        stopButton.classList.remove('hidden');
        stopButton.disabled = false;
        autoSpinLoop();
    });

    stopButton.addEventListener('click', () => {
        isAutoSpinning = false;
        stopButton.disabled = true;
        messageDisplay.style.visibility = "hidden";
    });

    // Make sure to load the player name on startup for a personal touch
    const savedName = localStorage.getItem('playerName');
    if (savedName) {
        // Maybe a welcome message in the future? For now, it just loads on profile open.
    }
}); 
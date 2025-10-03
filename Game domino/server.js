const express = require('express');
// const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

/* --- MongoDB Connection (Disabled) ---
mongoose.connect('mongodb://localhost:27017/slot-machine', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));
*/

/* --- Mongoose Schema and Model (Disabled) ---
const spinResultSchema = new mongoose.Schema({
    symbols: [[String]],
    win: Boolean,
    prize: { type: Number, default: 0 },
    balance: Number,
    timestamp: { type: Date, default: Date.now }
});

const SpinResult = mongoose.model('SpinResult', spinResultSchema);
*/

// --- Game Logic ---
const REGULAR_SYMBOLS = ['bar', 'bell', 'cherries', 'lemon', 'watermelon'];
const JACKPOT_SYMBOL = 'jackpot-machine';
const SCATTER_SYMBOL = 'diamond';
const BONUS_SYMBOL = 'dollar'; // New bonus symbol for free spins
const ALL_SYMBOLS = [...REGULAR_SYMBOLS, JACKPOT_SYMBOL, SCATTER_SYMBOL, BONUS_SYMBOL];

// --- TESTING CONFIGURATION ---
// Set to true to enable testing mode with high win rates
const TESTING_MODE = false;

const TESTING_CONFIG = {
    // Overall win rate (set to 1.0 for 100% wins)
    OVERALL_WIN_RATE: 1.0,
    
    // Distribution of wins when testing (must add up to 1.0)
    JACKPOT_RATE: 0.0,      // 0% chance for Jackpot
    SCATTER_RATE: 0.0,      // 0% chance for Scatter  
    BONUS_RATE: 1.0,        // 100% chance for Bonus (Dollar Coin)
    REGULAR_WIN_RATE: 0.0   // 0% chance for Regular Line Win
};

const PRODUCTION_CONFIG = {
    // Normal production settings
    OVERALL_WIN_RATE: 0.4,  // 40% chance to force a win
    
    // Distribution of wins in production (must add up to 1.0)
    JACKPOT_RATE: 0.10,     // 5% chance for Jackpot
    SCATTER_RATE: 0.20,     // 20% chance for Scatter
    BONUS_RATE: 0.20,       // 10% chance for Bonus (Dollar Coin)
    REGULAR_WIN_RATE: 0.30  // 65% chance for Regular Line Win
};

// Use testing config if testing mode is enabled
const CURRENT_CONFIG = TESTING_MODE ? TESTING_CONFIG : PRODUCTION_CONFIG;

const PRIZES = {
    SPIN_COST: 300,
    REGULAR_WIN: 500,
    SCATTER_WIN: 750,
    JACKPOT: 10000,
    BONUS_FREE_SPINS: 3 // Number of free spins awarded
};

let currentBalance = 10000; // Starting "unlimited" balance

const getRandomSymbol = (symbolSet = ALL_SYMBOLS) => symbolSet[Math.floor(Math.random() * symbolSet.length)];

function generateWinningGrid(type) {
    const grid = Array(3).fill(null).map(() => Array(3).fill(null).map(() => getRandomSymbol()));

    if (type === 'jackpot') {
        grid[1] = [JACKPOT_SYMBOL, JACKPOT_SYMBOL, JACKPOT_SYMBOL];
    } else if (type === 'line') {
        const winSymbol = getRandomSymbol(REGULAR_SYMBOLS);
        grid[1] = [winSymbol, winSymbol, winSymbol];
    } else if (type === 'scatter') {
        let count = 0;
        while (count < 3) {
            const row = Math.floor(Math.random() * 3);
            const col = Math.floor(Math.random() * 3);
            if (grid[row][col] !== SCATTER_SYMBOL) {
                grid[row][col] = SCATTER_SYMBOL;
                count++;
            }
        }
    } else if (type === 'bonus') {
        grid[1] = [BONUS_SYMBOL, BONUS_SYMBOL, BONUS_SYMBOL];
    }
    return grid;
}

function generateLosingGrid() {
    let grid;
    let isLosing = false;
    while (!isLosing) {
        grid = Array(3).fill(null).map(() => Array(3).fill(null).map(() => getRandomSymbol()));
        const middleRow = grid[1];
        const isLineWin = middleRow.every(s => s === middleRow[0]);
        const isBonusWin = middleRow.every(s => s === BONUS_SYMBOL);
        const scatterCount = grid.flat().filter(s => s === SCATTER_SYMBOL).length;
        if (!isLineWin && !isBonusWin && scatterCount < 3) {
            isLosing = true;
        }
    }
    return grid;
}


// --- API Routes ---
app.post('/api/spin', async (req, res) => {
    const { freeSpin = false } = req.body;
    
    // Only deduct balance if it's not a free spin
    if (!freeSpin) {
        currentBalance -= PRIZES.SPIN_COST;
    }

    let resultSymbols;
    const forceWin = Math.random() < CURRENT_CONFIG.OVERALL_WIN_RATE;

    if (forceWin) {
        const winRng = Math.random();
        if (winRng < CURRENT_CONFIG.JACKPOT_RATE) {
            resultSymbols = generateWinningGrid('jackpot');
        } else if (winRng < CURRENT_CONFIG.JACKPOT_RATE + CURRENT_CONFIG.SCATTER_RATE) {
            resultSymbols = generateWinningGrid('scatter');
        } else if (winRng < CURRENT_CONFIG.JACKPOT_RATE + CURRENT_CONFIG.SCATTER_RATE + CURRENT_CONFIG.BONUS_RATE) {
            resultSymbols = generateWinningGrid('bonus');
        } else {
            resultSymbols = generateWinningGrid('line');
        }
    } else {
        resultSymbols = generateLosingGrid();
    }

    // Analyze grid and calculate prize
    let isWin = false;
    let winDetails = {
        prize: 0,
        messages: [],
        freeSpins: 0
    };

    const middleRow = resultSymbols[1];
    if (middleRow.every(s => s === JACKPOT_SYMBOL)) {
        winDetails.prize += PRIZES.JACKPOT;
        winDetails.messages.push('JACKPOT!');
    } else if (middleRow.every(s => s === BONUS_SYMBOL)) {
        winDetails.freeSpins += PRIZES.BONUS_FREE_SPINS;
        winDetails.messages.push('BONUS! 3 Free Spins!');
    } else if (middleRow.every(symbol => symbol === middleRow[0])) {
        winDetails.prize += PRIZES.REGULAR_WIN;
        winDetails.messages.push('Line Win!');
    }

    const scatterCount = resultSymbols.flat().filter(s => s === SCATTER_SYMBOL).length;
    if (scatterCount >= 3) {
        winDetails.prize += PRIZES.SCATTER_WIN;
        winDetails.messages.push('Scatter Bonus!');
    }
    
    if (winDetails.prize > 0 || winDetails.freeSpins > 0) {
        isWin = true;
    }

    currentBalance += winDetails.prize;

    /* --- Database Save (Disabled) ---
    const spin = new SpinResult({
        symbols: resultSymbols,
        win: isWin,
        prize: winDetails.prize,
        balance: currentBalance
    });

    try {
        await spin.save();
    */
        res.json({
            symbols: resultSymbols,
            win: isWin,
            balance: currentBalance,
            winDetails: winDetails
        });
    /*
    } catch (err) {
        res.status(500).json({ error: 'Failed to save spin result' });
    }
    */
});

/* This route is no longer used
app.get('/api/history', async (req, res) => {
    try {
        const history = await SpinResult.find().sort({ timestamp: -1 }).limit(5);
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch history' });
    }
});
*/

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
}); 
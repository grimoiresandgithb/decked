import { Card, Suit, Rank, KlondikeState, Tableau, Foundation, StockWaste } from './types'

// helper: all suits and ranks
const SUITS: Suit[] = ['♠', '♥', '♦', '♣'];
const RANKS: Rank[] = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const RANK_ORDER: Rank[] = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];

function rankIndex(rank: Rank): number {
    return RANK_ORDER.indexOf(rank);
}

// create a 52-card deck
export function createDeck(): Card[] {
    const deck: Card[] = [];

    SUITS.forEach((suit) => {
        RANKS.forEach((rank) => {
            deck.push({
                id: `${suit}-${rank}-${Math.random().toString(36).slice(2)}`,
                suit,
                rank,
                faceUp: false,
            });
        });
    });
    return deck;
}

// Fisher-Yates shuffle
export function shuffleDeck(deck: Card[]): Card[] {
    const copy = [...deck];
    for (let i = copy.length-1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// deal cards into tableau, stock, foundation for a new game
export function dealKlondike(): KlondikeState {
    let deck = shuffleDeck(createDeck());

    const tableau: Tableau = [[], [], [], [], [], [], []];

    // Klondike tableau dealing:
        // Column 0: 1 card (face up)
        // column 1: 2 cards (top face up, rest face down)
        // ....
        // column 6: 7 cards
    for (let col = 0; col < 7; col++) {
        for (let row = 0; row <= col; row++) {
            const card = deck.shift();
            if (!card) break;

            // last card in the column is face up, others face down
            card.faceUp = row === col;
            tableau[col].push(card);
        }
    }

    // remaining cards go to stock (all face down)
    const stock: Card[] = deck.map((c) => ({...c, faceUp: false }));
    const waste: Card[] = [];

    const foundation: Foundation = [[], [], [], []];

    const piles: StockWaste = { stock, waste };

    return {
        tableau,
        foundation,
        piles,
        moves: 0,
        startTime: Date.now(),
        won: false,
    };
}

// check if card can go on foundation pile
export function canPlaceOnFoundation(top: Card | undefined, card: Card): boolean {
    if (!top) {
        // empty foundation: only Ace allowed
        return card.rank === 'A';
    }
    // same suit, next rank
    return top.suit === card.suit && rankIndex(card.rank) === rankIndex(top.rank) + 1;
}

// check if card can be placed on tableau pile (Klondike rules: alternating colors, descending rank)
function isRed(suit: Suit) {
    return suit === '♥' || suit === '♦';
}

export function canPlaceOnTableau(top: Card | undefined, card: Card): boolean {
    if (!top) {
        // empty tableau: only King allowed
        return card.rank === 'K';
    }

    const differentColor = isRed(top.suit) !== isRed(card.suit);
    const descending = rankIndex(card.rank) === rankIndex(top.rank) - 1;

    return differentColor && descending;
}

// draw from stock to waste
export function drawFromStock(state: KlondikeState): KlondikeState {
    const { stock, waste } = state.piles;

    // if stock is empty, recycle waste back to stock
    if (stock.length === 0) {
        const newStock = waste.map((c) => ({ ...c, faceUp: false })).reverse();
        return {
            ...state,
            piles: { stock: newStock, waste: [] },
            moves: state.moves + 1,
        };
    }

    const card = stock[stock.length - 1];
    const newStock = stock.slice(0, -1);
    const newWaste = [...waste, { ...card, faceUp: true }];

    return  {
        ...state,
        piles: { stock: newStock, waste: newWaste },
        moves: state.moves + 1,
    };
}

// move a single card to foundation
export function moveCardToFoundation(
    state: KlondikeState,
    card: Card,
    source: 'waste' | { tableauIndex: number }
): KlondikeState {
    const foundation = [...state.foundation];

    // find foundation pile for this suit
    const suitIndex = ['♠','♥','♦','♣'].indexOf(card.suit);
    const pile = foundation[suitIndex];
    const top = pile[pile.length - 1];

    if (!canPlaceOnFoundation(top, card)) {
        return state; // invalid move, no change
    }

    // remove card from source
    let newWaste = [...state.piles.waste];
    let newTableau = state.tableau.map((col) => [...col]);

    if ( source === 'waste' ) {
        newWaste = newWaste.filter((c) => c.id !== card.id);
    } else {
        const col = newTableau[source.tableauIndex];
        newTableau[source.tableauIndex] = col.filter((c) => c.id !== card.id);

        // flip new top card face up if needed
        const newTop = newTableau[source.tableauIndex][newTableau[source.tableauIndex].length - 1];
        if (newTop && !newTop.faceUp) {
            newTop.faceUp = true;
        }
    }

    // add card to foundation
    foundation[suitIndex] = [...pile, { ...card, faceUp: true }];

    const newState: KlondikeState = {
        ...state,
        foundation,
        tableau: newTableau,
        piles: { stock: state.piles.stock, waste: newWaste },
        moves: state.moves + 1,
    };

    return checkWin(newState);
}

// simple win check: all 52 cards in foundation
export function checkWin(state: KlondikeState): KlondikeState {
    const totalFoundationCards = state.foundation.reduce((sum, pile) => sum + pile.length, 0);
    if (totalFoundationCards === 52) {
        return { ...state, won: true };
    }
    return state;
}
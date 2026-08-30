// suits in standard deck
export type Suit = '♠' | '♥' | '♦' | '♣';

// ranks used in Klondike (Ace through King)
export type Rank = 'A' |'2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

// single card in the deck
export interface Card {
    id: string;
    suit: Suit,
    rank: Rank,
    faceUp: boolean;
}

// tableau piles (7 in Klondike)
export type Tableau = Card[][];

// foundation piles (4 suits, built from A to K)
export type Foundation = Card[][];

// stock and waste piles
export interface StockWaste {
    stock: Card[]; // face-down draw pile
    waste: Card[]; // face-up discard pile
}

// full game state
export interface KlondikeState {
    tableau: Tableau;
    foundation: Foundation;
    piles: StockWaste;
    moves: number,
    startTime: number,
    won: boolean;
}



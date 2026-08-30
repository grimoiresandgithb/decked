import { useState, useCallback, useDebugValue } from "react";
import { KlondikeState, Card } from "@/game/types";
import { dealKlondike, drawFromStock as drawStockLogic, moveCardToFoundation } from "@/game/klondike";

/**
 * useKlondikeGame
 * -----------------
 * This hook encapsulates ALL game logic for Klondike.
 * The UI layer (GameScree) will call these functions
 * without needing to know how the game works internally.
 */
export function useKlondikeGame() {

    const [state, setState] = useState<KlondikeState>(() => dealKlondike());
    const [history, setHistory] = useState<KlondikeState[]>([]);

    /**
     * Helper: push current state into history before making a change
     */
    const pushHistory = useCallback((prev: KlondikeState) => {
        setHistory( h => [...h, prev]);
    }, []);

    /**
     * Start a new game.
     */
    const newGame = useCallback(() => {
        setState(dealKlondike());
    }, []);

    /**
     * Draw from stock -> waste
     */
    const drawFromStock = useCallback(() => {
        setState(prev => drawStockLogic(prev));
    }, []);

    /**
     * Move the top waste card to foundation
     */
    const moveWasteToFoundation = useCallback(() => {
        const topWaste = state.piles.waste[state.piles.waste.length - 1];
        if (!topWaste) return;

        setState(prev => moveCardToFoundation(prev, topWaste, "waste"));
    }, [state]);

    /**
     * Move a tableau card to foundation
     */
    const moveTableauCard = useCallback(
        (card: Card, columnIndex: number) => {
            setState(prev =>
                moveCardToFoundation(prev, card, { tableauIndex: columnIndex})
            );
        },
        []
    );

    /**
     * Undo the last move
     */
    const undo = useCallback(() => {
        setHistory(h => {
            if (h.length === 0) return h;

            const last = h[h.length - 1];
            setState(last);

            return h.slice(0, -1);
        });
    }, []);

    return {
        state, newGame, drawFromStock, moveWasteToFoundation, moveTableauCard, undo
    };
}
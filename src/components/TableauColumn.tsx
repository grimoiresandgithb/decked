import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '../game/types';
import { CardView } from './CardView';

interface TableauColumnProps {
    cards: Card[];
    columnIndex: number;
    onCardPress: (card: Card, columnIndex: number) => void;
}

/**
 * TableauColumn renders a single column of cards
 * Cards are stacked vertically; tapping a face-up card will attempt a move
 */
export function TableauColumn({ cards, columnIndex, onCardPress}: TableauColumnProps) {
    return (
        <View style={styles.column}>
            {cards.length === 0 ? (
                // empty placeholder so the user sees where columns are
                <View style={styles.emptySlot} />
            ) : (
                cards.map((card) => (
                    <View key={card.id} style={styles.cardWrapper}>
                        <CardView
                            card={card}
                            onPress={card.faceUp ? () => onCardPress(card, columnIndex) : undefined}
                        />
                    </View>
                ))
            )}
        </View>
    );
}

const styles = StyleSheet.create({
  column: {
    flex: 1,
    alignItems: 'center',
  },
  cardWrapper: {
    marginTop: -20, // overlap cards slightly for a stacked look
  },
  emptySlot: {
    width: 60,
    height: 90,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4b5563',
    borderStyle: 'dashed',
  },
});
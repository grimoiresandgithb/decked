import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Card } from '../game/types';

interface CardViewProps {
    card: Card;
    onPress?: () => void;
    small?: boolean;
}

/**
 * CardView is a visual representation of a single card.
 * It uses simple text and colors instead of images to keep things light
 */
export function CardView({ card, onPress, small }: CardViewProps) {
    // if card is face down, show generic back
    if (!card.faceUp) {
        return (
            <View style={[styles.card, styles.cardBack, small && styles.cardSmall]}>
                <Text style={styles.backText}>★</Text>
            </View>
        );
    }

    const isRed = card.suit === '♥' || card.suit === '♦';

    return (
        <Pressable onPress={onPress}>
            <View style={[styles.card, small && styles.cardSmall]}>
                <Text style={[styles.rank, isRed && styles.redText]}>{card.rank}</Text>
                <Text style={[styles.suit, isRed && styles.redText]}>{card.suit}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
  card: {
    width: 60,
    height: 90,
    borderRadius: 8,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 2,
  },
  cardSmall: {
    width: 50,
    height: 70,
  },
  cardBack: {
    backgroundColor: '#1f2937',
    borderColor: '#111827',
  },
  backText: {
    color: '#facc15',
    fontSize: 24,
  },
  rank: {
    fontSize: 18,
    fontWeight: '700',
  },
  suit: {
    fontSize: 18,
  },
  redText: {
    color: '#ef4444',
  },
});
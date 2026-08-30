import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useKlondikeGame } from "@/hooks/useKlondikeGame";
import { CardView } from "../../components/CardView";
import { TableauColumn } from "../../components/TableauColumn";

export default function GameScreen() {
    const router = useRouter();
    const {
        state, newGame, drawFromStock, moveWasteToFoundation, moveTableauCard, undo
    } = useKlondikeGame();

    const { tableau, foundation, piles, moves, won, } = state;

    const topStock = piles.stock[piles.stock.length - 1];

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.headerButton}>← Home</Text>
                </Pressable>
                <Text style={styles.headerTitle}>Klondike Solitaire</Text>
                <Text style={styles.headerStats}>Moves: {moves}</Text>
            </View>

            {/* Stock */}
            
            <Pressable onPress={drawFromStock}> 
              <View style={styles.pile}>
                {topStock ? (
                  <CardView card={{ ...topStock, faceUp: false}} />
                ) : (
                  <View style={styles.emptySlot} />
                )}
                <Text style={styles.pileLabel}>Stock</Text>
              </View>
            </Pressable>
                    
            {/* Waste */}
            <Pressable onPress={moveWasteToFoundation}>
                {piles.waste.length > 0 ? (
                    <CardView card={piles.waste[piles.waste.length - 1]} small />
                ) : (
                    <View style={styles.emptySlot} />
                )}
            </Pressable>

            {/* Foundation */}
            <View style={styles.foundationRow}>
                {foundation.map((pile, index) => {
                  const topCard = pile[pile.length - 1];

                  return (
                    <View key={index} style={styles.pile}>
                      {topCard ? (
                        <CardView card={topCard} small />
                      ) : (
                        <View style={styles.emptySlot} />
                      )}
                      <Text style={styles.pileLabel}>Foundation {index + 1}</Text>
                    </View>
                  );
                })}
            </View>

            {/* Tableau */}
            <ScrollView>
                <View style={styles.tableauRow}>
                    {tableau.map((column, index) => (
                        <TableauColumn
                            key={index}
                            cards={column}
                            columnIndex={index}
                            onCardPress={moveTableauCard}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* Footer */}
            <Pressable onPress={newGame}>
                <Text>New Game</Text>
            </Pressable>
            <Pressable style={styles.undoButton} onPress={undo}>
                <Text style={styles.undoText}>Undo</Text>
            </Pressable>
            {won && <Text>You won!</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b1726',
    paddingTop: 40,
  },
  text: {
    color: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  headerButton: {
    color: '#93c5fd',
    fontSize: 16,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  headerStats: {
    color: '#9ca3af',
    fontSize: 14,
  },
  topRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  pile: {
    alignItems: 'center',
    marginRight: 12,
  },
  pileLabel: {
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 4,
  },
  foundationRow: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
  },
  emptySlot: {
    width: 60,
    height: 90,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4b5563',
    borderStyle: 'dashed',
  },
  tableauContainer: {
    paddingHorizontal: 8,
    paddingBottom: 16,
  },
  tableauRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newGameButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  newGameText: {
    color: 'white',
    fontWeight: '600',
  },
  winText: {
    color: '#22c55e',
    fontWeight: '700',
  },
  undoButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  undoText: {
    color: 'white',
    fontWeight: '600',
  },
});
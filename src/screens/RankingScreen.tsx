import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Radius } from '../theme';

type Player = { id: string; name: string; points: number; position: number; isMe?: boolean };

const mockRanking: Player[] = [
  { id: '1', name: 'CraqueShow', points: 420, position: 1 },
  { id: '2', name: 'PalpiteCerto', points: 398, position: 2 },
  { id: '3', name: 'BolãoKing', points: 375, position: 3 },
  { id: '4', name: 'FutProfe', points: 350, position: 4 },
  { id: '5', name: 'GolaçoFC', points: 330, position: 5 },
  { id: '6', name: 'VaiFlamengo', points: 315, position: 6 },
  { id: '7', name: 'Você', points: 290, position: 7, isMe: true },
  { id: '8', name: 'TabelaTop', points: 280, position: 8 },
  { id: '9', name: 'PlacarCerto', points: 265, position: 9 },
  { id: '10', name: 'ApostaGol', points: 240, position: 10 },
];

const filters = ['Semanal', 'Mensal', 'Geral'];

const medals = ['🥇', '🥈', '🥉'];

export default function RankingScreen() {
  const [activeFilter, setActiveFilter] = useState('Semanal');

  const myRank = mockRanking.find((p) => p.isMe);

  const renderItem = ({ item }: { item: Player }) => (
    <View style={[styles.row, item.isMe && styles.rowMe]}>
      <View style={styles.position}>
        {item.position <= 3 ? (
          <Text style={styles.medal}>{medals[item.position - 1]}</Text>
        ) : (
          <Text style={[styles.posNum, item.isMe && styles.posNumMe]}>#{item.position}</Text>
        )}
      </View>
      <View style={styles.playerInfo}>
        <Text style={[styles.playerName, item.isMe && styles.playerNameMe]}>
          {item.name} {item.isMe && '(Você)'}
        </Text>
      </View>
      <View style={styles.pointsContainer}>
        <Text style={[styles.points, item.isMe && styles.pointsMe]}>{item.points}</Text>
        <Text style={styles.pointsLabel}>pts</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Ranking Global</Text>
      </View>

      {/* Filters */}
      <View style={styles.filters}>
        {filters.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filter, activeFilter === f && styles.filterActive]}
            onPress={() => setActiveFilter(f)}
          >
            <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* My Position Banner */}
      {myRank && (
        <View style={styles.myPosBanner}>
          <Text style={styles.myPosLabel}>Sua posição atual</Text>
          <Text style={styles.myPosValue}>#{myRank.position}</Text>
          <Text style={styles.myPosPoints}>{myRank.points} pontos</Text>
        </View>
      )}

      <FlatList
        data={mockRanking}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgBlack },
  header: { paddingHorizontal: Spacing.lg, paddingTop: 56, paddingBottom: Spacing.md },
  title: { fontSize: 24, fontWeight: '800', color: Colors.textWhite },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  filter: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radius.md,
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.borderGray,
  },
  filterActive: { backgroundColor: Colors.neonGreenSoft, borderColor: Colors.borderGreen },
  filterText: { fontSize: 13, fontWeight: '600', color: Colors.textGray },
  filterTextActive: { color: Colors.neonGreen },
  myPosBanner: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    backgroundColor: Colors.neonGreenSoft,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    gap: Spacing.md,
  },
  myPosLabel: { flex: 1, fontSize: 13, color: Colors.neonGreen, fontWeight: '600' },
  myPosValue: { fontSize: 22, fontWeight: '900', color: Colors.neonGreen },
  myPosPoints: { fontSize: 13, color: Colors.textGray },
  list: { paddingHorizontal: Spacing.lg, gap: 6, paddingBottom: 100 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderGray,
    gap: Spacing.sm,
  },
  rowMe: {
    backgroundColor: Colors.neonGreenSoft,
    borderColor: Colors.borderGreen,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  position: { width: 36, alignItems: 'center' },
  medal: { fontSize: 20 },
  posNum: { fontSize: 14, fontWeight: '700', color: Colors.textGray },
  posNumMe: { color: Colors.neonGreen },
  playerInfo: { flex: 1 },
  playerName: { fontSize: 15, fontWeight: '600', color: Colors.textWhite },
  playerNameMe: { color: Colors.neonGreen, fontWeight: '700' },
  pointsContainer: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
  points: { fontSize: 18, fontWeight: '800', color: Colors.textWhite },
  pointsMe: { color: Colors.neonGreen },
  pointsLabel: { fontSize: 11, color: Colors.textDark },
});

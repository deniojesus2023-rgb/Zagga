import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation';
import { Colors, Spacing, Radius } from '../theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Palpites'>;
  route: RouteProp<RootStackParamList, 'Palpites'>;
};

const mockGames = [
  { id: '1', home: 'Flamengo', away: 'Palmeiras', time: '16:00' },
  { id: '2', home: 'Corinthians', away: 'São Paulo', time: '19:00' },
  { id: '3', home: 'Grêmio', away: 'Internacional', time: '21:30' },
];

type Palpite = 'home' | 'draw' | 'away';

export default function PalpitesScreen({ navigation, route }: Props) {
  const { bolaoName } = route.params;
  const [palpites, setPalpites] = useState<Record<string, Palpite>>({});

  const setPalpite = (gameId: string, choice: Palpite) => {
    setPalpites((prev) => ({ ...prev, [gameId]: choice }));
  };

  const total = mockGames.length;
  const done = Object.keys(palpites).length;
  const progress = done / total;

  const handleConfirm = () => {
    if (done < total) {
      Alert.alert('Atenção', `Você ainda tem ${total - done} jogo(s) sem palpite.`);
      return;
    }
    Alert.alert('Palpites Confirmados!', 'Boa sorte! 🍀', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>{bolaoName}</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>{done}/{total} palpites</Text>
          <Text style={styles.progressLabel}>{Math.round(progress * 100)}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {mockGames.map((game) => (
          <View key={game.id} style={styles.gameCard}>
            <View style={styles.gameHeader}>
              <Text style={styles.gameTime}>⏰ {game.time}</Text>
              {palpites[game.id] && (
                <View style={styles.confirmedBadge}>
                  <Text style={styles.confirmedText}>✓ Confirmado</Text>
                </View>
              )}
            </View>
            <View style={styles.teamsRow}>
              <Text style={styles.teamName}>{game.home}</Text>
              <Text style={styles.vs}>VS</Text>
              <Text style={styles.teamName}>{game.away}</Text>
            </View>
            <View style={styles.optionsRow}>
              {([
                { key: 'home', label: `Vitória\n${game.home}` },
                { key: 'draw', label: 'Empate' },
                { key: 'away', label: `Vitória\n${game.away}` },
              ] as { key: Palpite; label: string }[]).map((opt) => (
                <TouchableOpacity
                  key={opt.key}
                  style={[styles.optionBtn, palpites[game.id] === opt.key && styles.optionBtnActive]}
                  onPress={() => setPalpite(game.id, opt.key)}
                >
                  <Text style={[styles.optionText, palpites[game.id] === opt.key && styles.optionTextActive]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, done === 0 && styles.confirmBtnDisabled]}
          onPress={handleConfirm}
        >
          <Text style={styles.confirmBtnText}>
            {done === total ? '✓ Confirmar Palpites' : `Confirmar (${done}/${total})`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgBlack },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  backBtn: {
    width: 40, height: 40,
    backgroundColor: Colors.bgCard,
    borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: Colors.textWhite, fontSize: 20, lineHeight: 24 },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: Colors.textWhite, textAlign: 'center' },
  progressContainer: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md, gap: 6 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { fontSize: 12, color: Colors.textGray },
  progressBar: { height: 6, backgroundColor: Colors.bgCard, borderRadius: 3, overflow: 'hidden' },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.neonGreen,
    borderRadius: 3,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  scroll: { padding: Spacing.lg, gap: Spacing.md, paddingBottom: 100 },
  gameCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderGray,
    gap: Spacing.md,
  },
  gameHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  gameTime: { fontSize: 12, color: Colors.textGray },
  confirmedBadge: {
    backgroundColor: Colors.neonGreenSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
  },
  confirmedText: { color: Colors.neonGreen, fontSize: 11, fontWeight: '700' },
  teamsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
  },
  teamName: { fontSize: 15, color: Colors.textWhite, fontWeight: '700', flex: 1, textAlign: 'center' },
  vs: { fontSize: 12, color: Colors.textDark, fontWeight: '700' },
  optionsRow: { flexDirection: 'row', gap: Spacing.sm },
  optionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.borderGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionBtnActive: {
    borderColor: Colors.neonGreen,
    backgroundColor: Colors.neonGreenSoft,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  optionText: { fontSize: 12, color: Colors.textGray, textAlign: 'center', fontWeight: '600' },
  optionTextActive: { color: Colors.neonGreen },
  footer: {
    padding: Spacing.lg,
    backgroundColor: Colors.bgBlack,
    borderTopWidth: 1,
    borderTopColor: Colors.borderGray,
  },
  confirmBtn: {
    backgroundColor: Colors.neonGreen,
    borderRadius: Radius.md,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  confirmBtnDisabled: { opacity: 0.5 },
  confirmBtnText: { color: Colors.bgBlack, fontSize: 16, fontWeight: '800' },
});

import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { Colors, Spacing, Radius } from '../theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const mockGames = [
  { id: '1', homeTeam: 'Flamengo', awayTeam: 'Palmeiras', time: '16:00', date: 'Hoje' },
  { id: '2', homeTeam: 'Corinthians', awayTeam: 'São Paulo', time: '19:00', date: 'Hoje' },
  { id: '3', homeTeam: 'Grêmio', awayTeam: 'Internacional', time: '21:30', date: 'Hoje' },
  { id: '4', homeTeam: 'Atlético MG', awayTeam: 'Cruzeiro', time: '11:00', date: 'Amanhã' },
];

function Countdown() {
  const [time, setTime] = useState({ h: 23, m: 59, s: 59 });
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <View style={styles.countdownRow}>
      {[pad(time.h), pad(time.m), pad(time.s)].map((val, i) => (
        <React.Fragment key={i}>
          <View style={styles.countdownBox}>
            <Text style={styles.countdownNum}>{val}</Text>
          </View>
          {i < 2 && <Text style={styles.countdownSep}>:</Text>}
        </React.Fragment>
      ))}
    </View>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Text style={styles.logoZ}>Z</Text>
          <Text style={styles.logoText}>AGGA</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Text style={styles.notifIcon}>🔔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner Bolão da Semana */}
        <View style={styles.banner}>
          <View style={styles.bannerBadge}>
            <Text style={styles.bannerBadgeText}>🏆 BOLÃO DA SEMANA</Text>
          </View>
          <Text style={styles.bannerPrize}>R$ 50.000</Text>
          <Text style={styles.bannerSubtitle}>em prêmios para os melhores palpiteiros</Text>
          <View style={styles.countdownLabel}>
            <Text style={styles.countdownLabelText}>⏰ Encerra em:</Text>
          </View>
          <Countdown />
          <TouchableOpacity
            style={styles.palpitarBtn}
            onPress={() => navigation.navigate('Palpites', { bolaoId: 'semana', bolaoName: 'Bolão da Semana' })}
          >
            <Text style={styles.palpitarBtnText}>Fazer Palpites</Text>
          </TouchableOpacity>
        </View>

        {/* Jogos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Jogos desta rodada</Text>
          {mockGames.map((game) => (
            <TouchableOpacity
              key={game.id}
              style={styles.gameCard}
              onPress={() => navigation.navigate('Palpites', { bolaoId: game.id, bolaoName: `${game.homeTeam} x ${game.awayTeam}` })}
            >
              <View style={styles.gameDate}>
                <Text style={styles.gameDateText}>{game.date}</Text>
                <Text style={styles.gameTime}>{game.time}</Text>
              </View>
              <View style={styles.gameTeams}>
                <Text style={styles.teamName}>{game.homeTeam}</Text>
                <Text style={styles.vs}>VS</Text>
                <Text style={styles.teamName}>{game.awayTeam}</Text>
              </View>
              <View style={styles.palpiteTag}>
                <Text style={styles.palpiteTagText}>Palpitar</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgBlack },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.md,
  },
  logoRow: { flexDirection: 'row', alignItems: 'flex-end' },
  logoZ: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.neonGreen,
    textShadowColor: Colors.neonGreen,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    lineHeight: 36,
  },
  logoText: { fontSize: 18, fontWeight: '800', color: Colors.textWhite, marginBottom: 2, letterSpacing: 3 },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifIcon: { fontSize: 18 },
  banner: {
    margin: Spacing.lg,
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    alignItems: 'center',
    gap: Spacing.sm,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
  bannerBadge: {
    backgroundColor: Colors.neonGreenSoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
  },
  bannerBadgeText: { color: Colors.neonGreen, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  bannerPrize: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.neonYellow,
    textShadowColor: Colors.neonYellow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  bannerSubtitle: { fontSize: 13, color: Colors.textGray, textAlign: 'center' },
  countdownLabel: { marginTop: Spacing.xs },
  countdownLabelText: { color: Colors.textGray, fontSize: 13 },
  countdownRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  countdownBox: {
    backgroundColor: Colors.neonRedSoft,
    borderRadius: Radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.neonRed,
  },
  countdownNum: {
    color: Colors.neonRed,
    fontSize: 22,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  countdownSep: { color: Colors.neonRed, fontSize: 22, fontWeight: '800' },
  palpitarBtn: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.neonGreen,
    borderRadius: Radius.md,
    paddingVertical: 14,
    paddingHorizontal: 40,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  palpitarBtnText: { color: Colors.bgBlack, fontSize: 15, fontWeight: '800' },
  section: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.textWhite, marginBottom: Spacing.md },
  gameCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderGray,
  },
  gameDate: { alignItems: 'center', width: 56 },
  gameDateText: { fontSize: 11, color: Colors.textGray },
  gameTime: { fontSize: 13, color: Colors.neonGreen, fontWeight: '700' },
  gameTeams: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  teamName: { fontSize: 13, color: Colors.textWhite, fontWeight: '600', flex: 1, textAlign: 'center' },
  vs: { fontSize: 11, color: Colors.textDark, fontWeight: '700' },
  palpiteTag: {
    backgroundColor: Colors.neonGreenSoft,
    borderRadius: Radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
  },
  palpiteTagText: { color: Colors.neonGreen, fontSize: 11, fontWeight: '700' },
});

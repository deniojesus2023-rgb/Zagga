import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Alert,
} from 'react-native';
import { Colors, Spacing, Radius } from '../theme';

type Bolao = {
  id: string;
  name: string;
  prize: string;
  participants: number;
  status: 'active' | 'finished';
  myPosition?: number;
};

const mockParticipados: Bolao[] = [
  { id: '1', name: 'Bolão da Semana', prize: 'R$ 50.000', participants: 1240, status: 'active', myPosition: 23 },
  { id: '2', name: 'Rodada #42', prize: 'R$ 5.000', participants: 320, status: 'finished', myPosition: 7 },
];

const mockCriados: Bolao[] = [
  { id: '3', name: 'Bolão dos Amigos', prize: 'Troféu', participants: 12, status: 'active' },
];

export default function MeusBolõesScreen() {
  const [activeTab, setActiveTab] = useState<'participados' | 'criados'>('participados');

  const data = activeTab === 'participados' ? mockParticipados : mockCriados;

  const renderItem = ({ item }: { item: Bolao }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardName}>{item.name}</Text>
        <View style={[styles.statusBadge, item.status === 'active' ? styles.statusActive : styles.statusFinished]}>
          <Text style={[styles.statusText, item.status === 'active' ? styles.statusTextActive : styles.statusTextFinished]}>
            {item.status === 'active' ? '● Ativo' : '✓ Encerrado'}
          </Text>
        </View>
      </View>
      <View style={styles.cardInfo}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Prêmio</Text>
          <Text style={styles.infoValue}>{item.prize}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Participantes</Text>
          <Text style={styles.infoValue}>{item.participants.toLocaleString()}</Text>
        </View>
        {item.myPosition && (
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Minha Pos.</Text>
            <Text style={[styles.infoValue, styles.positionValue]}>#{item.myPosition}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meus Bolões</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['participados', 'criados'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab === 'participados' ? 'Participados' : 'Criados'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🏆</Text>
            <Text style={styles.emptyText}>Nenhum bolão ainda</Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.createBtn}
          onPress={() => Alert.alert('Em breve', 'Criação de bolão privado em desenvolvimento!')}
        >
          <Text style={styles.createBtnText}>+ Criar Novo Bolão</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgBlack },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.md,
  },
  title: { fontSize: 24, fontWeight: '800', color: Colors.textWhite },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.md,
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.borderGray,
  },
  tabActive: {
    backgroundColor: Colors.neonGreenSoft,
    borderColor: Colors.borderGreen,
  },
  tabText: { fontSize: 14, fontWeight: '600', color: Colors.textGray },
  tabTextActive: { color: Colors.neonGreen },
  list: { padding: Spacing.lg, gap: Spacing.md, paddingBottom: 100 },
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderGray,
    gap: Spacing.md,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardName: { fontSize: 16, fontWeight: '700', color: Colors.textWhite, flex: 1 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  statusActive: { backgroundColor: Colors.neonGreenSoft, borderColor: Colors.borderGreen },
  statusFinished: { backgroundColor: Colors.bgCardAlt, borderColor: Colors.borderGray },
  statusText: { fontSize: 11, fontWeight: '700' },
  statusTextActive: { color: Colors.neonGreen },
  statusTextFinished: { color: Colors.textGray },
  cardInfo: { flexDirection: 'row', gap: Spacing.md },
  infoItem: { flex: 1, gap: 2 },
  infoLabel: { fontSize: 11, color: Colors.textDark },
  infoValue: { fontSize: 14, color: Colors.textWhite, fontWeight: '700' },
  positionValue: { color: Colors.neonGreen },
  empty: { alignItems: 'center', paddingTop: 60, gap: Spacing.md },
  emptyIcon: { fontSize: 48 },
  emptyText: { fontSize: 15, color: Colors.textGray },
  footer: { padding: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.borderGray },
  createBtn: {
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
  createBtnText: { color: Colors.bgBlack, fontSize: 16, fontWeight: '800' },
});

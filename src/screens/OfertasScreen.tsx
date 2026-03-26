import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert, Linking,
} from 'react-native';
import { Colors, Spacing, Radius } from '../theme';

const otherOffers = [
  { id: '1', title: 'Bônus de Recarga', desc: '50% de bônus no próximo depósito', tag: '+50%' },
  { id: '2', title: 'Free Bet', desc: 'R$ 20 grátis para apostar hoje', tag: 'Grátis' },
  { id: '3', title: 'Cashback Semanal', desc: 'Recupere 10% do que você perdeu', tag: '10%' },
];

export default function OfertasScreen() {
  const handleDeposit = () => {
    Alert.alert(
      'Depositar Agora',
      'Você será redirecionado para a casa parceira para realizar seu primeiro depósito e desbloquear o bônus.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Continuar', onPress: () => Alert.alert('WebView', 'Tela de depósito será aberta aqui.') },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Ofertas Exclusivas</Text>
        <Text style={styles.subtitle}>Deposite e ganhe bônus especiais</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Banner Principal FTD */}
        <View style={styles.mainBanner}>
          <View style={styles.bannerBadge}>
            <Text style={styles.bannerBadgeText}>⭐ OFERTA ESPECIAL</Text>
          </View>
          <Text style={styles.bannerTitle}>Bolão VIP</Text>
          <Text style={styles.bannerPrize}>R$ 50.000</Text>
          <Text style={styles.bannerDesc}>
            Faça seu primeiro depósito e entre automaticamente no Bolão VIP com prêmios exclusivos!
          </Text>
          <View style={styles.benefitsList}>
            {['✓ Acesso ao Bolão VIP', '✓ Bônus de 100% no 1° depósito', '✓ Palpites com pontos dobrados'].map((b) => (
              <Text key={b} style={styles.benefit}>{b}</Text>
            ))}
          </View>
          <TouchableOpacity style={styles.depositBtn} onPress={handleDeposit}>
            <Text style={styles.depositBtnText}>💰 Depositar Agora</Text>
          </TouchableOpacity>
          <Text style={styles.bannerFooter}>Depósito mínimo: R$ 20 • Oferta por tempo limitado</Text>
        </View>

        {/* Outras Ofertas */}
        <Text style={styles.sectionTitle}>Mais Ofertas</Text>
        {otherOffers.map((offer) => (
          <TouchableOpacity key={offer.id} style={styles.offerCard} onPress={handleDeposit}>
            <View style={styles.offerTag}>
              <Text style={styles.offerTagText}>{offer.tag}</Text>
            </View>
            <View style={styles.offerInfo}>
              <Text style={styles.offerTitle}>{offer.title}</Text>
              <Text style={styles.offerDesc}>{offer.desc}</Text>
            </View>
            <Text style={styles.offerArrow}>›</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.disclaimer}>
          * Ofertas sujeitas a termos e condições da casa parceira. Jogue com responsabilidade.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgBlack },
  header: { paddingHorizontal: Spacing.lg, paddingTop: 56, paddingBottom: Spacing.md },
  title: { fontSize: 24, fontWeight: '800', color: Colors.textWhite },
  subtitle: { fontSize: 14, color: Colors.textGray, marginTop: 2 },
  scroll: { padding: Spacing.lg, gap: Spacing.lg, paddingBottom: 100 },
  mainBanner: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    borderWidth: 1.5,
    borderColor: Colors.neonYellow + '60',
    alignItems: 'center',
    gap: Spacing.sm,
    shadowColor: Colors.neonYellow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
  bannerBadge: {
    backgroundColor: Colors.neonYellowSoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.neonYellow + '60',
  },
  bannerBadgeText: { color: Colors.neonYellow, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: Colors.textWhite },
  bannerPrize: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.neonYellow,
    textShadowColor: Colors.neonYellow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  bannerDesc: { fontSize: 14, color: Colors.textGray, textAlign: 'center', lineHeight: 20 },
  benefitsList: { alignSelf: 'stretch', gap: 4 },
  benefit: { fontSize: 13, color: Colors.neonGreen, fontWeight: '600' },
  depositBtn: {
    width: '100%',
    height: 56,
    backgroundColor: Colors.neonGreen,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 16,
    elevation: 10,
  },
  depositBtnText: { color: Colors.bgBlack, fontSize: 17, fontWeight: '900', letterSpacing: 0.5 },
  bannerFooter: { fontSize: 11, color: Colors.textDark, textAlign: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.textWhite },
  offerCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderGray,
    gap: Spacing.md,
  },
  offerTag: {
    backgroundColor: Colors.neonGreenSoft,
    borderRadius: Radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    minWidth: 48,
    alignItems: 'center',
  },
  offerTagText: { color: Colors.neonGreen, fontSize: 13, fontWeight: '800' },
  offerInfo: { flex: 1, gap: 2 },
  offerTitle: { fontSize: 15, fontWeight: '700', color: Colors.textWhite },
  offerDesc: { fontSize: 12, color: Colors.textGray },
  offerArrow: { fontSize: 22, color: Colors.textDark },
  disclaimer: { fontSize: 11, color: Colors.textDark, textAlign: 'center', lineHeight: 16 },
});

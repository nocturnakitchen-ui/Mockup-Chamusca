import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { COLORS, SHADOW, RADIUS } from '../constants/theme';
import { myGames } from '../data/fakeData';

const STATUS_CONFIG = {
  Jugado:    { bg: '#DCFCE7', text: '#15803D' },
  Reservado: { bg: '#DBEAFE', text: '#1D4ED8' },
  Cancelado: { bg: '#FEE2E2', text: '#B91C1C' },
};

function Stars({ count }) {
  return (
    <Text style={{ fontSize: 13, letterSpacing: 1 }}>
      {Array.from({ length: 5 }, (_, i) => i < count ? '⭐' : '☆').join('')}
    </Text>
  );
}

export default function MyGamesScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Juegos</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryRow}>
          {[['12', 'Jugados'], ['1', 'Próximo'], ['Q540', 'Total']].map(([v, l]) => (
            <View key={l} style={styles.summaryCard}>
              <Text style={styles.summaryVal}>{v}</Text>
              <Text style={styles.summaryLabel}>{l}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Historial</Text>
          {myGames.map(game => {
            const cfg = STATUS_CONFIG[game.status];
            return (
              <TouchableOpacity
                key={game.id}
                style={styles.gameCard}
                onPress={() => navigation.navigate('GameDetail')}
                activeOpacity={0.75}
              >
                <View style={styles.gameCardLeft}>
                  <View style={styles.gameIcon}>
                    <Text style={{ fontSize: 24 }}>⚽</Text>
                  </View>
                </View>
                <View style={styles.gameCardBody}>
                  <Text style={styles.gameName}>{game.campName}</Text>
                  <Text style={styles.gameDate}>{game.date}</Text>
                  {game.rating && <Stars count={game.rating} />}
                </View>
                <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                  <Text style={[styles.statusText, { color: cfg.text }]}>{game.status}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20,
  },
  headerTitle: { fontSize: 22, fontWeight: '700', color: COLORS.white },
  scrollContent: { paddingBottom: 24 },

  summaryRow: { flexDirection: 'row', gap: 10, margin: 16 },
  summaryCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.md,
    padding: 14, alignItems: 'center', ...SHADOW.sm,
    borderWidth: 1, borderColor: COLORS.border,
  },
  summaryVal: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  summaryLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 4 },

  section: { marginHorizontal: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text, marginBottom: 14 },

  gameCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 14, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center',
    ...SHADOW.sm, borderWidth: 1, borderColor: COLORS.border,
  },
  gameCardLeft: { marginRight: 12 },
  gameIcon: {
    width: 48, height: 48, borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center', alignItems: 'center',
  },
  gameCardBody: { flex: 1, gap: 4 },
  gameName: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  gameDate: { fontSize: 12, color: COLORS.textSecondary },
  statusBadge: {
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20,
  },
  statusText: { fontSize: 11, fontWeight: '700' },
});

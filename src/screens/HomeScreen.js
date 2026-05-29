import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { COLORS, SHADOW, RADIUS } from '../constants/theme';
import { currentUser, nearbyGames } from '../data/fakeData';

function SlotDot({ taken, total }) {
  const left = total - taken;
  const color = left <= 1 ? COLORS.danger : left <= 3 ? COLORS.warning : COLORS.success;
  return <View style={[styles.dot, { backgroundColor: color }]} />;
}

function GameCard({ game, onPress }) {
  const slotsLeft = game.totalSlots - game.takenSlots;
  const barColor = slotsLeft <= 1 ? COLORS.danger : slotsLeft <= 3 ? COLORS.warning : COLORS.success;
  const fillPct = Math.round((game.takenSlots / game.totalSlots) * 100);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.cardRow}>
        <View style={styles.campIconWrap}>
          <Text style={styles.campIconEmoji}>⚽</Text>
        </View>

        <View style={styles.cardBody}>
          <Text style={styles.campName} numberOfLines={1}>{game.campName}</Text>
          <Text style={styles.campLocation} numberOfLines={1}>{game.neighborhood}</Text>
          <Text style={styles.gameTime}>{game.time}</Text>

          <View style={styles.slotRow}>
            <SlotDot taken={game.takenSlots} total={game.totalSlots} />
            <Text style={styles.slotText}>{game.takenSlots}/{game.totalSlots} lugares</Text>
          </View>

          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${fillPct}%`, backgroundColor: barColor }]} />
          </View>
        </View>

        <View style={styles.cardMeta}>
          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>Q{game.price}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hola, {currentUser.name} 👋</Text>
          <Text style={styles.subGreeting}>¿Listo para jugar hoy?</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{currentUser.initials}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Buscar campo o colonia...</Text>
        </View>

        <View style={styles.filterRow}>
          {['Todos', 'Esta noche', 'Mañana', 'Fin de semana'].map((f, i) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterChip, i === 0 && styles.filterChipActive]}
            >
              <Text style={[styles.filterText, i === 0 && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Juegos cerca de ti</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Explorar')}>
              <Text style={styles.seeAll}>Ver todos</Text>
            </TouchableOpacity>
          </View>

          {nearbyGames.map(game => (
            <GameCard
              key={game.id}
              game={game}
              onPress={() => navigation.navigate('GameDetail', { gameId: game.id })}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tu actividad</Text>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNum}>12</Text>
              <Text style={styles.statLabel}>Jugados</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNum}>3</Text>
              <Text style={styles.statLabel}>Esta semana</Text>
            </View>
            <View style={[styles.statCard, styles.statCardDark]}>
              <Text style={[styles.statNum, { color: COLORS.accent }]}>⭐ 4.8</Text>
              <Text style={[styles.statLabel, { color: 'rgba(255,255,255,0.65)' }]}>Calificación</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },

  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { fontSize: 22, fontWeight: '700', color: COLORS.white },
  subGreeting: { fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.accent,
    justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 16, fontWeight: '800', color: COLORS.white },

  scrollContent: { paddingBottom: 28 },

  searchBar: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW.md,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchPlaceholder: { color: COLORS.textMuted, fontSize: 14 },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 14,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  filterTextActive: { color: COLORS.white },

  section: { marginHorizontal: 16, marginTop: 20 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  seeAll: { fontSize: 13, color: COLORS.accent, fontWeight: '600' },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: 14,
    marginBottom: 12,
    ...SHADOW.md,
  },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start' },
  campIconWrap: {
    width: 54, height: 54, borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  campIconEmoji: { fontSize: 28 },
  cardBody: { flex: 1, marginRight: 8 },
  campName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  campLocation: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  gameTime: { fontSize: 12, color: COLORS.textMuted, marginTop: 4, fontWeight: '500' },
  slotRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  slotText: { fontSize: 12, color: COLORS.textSecondary },
  progressBg: {
    marginTop: 8, height: 4, borderRadius: 2,
    backgroundColor: COLORS.border, overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 2 },
  cardMeta: { alignItems: 'center', gap: 6 },
  priceBadge: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 8, paddingVertical: 5,
    borderRadius: RADIUS.sm,
  },
  priceText: { fontSize: 13, fontWeight: '800', color: COLORS.primary },
  chevron: { fontSize: 22, color: COLORS.textMuted, fontWeight: '300' },

  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1, backgroundColor: COLORS.white,
    borderRadius: RADIUS.md, padding: 14, alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
    ...SHADOW.sm,
  },
  statCardDark: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  statNum: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 4, textAlign: 'center' },
});

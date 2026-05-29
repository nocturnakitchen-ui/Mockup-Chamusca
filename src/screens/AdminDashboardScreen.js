import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { COLORS, SHADOW, RADIUS } from '../constants/theme';
import { adminStats, adminGames } from '../data/fakeData';

const STATUS_CONFIG = {
  Confirmado: { bg: '#DCFCE7', text: '#15803D', dot: '#22C55E' },
  Abierto:    { bg: '#FEF3C7', text: '#B45309', dot: '#F59E0B' },
  Cancelado:  { bg: '#FEE2E2', text: '#B91C1C', dot: '#EF4444' },
};

function StatCard({ value, label, prefix, suffix, highlight }) {
  return (
    <View style={[styles.statCard, highlight && styles.statCardHighlight]}>
      <Text style={[styles.statValue, highlight && styles.statValueHighlight]}>
        {prefix}{value}{suffix}
      </Text>
      <Text style={[styles.statLabel, highlight && styles.statLabelHighlight]}>{label}</Text>
    </View>
  );
}

function GameRow({ game }) {
  const cfg = STATUS_CONFIG[game.status] || STATUS_CONFIG.Abierto;
  const filledPct = game.occupancy;
  const barColor = filledPct === 100 ? COLORS.success : filledPct >= 70 ? COLORS.accent : COLORS.warning;

  return (
    <View style={styles.gameRow}>
      <View style={styles.gameRowTop}>
        <View style={styles.gameTimeWrap}>
          <Text style={styles.gameTime}>{game.time}</Text>
          <Text style={styles.gameCamp}>{game.camp}</Text>
        </View>

        <View style={styles.gameRowMeta}>
          <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
            <View style={[styles.statusDot, { backgroundColor: cfg.dot }]} />
            <Text style={[styles.statusText, { color: cfg.text }]}>{game.status}</Text>
          </View>
          <Text style={styles.gameSlots}>{game.takenSlots}/{game.totalSlots}</Text>
        </View>
      </View>

      <View style={styles.occupancyRow}>
        <View style={styles.barBg}>
          <View style={[styles.barFill, { width: `${filledPct}%`, backgroundColor: barColor }]} />
        </View>
        <Text style={styles.occupancyPct}>{filledPct}%</Text>
      </View>

      <View style={styles.gameRowFooter}>
        <Text style={styles.gameRevenue}>💰 Q{game.revenue}</Text>
        <TouchableOpacity style={styles.manageBtn}>
          <Text style={styles.manageBtnText}>Gestionar →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function AdminDashboardScreen() {
  const [activeTab, setActiveTab] = useState('hoy');
  const tabs = ['hoy', 'semana', 'mes'];

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Panel de Admin</Text>
          <Text style={styles.headerSub}>Hoy, 29 de mayo de 2026</Text>
        </View>
        <View style={styles.adminAvatar}>
          <Text style={styles.adminAvatarText}>AD</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Period tabs */}
        <View style={styles.tabRow}>
          {tabs.map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, activeTab === t && styles.tabActive]}
              onPress={() => setActiveTab(t)}
            >
              <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>
                {t === 'hoy' ? 'Hoy' : t === 'semana' ? 'Semana' : 'Mes'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumen de hoy</Text>
          <View style={styles.statsRow}>
            <StatCard value={adminStats.totalGames} label="Juegos" suffix="" />
            <StatCard value={adminStats.totalBookings} label="Reservas" suffix="" />
            <StatCard value={`${adminStats.revenue.toLocaleString()}`} label="Ingresos" prefix="Q" highlight />
          </View>
        </View>

        {/* Occupancy overview */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewTitle}>Ocupación global</Text>
          <View style={styles.overviewRow}>
            <View style={styles.overviewBigNum}>
              <Text style={styles.overviewPct}>80%</Text>
              <Text style={styles.overviewSub}>promedio hoy</Text>
            </View>
            <View style={styles.overviewBarCol}>
              {['Cancha A (mañana)', 'Cancha B (mediodía)', 'Cancha A (noche)'].map((label, i) => {
                const pcts = [100, 80, 60];
                return (
                  <View key={i} style={styles.miniBarRow}>
                    <Text style={styles.miniBarLabel} numberOfLines={1}>{label}</Text>
                    <View style={styles.miniBarBg}>
                      <View style={[styles.miniBarFill, { width: `${pcts[i]}%` }]} />
                    </View>
                    <Text style={styles.miniBarPct}>{pcts[i]}%</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Today's games */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Juegos de hoy</Text>
            <TouchableOpacity style={styles.addBtn}>
              <Text style={styles.addBtnText}>+ Nuevo</Text>
            </TouchableOpacity>
          </View>

          {adminGames.map(game => (
            <GameRow key={game.id} game={game} />
          ))}
        </View>

        {/* Quick actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acciones rápidas</Text>
          <View style={styles.actionGrid}>
            {[
              { emoji: '📢', label: 'Notificar\njugadores' },
              { emoji: '⏰', label: 'Reagendar\njuego' },
              { emoji: '💳', label: 'Historial\nde pagos' },
              { emoji: '📊', label: 'Reportes\ncompletos' },
            ].map((a, i) => (
              <TouchableOpacity key={i} style={styles.actionCard} activeOpacity={0.75}>
                <Text style={styles.actionEmoji}>{a.emoji}</Text>
                <Text style={styles.actionLabel}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },

  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  headerTitle: { fontSize: 22, fontWeight: '700', color: COLORS.white },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
  adminAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 2, borderColor: COLORS.accent,
    justifyContent: 'center', alignItems: 'center',
  },
  adminAvatarText: { fontSize: 14, fontWeight: '800', color: COLORS.white },

  scrollContent: { paddingBottom: 24 },

  tabRow: {
    flexDirection: 'row', backgroundColor: COLORS.white,
    marginHorizontal: 16, marginTop: 16,
    borderRadius: RADIUS.lg, padding: 4,
    ...SHADOW.sm,
  },
  tab: {
    flex: 1, paddingVertical: 8, borderRadius: RADIUS.md,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.white },

  section: { marginHorizontal: 16, marginTop: 20 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 14,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text, marginBottom: 14 },

  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1, backgroundColor: COLORS.white,
    borderRadius: RADIUS.md, padding: 14, alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border, ...SHADOW.sm,
  },
  statCardHighlight: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  statValue: { fontSize: 22, fontWeight: '800', color: COLORS.primary },
  statValueHighlight: { color: COLORS.accent },
  statLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 4, textAlign: 'center' },
  statLabelHighlight: { color: 'rgba(255,255,255,0.65)' },

  overviewCard: {
    marginHorizontal: 16, marginTop: 16,
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 16, ...SHADOW.sm,
    borderWidth: 1, borderColor: COLORS.border,
  },
  overviewTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 14 },
  overviewRow: { flexDirection: 'row', gap: 16 },
  overviewBigNum: { alignItems: 'center', justifyContent: 'center', width: 70 },
  overviewPct: { fontSize: 30, fontWeight: '800', color: COLORS.accent },
  overviewSub: { fontSize: 10, color: COLORS.textSecondary, textAlign: 'center' },
  overviewBarCol: { flex: 1, gap: 10 },
  miniBarRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  miniBarLabel: { fontSize: 10, color: COLORS.textSecondary, width: 80 },
  miniBarBg: { flex: 1, height: 6, borderRadius: 3, backgroundColor: COLORS.border },
  miniBarFill: { height: '100%', borderRadius: 3, backgroundColor: COLORS.accent },
  miniBarPct: { fontSize: 10, color: COLORS.textSecondary, width: 28, textAlign: 'right' },

  gameRow: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 14, marginBottom: 12,
    ...SHADOW.sm, borderWidth: 1, borderColor: COLORS.border,
  },
  gameRowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  gameTimeWrap: {},
  gameTime: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  gameCamp: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  gameRowMeta: { alignItems: 'flex-end', gap: 6 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
  },
  statusDot: { width: 7, height: 7, borderRadius: 3.5 },
  statusText: { fontSize: 11, fontWeight: '700' },
  gameSlots: { fontSize: 12, color: COLORS.textSecondary },

  occupancyRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  barBg: { flex: 1, height: 8, borderRadius: 4, backgroundColor: COLORS.border, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  occupancyPct: { fontSize: 12, fontWeight: '700', color: COLORS.text, width: 36, textAlign: 'right' },

  gameRowFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  gameRevenue: { fontSize: 13, fontWeight: '600', color: COLORS.text },
  manageBtn: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: RADIUS.sm,
  },
  manageBtnText: { fontSize: 12, fontWeight: '700', color: COLORS.primary },

  addBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.sm,
  },
  addBtnText: { fontSize: 12, fontWeight: '700', color: COLORS.white },

  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  actionCard: {
    width: '47.5%', backgroundColor: COLORS.white,
    borderRadius: RADIUS.md, padding: 16, alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border, ...SHADOW.sm,
  },
  actionEmoji: { fontSize: 28, marginBottom: 8 },
  actionLabel: { fontSize: 12, fontWeight: '600', color: COLORS.text, textAlign: 'center' },
});

import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { COLORS, SHADOW, RADIUS } from '../constants/theme';
import { currentUser } from '../data/fakeData';

const menuItems = [
  { emoji: '👤', label: 'Editar perfil', sub: 'Foto, nombre, teléfono' },
  { emoji: '🔔', label: 'Notificaciones', sub: 'Recordatorios de juegos' },
  { emoji: '💳', label: 'Métodos de pago', sub: 'Tarjetas y QR guardados' },
  { emoji: '⭐', label: 'Mis reseñas', sub: '12 reseñas escritas' },
  { emoji: '🤝', label: 'Invitar amigos', sub: 'Gana Q10 por referido' },
  { emoji: '❓', label: 'Ayuda y soporte', sub: 'Centro de ayuda' },
  { emoji: '🔒', label: 'Privacidad', sub: 'Datos y seguridad' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Perfil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.bigAvatar}>
            <Text style={styles.bigAvatarText}>{currentUser.initials}</Text>
          </View>
          <Text style={styles.userName}>{currentUser.name} {currentUser.lastName}</Text>
          <Text style={styles.userPhone}>{currentUser.phone}</Text>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>🏆 Jugador Frecuente</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[['12', 'Juegos'], ['⭐ 4.8', 'Rating'], ['Q540', 'Gastado']].map(([v, l]) => (
            <View key={l} style={styles.statCard}>
              <Text style={styles.statVal}>{v}</Text>
              <Text style={styles.statLabel}>{l}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        <View style={styles.menuCard}>
          {menuItems.map((item, i) => (
            <React.Fragment key={item.label}>
              <TouchableOpacity style={styles.menuItem} activeOpacity={0.6}>
                <View style={styles.menuIcon}>
                  <Text style={{ fontSize: 20 }}>{item.emoji}</Text>
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Text style={styles.menuSub}>{item.sub}</Text>
                </View>
                <Text style={styles.menuChevron}>›</Text>
              </TouchableOpacity>
              {i < menuItems.length - 1 && <View style={styles.menuDivider} />}
            </React.Fragment>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Chamusca v1.0.0 · Guatemala 🇬🇹</Text>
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
  scrollContent: { paddingBottom: 32 },

  profileCard: {
    backgroundColor: COLORS.primary, alignItems: 'center',
    paddingTop: 30, paddingBottom: 30,
  },
  bigAvatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: COLORS.accent,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 12, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)',
  },
  bigAvatarText: { fontSize: 28, fontWeight: '800', color: COLORS.white },
  userName: { fontSize: 20, fontWeight: '800', color: COLORS.white },
  userPhone: { fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 4 },
  levelBadge: {
    marginTop: 12, backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20,
  },
  levelText: { fontSize: 12, color: COLORS.white, fontWeight: '700' },

  statsRow: {
    flexDirection: 'row', gap: 10,
    marginHorizontal: 16, marginTop: 16,
  },
  statCard: {
    flex: 1, backgroundColor: COLORS.white,
    borderRadius: RADIUS.md, padding: 14, alignItems: 'center',
    ...SHADOW.sm, borderWidth: 1, borderColor: COLORS.border,
  },
  statVal: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 4 },

  menuCard: {
    marginHorizontal: 16, marginTop: 16,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg, ...SHADOW.sm,
    borderWidth: 1, borderColor: COLORS.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  menuIcon: {
    width: 38, height: 38, borderRadius: RADIUS.sm,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  menuText: { flex: 1 },
  menuLabel: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  menuSub: { fontSize: 11, color: COLORS.textSecondary, marginTop: 1 },
  menuChevron: { fontSize: 22, color: COLORS.textMuted },
  menuDivider: { height: 1, backgroundColor: COLORS.border, marginLeft: 66 },

  logoutBtn: {
    marginHorizontal: 16, marginTop: 20,
    borderWidth: 1.5, borderColor: COLORS.danger,
    borderRadius: RADIUS.lg, padding: 14, alignItems: 'center',
  },
  logoutText: { fontSize: 14, fontWeight: '700', color: COLORS.danger },

  version: { textAlign: 'center', fontSize: 11, color: COLORS.textMuted, marginTop: 20 },
});

import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, Modal, Dimensions, Pressable,
} from 'react-native';
import { COLORS, SHADOW, RADIUS } from '../constants/theme';
import { gameDetail, currentUser } from '../data/fakeData';

const { width } = Dimensions.get('window');
const TOTAL_SLOTS = 10;

function PlayerAvatar({ player }) {
  return (
    <View style={[styles.avatar, { backgroundColor: player.color }]}>
      <Text style={styles.avatarText}>{player.initials}</Text>
    </View>
  );
}

function EmptySlot() {
  return (
    <View style={styles.emptySlot}>
      <Text style={styles.emptySlotText}>+</Text>
    </View>
  );
}

function PaymentModal({ visible, onClose }) {
  const [paid, setPaid] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(0);

  const methods = [
    { emoji: '💳', label: 'Tarjeta' },
    { emoji: '📱', label: 'QR/Zelle' },
    { emoji: '💵', label: 'Efectivo' },
  ];

  function handlePay() {
    setPaid(true);
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />

        {paid ? (
          <View style={styles.successContainer}>
            <View style={styles.successIcon}>
              <Text style={{ fontSize: 48 }}>✅</Text>
            </View>
            <Text style={styles.successTitle}>¡Reserva confirmada!</Text>
            <Text style={styles.successSub}>Eres jugador #8 en Estadio La Pedrera</Text>
            <Text style={styles.successSub2}>Sábado 31 Mayo · 7:00 PM</Text>
            <View style={styles.successAmountRow}>
              <Text style={styles.successAmountLabel}>Pagado</Text>
              <Text style={styles.successAmount}>Q45.00</Text>
            </View>
            <TouchableOpacity style={styles.doneBtn} onPress={() => { onClose(); setPaid(false); }}>
              <Text style={styles.doneBtnText}>¡Listo!</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.sheetTitle}>Confirmar reserva</Text>

            <View style={styles.sheetGameCard}>
              <Text style={styles.sheetCampEmoji}>⚽</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.sheetCampName}>{gameDetail.campName}</Text>
                <Text style={styles.sheetCampDetail}>📅 {gameDetail.date} · {gameDetail.time}</Text>
                <Text style={styles.sheetCampDetail}>👤 {currentUser.name} {currentUser.lastName}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sheetSectionLabel}>Método de pago</Text>
            <View style={styles.payMethodRow}>
              {methods.map((m, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.payMethod, selectedMethod === i && styles.payMethodActive]}
                  onPress={() => setSelectedMethod(i)}
                >
                  <Text style={styles.payMethodEmoji}>{m.emoji}</Text>
                  <Text style={[styles.payMethodLabel, selectedMethod === i && styles.payMethodLabelActive]}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total a pagar</Text>
              <Text style={styles.totalAmount}>Q{gameDetail.price}.00</Text>
            </View>

            <View style={styles.secureRow}>
              <Text style={styles.secureText}>🔒 Pago seguro · Cancela hasta 2h antes</Text>
            </View>

            <TouchableOpacity style={styles.payBtn} onPress={handlePay} activeOpacity={0.85}>
              <Text style={styles.payBtnText}>Pagar Q{gameDetail.price}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelLink} onPress={onClose}>
              <Text style={styles.cancelLinkText}>Cancelar</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </Modal>
  );
}

export default function GameDetailScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const emptyCount = TOTAL_SLOTS - gameDetail.players.length;
  const slotsFilled = gameDetail.players.length;

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Hero header */}
      <View style={styles.hero}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.heroOverlay}>
          <Text style={styles.heroEmoji}>🏟️</Text>
        </View>
        <View style={styles.heroContent}>
          <View style={styles.sportBadge}>
            <Text style={styles.sportBadgeText}>⚽ {gameDetail.sport}</Text>
          </View>
          <Text style={styles.heroTitle}>{gameDetail.campName}</Text>
          <Text style={styles.heroLocation}>📍 {gameDetail.location}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Date/time card */}
        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>📅</Text>
            <View>
              <Text style={styles.infoLabel}>Fecha y hora</Text>
              <Text style={styles.infoValue}>{gameDetail.date} · {gameDetail.time}</Text>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>📍</Text>
            <View>
              <Text style={styles.infoLabel}>Cancha</Text>
              <Text style={styles.infoValue}>{gameDetail.campName}</Text>
            </View>
          </View>
        </View>

        {/* Players section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Jugadores</Text>
            <View style={styles.slotCountBadge}>
              <Text style={styles.slotCountText}>{slotsFilled}/{TOTAL_SLOTS}</Text>
            </View>
          </View>

          <View style={styles.avatarGrid}>
            {gameDetail.players.map((p, i) => (
              <PlayerAvatar key={i} player={p} />
            ))}
            {Array.from({ length: emptyCount }).map((_, i) => (
              <EmptySlot key={`empty-${i}`} />
            ))}
          </View>

          <View style={styles.playersLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.accent }]} />
              <Text style={styles.legendText}>{slotsFilled} confirmados</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.border }]} />
              <Text style={styles.legendText}>{emptyCount} lugares libres</Text>
            </View>
          </View>
        </View>

        {/* Price + waitlist */}
        <View style={styles.priceCard}>
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceLabel}>Precio por jugador</Text>
              <Text style={styles.priceSub}>Incluye cancha + árbitro</Text>
            </View>
            <Text style={styles.priceAmount}>Q{gameDetail.price}</Text>
          </View>
          {gameDetail.waitlist > 0 && (
            <View style={styles.waitlistBanner}>
              <Text style={styles.waitlistText}>
                ⏳ {gameDetail.waitlist} personas en lista de espera
              </Text>
            </View>
          )}
        </View>

        {/* Rules / info */}
        <View style={styles.rulesCard}>
          <Text style={styles.rulesTitle}>Información del juego</Text>
          {[
            '🕐 Llegar 10 min antes',
            '👟 Tenis o tacos permitidos',
            '🚿 Vestidores disponibles',
            '🅿️ Parqueo gratuito',
          ].map((r, i) => (
            <Text key={i} style={styles.rulesItem}>{r}</Text>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.ctaBar}>
        {gameDetail.waitlist > 0 && (
          <Text style={styles.ctaWaitlist}>2 en lista de espera</Text>
        )}
        <TouchableOpacity
          style={styles.joinBtn}
          activeOpacity={0.85}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.joinBtnText}>Unirme al juego</Text>
        </TouchableOpacity>
      </View>

      <PaymentModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },

  hero: {
    height: 220, backgroundColor: COLORS.primary,
    justifyContent: 'flex-end', overflow: 'hidden',
  },
  heroOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center', alignItems: 'center',
  },
  heroEmoji: { fontSize: 80, opacity: 0.25 },
  backBtn: {
    position: 'absolute', top: 14, left: 16, zIndex: 10,
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center', alignItems: 'center',
  },
  backArrow: { fontSize: 20, color: COLORS.white, fontWeight: '700', marginTop: -2 },
  heroContent: { padding: 20, paddingBottom: 24 },
  sportBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 20, marginBottom: 8,
  },
  sportBadgeText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  heroTitle: { fontSize: 24, fontWeight: '800', color: COLORS.white, marginBottom: 4 },
  heroLocation: { fontSize: 13, color: 'rgba(255,255,255,0.75)' },

  scrollContent: { paddingBottom: 20 },

  infoCard: {
    marginHorizontal: 16, marginTop: -20,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg, padding: 16,
    ...SHADOW.md,
  },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  infoIcon: { fontSize: 22 },
  infoLabel: { fontSize: 11, color: COLORS.textSecondary, fontWeight: '500' },
  infoValue: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginTop: 1 },
  infoDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 12 },

  section: { marginHorizontal: 16, marginTop: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  slotCountBadge: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 20,
  },
  slotCountText: { fontSize: 13, fontWeight: '700', color: COLORS.primary },

  avatarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  avatar: {
    width: 48, height: 48, borderRadius: 24,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: COLORS.white,
    ...SHADOW.sm,
  },
  avatarText: { fontSize: 14, fontWeight: '800', color: COLORS.white },
  emptySlot: {
    width: 48, height: 48, borderRadius: 24,
    borderWidth: 2, borderColor: COLORS.border,
    borderStyle: 'dashed',
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  emptySlotText: { fontSize: 20, color: COLORS.border, fontWeight: '300' },

  playersLegend: { flexDirection: 'row', gap: 20, marginTop: 14 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 12, color: COLORS.textSecondary },

  priceCard: {
    marginHorizontal: 16, marginTop: 20,
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 16, ...SHADOW.sm,
    borderWidth: 1, borderColor: COLORS.border,
  },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceLabel: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  priceSub: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  priceAmount: { fontSize: 28, fontWeight: '800', color: COLORS.primary },
  waitlistBanner: {
    marginTop: 12, backgroundColor: '#FEF3C7',
    padding: 10, borderRadius: RADIUS.sm,
  },
  waitlistText: { fontSize: 12, color: '#92400E', fontWeight: '600' },

  rulesCard: {
    marginHorizontal: 16, marginTop: 16,
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 16, ...SHADOW.sm,
    borderWidth: 1, borderColor: COLORS.border,
  },
  rulesTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 10 },
  rulesItem: { fontSize: 13, color: COLORS.textSecondary, paddingVertical: 4 },

  ctaBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24,
    borderTopWidth: 1, borderTopColor: COLORS.border,
    ...SHADOW.md,
  },
  ctaWaitlist: {
    fontSize: 12, color: COLORS.textSecondary,
    textAlign: 'center', marginBottom: 8,
  },
  joinBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.lg, padding: 17,
    alignItems: 'center',
  },
  joinBtnText: { fontSize: 16, fontWeight: '800', color: COLORS.white, letterSpacing: 0.3 },

  // Modal
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: COLORS.overlay,
  },
  sheet: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 24, paddingTop: 12, paddingBottom: 36,
  },
  sheetHandle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: COLORS.border,
    alignSelf: 'center', marginBottom: 20,
  },
  sheetTitle: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginBottom: 20 },

  sheetGameCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: COLORS.accentLight,
    borderRadius: RADIUS.md, padding: 14,
  },
  sheetCampEmoji: { fontSize: 32 },
  sheetCampName: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  sheetCampDetail: { fontSize: 12, color: COLORS.textSecondary, marginTop: 3 },

  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 18 },

  sheetSectionLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 12 },
  payMethodRow: { flexDirection: 'row', gap: 10 },
  payMethod: {
    flex: 1, alignItems: 'center', paddingVertical: 12,
    borderRadius: RADIUS.md, borderWidth: 1.5,
    borderColor: COLORS.border, backgroundColor: COLORS.background,
  },
  payMethodActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentLight },
  payMethodEmoji: { fontSize: 22, marginBottom: 4 },
  payMethodLabel: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary },
  payMethodLabelActive: { color: COLORS.primary },

  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  totalAmount: { fontSize: 26, fontWeight: '800', color: COLORS.primary },

  secureRow: { marginTop: 8 },
  secureText: { fontSize: 11, color: COLORS.textMuted, textAlign: 'center' },

  payBtn: {
    marginTop: 20, backgroundColor: COLORS.accent,
    borderRadius: RADIUS.lg, padding: 17,
    alignItems: 'center',
  },
  payBtnText: { fontSize: 16, fontWeight: '800', color: COLORS.white },

  cancelLink: { marginTop: 14, alignItems: 'center' },
  cancelLinkText: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '500' },

  // Success state
  successContainer: { alignItems: 'center', paddingVertical: 20 },
  successIcon: { marginBottom: 16 },
  successTitle: { fontSize: 24, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  successSub: { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 4 },
  successSub2: { fontSize: 13, color: COLORS.textMuted, marginBottom: 24 },
  successAmountRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    width: '100%', backgroundColor: COLORS.accentLight,
    borderRadius: RADIUS.md, padding: 14, marginBottom: 24,
  },
  successAmountLabel: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  successAmount: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  doneBtn: {
    width: '100%', backgroundColor: COLORS.accent,
    borderRadius: RADIUS.lg, padding: 17,
    alignItems: 'center',
  },
  doneBtnText: { fontSize: 16, fontWeight: '800', color: COLORS.white },
});

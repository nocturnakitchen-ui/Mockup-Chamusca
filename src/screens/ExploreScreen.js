import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar, Dimensions,
} from 'react-native';
import { COLORS, SHADOW, RADIUS } from '../constants/theme';
import { exploreCamps } from '../data/fakeData';

const { width } = Dimensions.get('window');

function FakeMap() {
  const mapHeight = 260;
  const roads = [
    { type: 'h', pos: 75 }, { type: 'h', pos: 145 }, { type: 'h', pos: 215 },
    { type: 'v', pos: 90 }, { type: 'v', pos: 190 }, { type: 'v', pos: 280 },
  ];
  const markers = [
    { top: 48, left: 60, color: '#22C55E', label: 'La Pedrera' },
    { top: 118, right: 60, color: '#F59E0B', label: 'Cayalá' },
    { top: 168, left: 200, color: '#EF4444', label: 'Miraflores' },
  ];

  return (
    <View style={{ width, height: mapHeight, backgroundColor: '#16532b', overflow: 'hidden' }}>
      {/* Background blocks */}
      <View style={{ position: 'absolute', top: 30, left: 20, width: 60, height: 40, backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 4 }} />
      <View style={{ position: 'absolute', top: 100, left: 105, width: 70, height: 30, backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 4 }} />
      <View style={{ position: 'absolute', top: 160, right: 30, width: 50, height: 50, backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 4 }} />
      <View style={{ position: 'absolute', top: 50, right: 80, width: 80, height: 45, backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 4 }} />

      {/* Road lines */}
      {roads.map((r, i) =>
        r.type === 'h' ? (
          <View key={i} style={{ position: 'absolute', top: r.pos, left: 0, right: 0, height: 5, backgroundColor: 'rgba(255,255,255,0.12)' }} />
        ) : (
          <View key={i} style={{ position: 'absolute', left: r.pos, top: 0, bottom: 0, width: 5, backgroundColor: 'rgba(255,255,255,0.12)' }} />
        )
      )}

      {/* Grid overlay */}
      {[30, 60, 90, 120, 150, 180, 210, 240].map(y => (
        <View key={`g${y}`} style={{ position: 'absolute', top: y, left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.04)' }} />
      ))}

      {/* Camp markers */}
      {markers.map((m, i) => (
        <View
          key={i}
          style={[
            styles.mapMarkerWrap,
            m.top !== undefined ? { top: m.top } : {},
            m.left !== undefined ? { left: m.left } : {},
            m.right !== undefined ? { right: m.right } : {},
          ]}
        >
          <View style={[styles.mapMarker, { backgroundColor: m.color }]}>
            <Text style={{ fontSize: 13 }}>⚽</Text>
          </View>
          <View style={[styles.mapPin, { borderTopColor: m.color }]} />
          <View style={[styles.mapLabel, { backgroundColor: m.color }]}>
            <Text style={styles.mapLabelText}>{m.label}</Text>
          </View>
        </View>
      ))}

      {/* City badge */}
      <View style={styles.cityBadge}>
        <Text style={styles.cityText}>📍 Guatemala City</Text>
      </View>

      {/* Scale bar */}
      <View style={styles.scaleBadge}>
        <View style={styles.scaleLine} />
        <Text style={styles.scaleText}>500 m</Text>
      </View>
    </View>
  );
}

function CampCard({ camp, onPress }) {
  return (
    <TouchableOpacity style={styles.campCard} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.campCardImage, { backgroundColor: camp.colorA }]}>
        <Text style={styles.campCardEmoji}>{camp.emoji}</Text>
        <View style={styles.campRatingBadge}>
          <Text style={styles.campRatingText}>⭐ {camp.rating}</Text>
        </View>
      </View>
      <View style={styles.campCardBody}>
        <Text style={styles.campCardName} numberOfLines={1}>{camp.name}</Text>
        <View style={styles.campCardRow}>
          <Text style={styles.campCardMeta}>📍 {camp.distance}</Text>
        </View>
        <View style={styles.campCardRow}>
          <Text style={styles.campCardMeta}>🕐 {camp.nextGame}</Text>
        </View>
        <View style={[styles.nextGameBadge]}>
          <Text style={styles.nextGameBadgeText}>Próximo juego</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function ExploreScreen({ navigation }) {
  const [selected, setSelected] = useState(null);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explorar</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterBtnText}>Filtros ⚙️</Text>
        </TouchableOpacity>
      </View>

      <FakeMap />

      <View style={styles.bottomSheet}>
        <View style={styles.bottomSheetHandle} />
        <View style={styles.bottomSheetHeader}>
          <Text style={styles.bottomSheetTitle}>Campos cerca de ti</Text>
          <Text style={styles.campCount}>{exploreCamps.length} campos</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.campScroll}
        >
          {exploreCamps.map(camp => (
            <CampCard
              key={camp.id}
              camp={camp}
              onPress={() => {
                setSelected(camp.id);
                navigation.navigate('GameDetail');
              }}
            />
          ))}
        </ScrollView>
      </View>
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
  headerTitle: { fontSize: 22, fontWeight: '700', color: COLORS.white },
  filterBtn: {
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)',
  },
  filterBtnText: { fontSize: 13, color: COLORS.white, fontWeight: '600' },

  mapMarkerWrap: { position: 'absolute', alignItems: 'center' },
  mapMarker: {
    width: 32, height: 32, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: COLORS.white,
  },
  mapPin: {
    width: 0, height: 0,
    borderLeftWidth: 5, borderRightWidth: 5, borderTopWidth: 7,
    borderLeftColor: 'transparent', borderRightColor: 'transparent',
  },
  mapLabel: {
    marginTop: 3, paddingHorizontal: 6, paddingVertical: 2,
    borderRadius: 6,
  },
  mapLabelText: { fontSize: 9, color: COLORS.white, fontWeight: '700' },

  cityBadge: {
    position: 'absolute', bottom: 12, left: 16,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 10,
  },
  cityText: { color: COLORS.white, fontSize: 11, fontWeight: '600' },

  scaleBadge: {
    position: 'absolute', bottom: 12, right: 16,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 5,
  },
  scaleLine: { width: 24, height: 2, backgroundColor: COLORS.white },
  scaleText: { color: COLORS.white, fontSize: 9 },

  bottomSheet: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    paddingTop: 10,
    ...SHADOW.md,
  },
  bottomSheetHandle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: COLORS.border,
    alignSelf: 'center', marginBottom: 12,
  },
  bottomSheetHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 16, marginBottom: 14,
  },
  bottomSheetTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  campCount: { fontSize: 13, color: COLORS.textSecondary },

  campScroll: { paddingHorizontal: 16, paddingBottom: 12, gap: 12 },

  campCard: {
    width: 172,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    ...SHADOW.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  campCardImage: {
    height: 110, justifyContent: 'center', alignItems: 'center',
    position: 'relative',
  },
  campCardEmoji: { fontSize: 36 },
  campRatingBadge: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8,
  },
  campRatingText: { fontSize: 11, color: COLORS.white, fontWeight: '700' },

  campCardBody: { padding: 12 },
  campCardName: { fontSize: 13, fontWeight: '700', color: COLORS.text, marginBottom: 6 },
  campCardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 3 },
  campCardMeta: { fontSize: 11, color: COLORS.textSecondary },
  nextGameBadge: {
    marginTop: 8, backgroundColor: COLORS.accentLight,
    alignSelf: 'flex-start',
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8,
  },
  nextGameBadgeText: { fontSize: 10, color: COLORS.primary, fontWeight: '700' },
});

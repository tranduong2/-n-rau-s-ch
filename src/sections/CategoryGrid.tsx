import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const categories = [
  { id: 'all', label: 'Tất cả', emoji: '🛒' },
  { id: 'leaf', label: 'Rau lá', emoji: '🥬' },
  { id: 'root', label: 'Củ', emoji: '🥕' },
  { id: 'fruit', label: 'Quả', emoji: '🍅' },
  { id: 'mushroom', label: 'Nấm', emoji: '🍄' },
];

export default function CategoryGrid({ onSelect }: { onSelect?: (id: string) => void }) {
  const [active, setActive] = useState('all');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh Mục Sản Phẩm</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.card, active === cat.id && styles.cardActive]}
            onPress={() => { setActive(cat.id); onSelect?.(cat.id); }}
          >
            <View style={[styles.iconBox, active === cat.id && styles.iconBoxActive]}>
              <Text style={styles.emoji}>{cat.emoji}</Text>
            </View>
            <Text style={[styles.label, active === cat.id && styles.labelActive]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#f1f8e9', paddingVertical: 22, paddingTop: 18 },
  title: { fontSize: 18, fontWeight: '700', color: '#1b5e20', textAlign: 'center', marginBottom: 16 },
  row: { paddingHorizontal: 16, gap: 12 },
  card: { alignItems: 'center', width: 76 },
  cardActive: {},
  iconBox: {
    width: 68, height: 68, borderRadius: 18,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: '#dcedc8',
    marginBottom: 6,
  },
  iconBoxActive: { backgroundColor: '#e8f5e9', borderColor: '#388e3c', borderWidth: 2 },
  emoji: { fontSize: 30 },
  label: { fontSize: 12, color: '#757575', fontWeight: '500' },
  labelActive: { color: '#2e7d32', fontWeight: '700' },
});
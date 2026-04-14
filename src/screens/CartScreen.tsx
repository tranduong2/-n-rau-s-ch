import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

type CartItem = { id: string; name: string; emoji: string; price: number; qty: number; unit: string };

const initItems: CartItem[] = [
  { id: '1', name: 'Cải bó xôi', emoji: '🥬', price: 25000, qty: 2, unit: 'Bó 300g' },
  { id: '2', name: 'Cà rốt', emoji: '🥕', price: 30000, qty: 1, unit: 'Kg' },
  { id: '3', name: 'Cà chua', emoji: '🍅', price: 35000, qty: 3, unit: 'Kg' },
];

export default function CartScreen() {
  const [items, setItems] = useState(initItems);

  const update = (id: string, delta: number) => {
    setItems(prev => prev.map(i => i.id === id
      ? { ...i, qty: Math.max(0, i.qty + delta) }
      : i
    ).filter(i => i.qty > 0));
  };

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giỏ hàng ({items.length})</Text>
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.unit}>{item.unit}</Text>
              <Text style={styles.price}>{(item.price * item.qty).toLocaleString('vi-VN')}đ</Text>
            </View>
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => update(item.id, -1)}>
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qty}>{item.qty}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => update(item.id, 1)}>
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tổng cộng:</Text>
          <Text style={styles.totalValue}>{total.toLocaleString('vi-VN')}đ</Text>
        </View>
        <TouchableOpacity style={styles.orderBtn}>
          <Text style={styles.orderBtnText}>Đặt hàng ngay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fbe7' },
  title: { fontSize: 18, fontWeight: '700', color: '#1b5e20', padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 14, gap: 12 },
  emoji: { fontSize: 40 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600', color: '#212121' },
  unit: { fontSize: 11, color: '#9e9e9e', marginTop: 2 },
  price: { fontSize: 14, fontWeight: '700', color: '#2e7d32', marginTop: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: {
    width: 30, height: 30, borderRadius: 15,
    borderWidth: 1, borderColor: '#388e3c',
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 16, color: '#388e3c', fontWeight: '700' },
  qty: { fontSize: 15, fontWeight: '600', color: '#212121', minWidth: 20, textAlign: 'center' },
  sep: { height: 1, backgroundColor: '#f1f8e9' },
  footer: { backgroundColor: '#fff', padding: 16, borderTopWidth: 1, borderTopColor: '#e8f5e9' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  totalLabel: { fontSize: 15, color: '#424242' },
  totalValue: { fontSize: 18, fontWeight: '700', color: '#2e7d32' },
  orderBtn: { backgroundColor: '#388e3c', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  orderBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
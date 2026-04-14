import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, FlatList, Animated, Image } from 'react-native';
import { products } from '@/data/products';

// ─── Mini card cho "Có thể bạn thích" ───────────────────────────────────────
function AnimatedCard({ item, index }: { item: typeof products[0]; index: number }) {
  const anim = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 400, delay: index * 80, useNativeDriver: true }).start();
  }, []);
  return (
    <Animated.View style={[styles.card, { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
      <View style={styles.cardBadge}><Text style={styles.cardBadgeText}>🔥 Sale</Text></View>
      <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
      <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.cardPrice}>{item.price}</Text>
      <Text style={styles.cardOldPrice}>{item.oldPrice}</Text>
      <TouchableOpacity style={styles.cardBtn}><Text style={styles.cardBtnText}>+ Giỏ hàng</Text></TouchableOpacity>
    </Animated.View>
  );
}

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function ProductDetail() {
  const [qty, setQty] = useState(1);
  const product = {
    name: 'Cà rốt', emoji: '🥕', price: 30000, oldPrice: 40000,
    unit: 'Kg', badge: '-25%',
    desc: 'Cà rốt tươi từ nông trại Đà Lạt, giàu vitamin A và chất xơ. Thu hoạch mỗi sáng, giao ngay trong ngày.',
    tags: ['Hữu cơ', 'Không thuốc trừ sâu', 'Đà Lạt'],
  };

  return (
    <ScrollView style={styles.container} nestedScrollEnabled>
      {/* ── Ảnh sản phẩm ── */}
      <View style={styles.imageBox}>
        <Text style={styles.emoji}>{product.emoji}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{product.badge}</Text>
        </View>
      </View>

      {/* ── Thông tin ── */}
      <View style={styles.body}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.unit}>Đơn vị: {product.unit}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{(product.price * qty).toLocaleString('vi-VN')}đ</Text>
          <Text style={styles.oldPrice}>{product.oldPrice.toLocaleString('vi-VN')}đ</Text>
        </View>
        <Text style={styles.desc}>{product.desc}</Text>
        <View style={styles.tags}>
          {product.tags.map(t => (
            <View key={t} style={styles.tag}>
              <Text style={styles.tagText}>✓ {t}</Text>
            </View>
          ))}
        </View>

        {/* ── Số lượng ── */}
        <View style={styles.qtyRow}>
          <Text style={styles.qtyLabel}>Số lượng:</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(q => Math.max(1, q - 1))}>
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(q => q + 1)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnText}>🛒 Thêm vào giỏ hàng</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyBtnText}>Mua ngay</Text>
        </TouchableOpacity>
      </View>

      {/* ── Có thể bạn thích ── */}
      <View style={styles.relatedHeader}>
        <Text style={styles.relatedTitle}>🛍️ Có thể bạn thích</Text>
        <Text style={styles.relatedSub}>Sản phẩm đang giảm giá hôm nay</Text>
      </View>

      <FlatList
        data={products}
        numColumns={4}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        scrollEnabled={false}
        renderItem={({ item, index }) => <AnimatedCard item={item} index={index} />}
      />
    </ScrollView>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fbe7' },

  // detail
  imageBox: { backgroundColor: '#fff', alignItems: 'center', paddingVertical: 30, position: 'relative' },
  emoji: { fontSize: 100 },
  badge: { position: 'absolute', top: 14, left: 14, backgroundColor: '#e53935', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  body: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16 },
  name: { fontSize: 22, fontWeight: '700', color: '#1b5e20', marginBottom: 4 },
  unit: { fontSize: 12, color: '#9e9e9e', marginBottom: 10 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  price: { fontSize: 22, fontWeight: '800', color: '#2e7d32' },
  oldPrice: { fontSize: 15, color: '#bdbdbd', textDecorationLine: 'line-through' },
  desc: { fontSize: 13, color: '#616161', lineHeight: 20, marginBottom: 14 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  tag: { backgroundColor: '#e8f5e9', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  tagText: { fontSize: 12, color: '#2e7d32' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  qtyLabel: { fontSize: 14, color: '#424242', flex: 1 },
  qtyBtn: { width: 34, height: 34, borderRadius: 17, borderWidth: 1.5, borderColor: '#388e3c', alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 18, color: '#388e3c', fontWeight: '700' },
  qty: { fontSize: 16, fontWeight: '600', minWidth: 28, textAlign: 'center' },
  addBtn: { borderWidth: 2, borderColor: '#388e3c', borderRadius: 10, paddingVertical: 13, alignItems: 'center', marginBottom: 10 },
  addBtnText: { color: '#388e3c', fontSize: 15, fontWeight: '700' },
  buyBtn: { backgroundColor: '#388e3c', borderRadius: 10, paddingVertical: 13, alignItems: 'center' },
  buyBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  // related section header
  relatedHeader: { backgroundColor: '#2e7d32', paddingVertical: 14, paddingHorizontal: 16, marginTop: 12, alignItems: 'center' },
  relatedTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  relatedSub: { fontSize: 12, color: '#a5d6a7', marginTop: 2 },

  // product cards
  list: { padding: 6, backgroundColor: '#f1f8e9' },
  card: { flex: 1, backgroundColor: '#fff', margin: 4, borderRadius: 12, padding: 8, alignItems: 'center', borderWidth: 0.5, borderColor: '#c8e6c9', elevation: 2, position: 'relative' },
  cardBadge: { position: 'absolute', top: 5, left: 5, backgroundColor: '#e53935', borderRadius: 20, paddingHorizontal: 5, paddingVertical: 2, zIndex: 1 },
  cardBadgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  cardImage: { width: '100%', aspectRatio: 1, borderRadius: 8, marginBottom: 6, marginTop: 4 },
  cardName: { fontSize: 11, fontWeight: 'bold', color: '#1b5e20', textAlign: 'center', marginBottom: 2 },
  cardPrice: { fontSize: 12, fontWeight: 'bold', color: '#d32f2f' },
  cardOldPrice: { fontSize: 10, color: '#bdbdbd', textDecorationLine: 'line-through', marginBottom: 5 },
  cardBtn: { backgroundColor: '#2e7d32', borderRadius: 8, paddingVertical: 5, width: '100%', alignItems: 'center' },
  cardBtnText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
});
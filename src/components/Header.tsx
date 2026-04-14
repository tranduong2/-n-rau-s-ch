import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const navItems = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'products', label: 'Sản phẩm' },
  { id: 'about', label: 'Về chúng tôi' },
  { id: 'contact', label: 'Liên hệ' },
  { id: 'buy', label: 'Mua hàng dùm' },
];

export default function Header() {
  const [search, setSearch] = useState('');
  const [cartCount] = useState(3);
  const [activeNav, setActiveNav] = useState('home');

  return (
    <View style={styles.wrapper}>

      {/* Row 1: Logo + Nav + Đăng nhập/Đăng ký */}
      <View style={styles.topRow}>
        <View style={styles.logoBox}>
          <Text style={styles.logoIcon}>🌿</Text>
          <Text style={styles.logoText}>FreshVeggies</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navScroll}>
          {navItems.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[styles.navItem, activeNav === item.id && styles.navItemActive]}
              onPress={() => setActiveNav(item.id)}
            >
              <Text style={[styles.navText, activeNav === item.id && styles.navTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.authRow}>
          <TouchableOpacity style={styles.loginBtn}>
            <Text style={styles.loginText}>Đăng nhập</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.registerBtn}>
            <Text style={styles.registerText}>Đăng ký</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Row 2: Search + Cart */}
      <View style={styles.bottomRow}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.input}
            placeholder="Tìm rau củ quả..."
            placeholderTextColor="#aaa"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity style={styles.cartBtn}>
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e8f5e9',
    shadowColor: '#000', shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 }, elevation: 4,
  },

  // Row 1 — nav
  topRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingTop: 10, paddingBottom: 6,
    gap: 8,
    borderBottomWidth: 1, borderBottomColor: '#f1f8e9',
  },
  logoBox: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  logoIcon: { fontSize: 18 },
  logoText: { fontSize: 15, fontWeight: '700', color: '#2e7d32' },
  navScroll: { gap: 2, alignItems: 'center' },
  navItem: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 20 },
  navItemActive: { backgroundColor: '#e8f5e9' },
  navText: { fontSize: 12, color: '#757575', fontWeight: '500' },
  navTextActive: { color: '#2e7d32', fontWeight: '700' },
  authRow: { flexDirection: 'row', gap: 6 },
  loginBtn: {
    paddingVertical: 5, paddingHorizontal: 11,
    borderRadius: 20, borderWidth: 1, borderColor: '#388e3c',
  },
  loginText: { fontSize: 11, color: '#388e3c', fontWeight: '600' },
  registerBtn: {
    paddingVertical: 5, paddingHorizontal: 11,
    borderRadius: 20, backgroundColor: '#388e3c',
  },
  registerText: { fontSize: 11, color: '#fff', fontWeight: '600' },

  // Row 2 — search
  bottomRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 8, gap: 10,
  },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#f1f8e9', borderRadius: 22,
    paddingHorizontal: 12, height: 38,
    borderWidth: 1, borderColor: '#c8e6c9',
  },
  searchIcon: { fontSize: 13, marginRight: 6 },
  input: { flex: 1, fontSize: 13, color: '#333' },
  cartBtn: { position: 'relative', padding: 4 },
  cartIcon: { fontSize: 24 },
  badge: {
    position: 'absolute', top: 0, right: 0,
    backgroundColor: '#e53935', borderRadius: 10,
    minWidth: 18, height: 18,
    alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
});
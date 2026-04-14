import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Animated, Dimensions, Image, StatusBar
} from 'react-native';

const { width, height } = Dimensions.get('window');

const slides = [
  { image: require('../assets/img1.jpg'), title: 'Rau Củ Quả\nTươi Mỗi Ngày', desc: 'Giao tận nhà trong 2 giờ. Cam kết tươi ngon, an toàn cho cả gia đình.' },
  { image: require('../assets/img2.jpg'), title: 'Thẳng Từ\nNông Trại Sạch', desc: 'Không thuốc trừ sâu, không chất bảo quản. Tươi 100% mỗi sáng.' },
  { image: require('../assets/img3.jpg'), title: 'Đa Dạng\nRau Củ Quả', desc: 'Hơn 100 loại rau củ quả tươi ngon, đầy đủ dinh dưỡng cho gia đình.' },
  { image: require('../assets/img4.jpg'), title: 'Thu Hoạch\nMỗi Buổi Sáng', desc: 'Đội ngũ nông dân tận tâm, thu hoạch và giao hàng ngay trong ngày.' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;
  const fadeText = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(fadeText, { toValue: 0, duration: 300, useNativeDriver: true }).start();
      Animated.timing(translateX, { toValue: -width, duration: 500, useNativeDriver: true })
        .start(() => {
          setCurrent(prev => (prev + 1) % slides.length);
          translateX.setValue(width);
          Animated.timing(translateX, { toValue: 0, duration: 500, useNativeDriver: true }).start();
          Animated.timing(fadeText, { toValue: 1, duration: 400, useNativeDriver: true }).start();
        });
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index: number) => {
    if (index === current) return;
    Animated.timing(fadeText, { toValue: 0, duration: 200, useNativeDriver: true }).start();
    Animated.timing(translateX, {
      toValue: index > current ? -width : width, duration: 400, useNativeDriver: true,
    }).start(() => {
      setCurrent(index);
      translateX.setValue(index > current ? width : -width);
      Animated.timing(translateX, { toValue: 0, duration: 400, useNativeDriver: true }).start();
      Animated.timing(fadeText, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Hình nền full màn hình */}
      <Animated.View style={[styles.imageWrap, { transform: [{ translateX }] }]}>
        <Image source={slides[current].image} style={styles.image} resizeMode="cover" />
        <View style={styles.overlay} />
      </Animated.View>

      {/* Nội dung giữa màn hình */}
      <Animated.View style={[styles.content, { opacity: fadeText }]}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>🌱 Từ nông trại sạch</Text>
        </View>
        <Text style={styles.title}>{slides[current].title}</Text>
        <Text style={styles.desc}>{slides[current].desc}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>🛒 Mua Ngay</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary}>
            <Text style={styles.btnSecondaryText}>Xem thêm</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Dot indicator */}
      <View style={styles.dots}>
        {slides.map((_, i) => (
          <TouchableOpacity key={i} onPress={() => goTo(i)}>
            <View style={[styles.dot, i === current && styles.dotActive]} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Gợi ý lướt xuống */}
   

      {/* Badge ở đáy */}
      <View style={styles.badges}>
        {[
          { icon: '🚚', text: 'Miễn phí từ 200K' },
          { icon: '⚡', text: 'Giao trong 2 giờ' },
          { icon: '✅', text: 'Rau sạch 100%' },
        ].map((b, i) => (
          <View key={i} style={styles.badge}>
            <Text style={styles.badgeIcon}>{b.icon}</Text>
            <Text style={styles.badgeText}>{b.text}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,                    // ← chiếm toàn màn hình
    backgroundColor: '#1b5e20',
    overflow: 'hidden',
  },

  imageWrap: {
    position: 'absolute',
    top: 0, left: 0,
    width, height,
  },
  image: { width, height },
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(15,50,15,0.1)',
  },

  content: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 100,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  pill: {
    alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginBottom: 16,
  },
  pillText: { color: '#e8f5e9', fontSize: 13, fontWeight: '600' },
  title: { fontSize: 36, fontWeight: '900', color: '#fff', lineHeight: 46, marginBottom: 12 },
  desc: { fontSize: 15, color: '#c8e6c9', lineHeight: 22, marginBottom: 28 },
  btnRow: { flexDirection: 'row', gap: 12 },
  btnPrimary: {
    backgroundColor: '#fff', borderRadius: 12,
    paddingVertical: 14, paddingHorizontal: 24,
  },
  btnPrimaryText: { color: '#2e7d32', fontWeight: '800', fontSize: 15 },
  btnSecondary: {
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.7)',
    borderRadius: 12, paddingVertical: 14, paddingHorizontal: 24,
  },
  btnSecondaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  dots: {
    position: 'absolute',
    bottom: 110,
    left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'center', gap: 8,
  },
  dot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: { backgroundColor: '#fff', width: 24 },

  scrollHint: {
    position: 'absolute',
    bottom: 70,
    left: 0, right: 0,
    alignItems: 'center',
  },
  scrollHintText: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  scrollArrow: { color: 'rgba(255,255,255,0.6)', fontSize: 20, marginTop: 2 },

  badges: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingVertical: 14,
  },
  badge: { alignItems: 'center', gap: 4 },
  badgeIcon: { fontSize: 20 },
  badgeText: { fontSize: 11, color: '#e8f5e9', fontWeight: '500' },
});
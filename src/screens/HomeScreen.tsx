import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import Hero from '../sections/Hero';
import CategoryGrid from '../sections/CategoryGrid';
import ProductSection from '../sections/ProductSection';
import FlashSale from '../sections/FlashSale';
import Footer from '../sections/Footer';
import { products } from '@/data/products';

function FeaturedGrid() {
  const navigation = useNavigation<any>();
  const rows: (typeof products)[] = [];
  for (let i = 0; i < products.length; i += 4) {
    rows.push(products.slice(i, i + 4));
  }

  return (
    <View>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
              <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.cardPrice}>{item.price}</Text>
              <Text style={styles.cardOldPrice}>{item.oldPrice}</Text>
              <View style={styles.btnRow}>
                <TouchableOpacity style={styles.btnCart} activeOpacity={0.8}>
                  <Text style={styles.btnCartText}>🛒</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.btnDetail}
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('ProductDetail', { product: item })}
                >
                  <Text style={styles.btnDetailText}>Chi tiết</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

export default function HomeScreen() {
  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <Header />
      <Hero />
      <CategoryGrid />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⭐ Sản Phẩm Nổi Bật</Text>
        <Text style={styles.sectionSub}>Tươi ngon mỗi ngày từ nông trại</Text>
        <FeaturedGrid />
      </View>

      <View style={styles.section}>
        <ProductSection />
      </View>

      <FlashSale />
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { backgroundColor: '#f9fbe7' },
  section: { backgroundColor: '#f9fbe7', paddingHorizontal: 12, paddingTop: 20, paddingBottom: 8 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1b5e20', textAlign: 'center' },
  sectionSub: { fontSize: 13, color: '#81c784', textAlign: 'center', marginTop: 4, marginBottom: 14 },

  row: {
    flexDirection: 'row',
    marginBottom: 4,
    alignItems: 'stretch',   // ← các card kéo dài bằng nhau
  },

  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 4,
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'space-between',  // ← đẩy nút xuống đáy
    borderWidth: 0.5,
    borderColor: '#c8e6c9',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },

  cardImage: { width: '100%', aspectRatio: 1, borderRadius: 8, marginBottom: 6 },
  cardName: { fontSize: 11, fontWeight: 'bold', color: '#1b5e20', textAlign: 'center', marginBottom: 2 },
  cardPrice: { fontSize: 12, fontWeight: 'bold', color: '#d32f2f' },
  cardOldPrice: { fontSize: 10, color: '#bdbdbd', textDecorationLine: 'line-through', marginBottom: 6 },

  btnRow: {
    flexDirection: 'row',
    gap: 4,
    width: '100%',
  },

  btnCart: {
    backgroundColor: '#2e7d32',
    borderRadius: 8,
    paddingHorizontal: 10,
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnCartText: { fontSize: 13, lineHeight: 16 },

  btnDetail: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#2e7d32',
    borderRadius: 8,
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnDetailText: { color: '#2e7d32', fontSize: 10, fontWeight: 'bold', lineHeight: 16 },
});
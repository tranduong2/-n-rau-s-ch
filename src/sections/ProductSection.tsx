import React, { useRef } from "react";
import { View, Text, Animated, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { products } from "@/data/products";

function AnimatedCard({ item, index }: { item: typeof products[0]; index: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation<any>();

  React.useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 400,
      delay: index * 80,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
        },
      ]}
    >
      {/* Badge */}
      <View style={styles.badgeWrap}>
        <Text style={styles.badgeText}>🔥 Sale</Text>
      </View>

      {/* Ảnh */}
      <Image source={item.image} style={styles.image} resizeMode="cover" />

      {/* Tên */}
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>

      {/* Giá */}
      <Text style={styles.price}>{item.price}</Text>
      <Text style={styles.oldPrice}>{item.oldPrice}</Text>

      {/* 2 nút */}
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.btnCart} activeOpacity={0.8}>
          <Text style={styles.btnCartText}>🛒</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btnDetail}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("ProductDetail", { product: item })}
        >
          <Text style={styles.btnDetailText}>Chi tiết</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

export default function ProductSection() {
  const rows: (typeof products)[] = [];
  for (let i = 0; i < products.length; i += 4) {
    rows.push(products.slice(i, i + 4));
  }

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🔥 Sản Phẩm Giảm Giá</Text>
        <Text style={styles.headerSub}>Ưu đãi hôm nay — giảm đến 33%</Text>
      </View>

      <View style={styles.grid}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((item, colIndex) => (
              <AnimatedCard key={item.id} item={item} index={rowIndex * 4 + colIndex} />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#2e7d32",
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: "center",
    borderRadius: 12,
    marginBottom: 10,
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  headerSub: { fontSize: 12, color: "#a5d6a7", marginTop: 3 },

  grid: { backgroundColor: "#f1f8e9", borderRadius: 12, padding: 4 },

  row: {
    flexDirection: "row",
    marginBottom: 4,
    alignItems: "stretch",   // ← các card cao bằng nhau
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 4,
    borderRadius: 12,
    padding: 8,
    alignItems: "center",
    justifyContent: "space-between",  // ← đẩy nút xuống đáy
    borderWidth: 0.5,
    borderColor: "#c8e6c9",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    position: "relative",
  },

  badgeWrap: {
    position: "absolute",
    top: 5,
    left: 5,
    backgroundColor: "#e53935",
    borderRadius: 20,
    paddingHorizontal: 5,
    paddingVertical: 2,
    zIndex: 1,
  },
  badgeText: { color: "#fff", fontSize: 9, fontWeight: "bold" },

  image: { width: "100%", aspectRatio: 1, borderRadius: 8, marginBottom: 6, marginTop: 4 },

  name: { fontSize: 11, fontWeight: "bold", color: "#1b5e20", textAlign: "center", marginBottom: 2 },
  price: { fontSize: 12, fontWeight: "bold", color: "#d32f2f" },
  oldPrice: { fontSize: 10, color: "#bdbdbd", textDecorationLine: "line-through", marginBottom: 6 },

  btnRow: {
    flexDirection: "row",
    gap: 4,
    width: "100%",
  },

  btnCart: {
    backgroundColor: "#2e7d32",
    borderRadius: 8,
    paddingHorizontal: 10,
    minHeight: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  btnCartText: { fontSize: 13, lineHeight: 16 },

  btnDetail: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#2e7d32",
    borderRadius: 8,
    minHeight: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  btnDetailText: { color: "#2e7d32", fontSize: 10, fontWeight: "bold", lineHeight: 16 },
});
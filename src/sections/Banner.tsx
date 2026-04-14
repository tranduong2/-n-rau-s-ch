import { Image, ScrollView, StyleSheet } from "react-native";

export default function Banner() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <Image
        source={{ uri: "https://picsum.photos/400/150" }}
        style={styles.img}
      />
      <Image
        source={{ uri: "https://picsum.photos/401/150" }}
        style={styles.img}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  img: {
    width: 300,
    height: 150,
    borderRadius: 10,
    margin: 10,
  },
});
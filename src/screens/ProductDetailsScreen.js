import { View, Text, Image, Button, StyleSheet } from "react-native";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetailsScreen({ route }) {
  const { item } = route.params;
  const { addToCart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Button title="Add to Cart" onPress={() => addToCart(item)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  image: { width: "100%", height: 200, resizeMode: "contain", marginBottom: 20 },
  name: { fontSize: 24, fontWeight: "bold" },
  price: { fontSize: 20, marginVertical: 10 },
  description: { fontSize: 16, marginBottom: 20 },
});

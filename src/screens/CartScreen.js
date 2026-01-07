import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartScreen({ navigation }) {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity onPress={() => decreaseQuantity(item.id)} style={styles.quantityBtn}>
                <Text style={styles.quantityText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantity}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => increaseQuantity(item.id)} style={styles.quantityBtn}>
                <Text style={styles.quantityText}>+</Text>
              </TouchableOpacity>
              <Button title="Remove" onPress={() => removeFromCart(item.id)} />
            </View>
          </View>
        )}
      />
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: ${total.toFixed(2)}</Text>
        <Button title="Checkout" onPress={() => navigation.navigate("Summary")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 20 },
  item: { marginBottom: 15, padding: 10, backgroundColor: "#fff", borderRadius: 10, elevation: 2 },
  name: { fontSize: 18, fontWeight: "bold" },
  price: { fontSize: 16, color: "#555" },
  quantityContainer: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  quantityBtn: { padding: 5, backgroundColor: "#ddd", borderRadius: 5 },
  quantityText: { fontSize: 18, fontWeight: "bold", width: 20, textAlign: "center" },
  quantity: { marginHorizontal: 10, fontSize: 16 },
  totalContainer: { padding: 10, borderTopWidth: 1, borderColor: "#ccc" },
  totalText: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
});

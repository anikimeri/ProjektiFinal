import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function OrderSummaryScreen({ navigation }) {
  const { cart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleConfirm = () => {
    alert("Order confirmed!");
    clearCart();
    navigation.navigate("Home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Summary</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name} x{item.quantity}</Text>
            <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        )}
      />
      <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
      <Button title="Confirm Order" onPress={handleConfirm} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  item: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  name: { fontSize: 18 },
  price: { fontSize: 18 },
  total: { fontSize: 20, fontWeight: "bold", marginVertical: 20 },
});

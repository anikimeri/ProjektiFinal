import { FlatList, View, StyleSheet } from "react-native";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate("Details", { item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // important for scrolling
    padding: 10,
  },
});

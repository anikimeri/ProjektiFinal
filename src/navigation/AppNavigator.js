import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button } from "react-native";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";
import CartScreen from "../screens/CartScreen";
import OrderSummaryScreen from "../screens/OrderSummaryScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user } = useContext(AuthContext);

  return (
    <Stack.Navigator>
      {!user ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={({ navigation }) => ({
              title: "Products",
              headerRight: () => (
                <Button
                  title="Cart"
                  onPress={() => navigation.navigate("Cart")}
                />
              ),
            })}
          />
          <Stack.Screen name="Details" component={ProductDetailsScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="Summary" component={OrderSummaryScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

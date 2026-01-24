import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../context/CartContext";

const PRODUCTS = [
  {
    id: "shirt",
    name: "School Shirt",
    price: 450,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
  },
  {
    id: "pant",
    name: "School Pant",
    price: 550,
    image: "https://images.unsplash.com/photo-1506629082632-130b1d1b6bdb?w=400&h=400&fit=crop",
  },
  {
    id: "shoes",
    name: "School Shoes",
    price: 1200,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  },
  {
    id: "tie",
    name: "Tie",
    price: 150,
    image: "https://images.unsplash.com/photo-1519167471654-76ce0107ad1b?w=400&h=400&fit=crop",
  },
  {
    id: "socks",
    name: "Socks",
    price: 120,
    image: "https://images.unsplash.com/photo-1609042228844-22f7c07f89d9?w=400&h=400&fit=crop",
  },
  {
    id: "blazer",
    name: "Blazer",
    price: 1800,
    image: "https://images.unsplash.com/photo-1539533057592-4516c98d7014?w=400&h=400&fit=crop",
  },
  {
    id: "sweater",
    name: "Sweater",
    price: 950,
    image: "https://images.unsplash.com/photo-1516762714279-96763f0fff19?w=400&h=400&fit=crop",
  },
  {
    id: "ptshirt",
    name: "PT Shirt",
    price: 350,
    image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=400&fit=crop",
  },
  {
    id: "ptpant",
    name: "PT Pant",
    price: 400,
    image: "https://images.unsplash.com/photo-1541614121050-fcd73ceb5985?w=400&h=400&fit=crop",
  },
  {
    id: "ptshoes",
    name: "PT Shoes",
    price: 1100,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  },
];

export default function Shop() {
  const router = useRouter();
  const { cart, addItem, removeItem } = useCart();

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>School Shop</Text>

        <TouchableOpacity
          style={{ position: "relative" }}
          onPress={() => router.push("/checkout")}
        >
          <Ionicons name="cart-outline" size={26} />
          {totalItems > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {totalItems}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* GRID */}
      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const qty =
            cart.find((c) => c.id === item.id)?.qty ||
            0;

          return (
            <View style={styles.card}>
              <Image
                source={{ uri: item.image }}
                style={styles.image}
              />

              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>
                ₹{item.price}
              </Text>

              {qty === 0 ? (
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() =>
                    addItem({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                    })
                  }
                >
                  <Text style={styles.addText}>
                    Add to Cart
                  </Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    onPress={() => removeItem(item.id)}
                  >
                    <Text style={styles.qtyBtn}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.qty}>{qty}</Text>

                  <TouchableOpacity
                    onPress={() =>
                      addItem({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                      })
                    }
                  >
                    <Text style={styles.qtyBtn}>+</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 12,
    backgroundColor: "#F5F6FF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
  },

  badge: {
    position: "absolute",
    right: -10,
    top: -6,
    backgroundColor: "#EF4444",
    borderRadius: 10,
    paddingHorizontal: 6,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    margin: 8,
    borderRadius: 16,
    padding: 10,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 12,
  },
  name: {
    marginTop: 8,
    fontWeight: "700",
  },
  price: {
    color: "#4A4AFF",
    marginBottom: 6,
    fontWeight: "600",
  },

  addBtn: {
    backgroundColor: "#4A4AFF",
    padding: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  addText: {
    color: "#fff",
    fontWeight: "700",
  },

  qtyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  qtyBtn: {
    fontSize: 22,
    width: 32,
    height: 32,
    textAlign: "center",
    textAlignVertical: "center",
    backgroundColor: "#4A4AFF",
    color: "#fff",
    borderRadius: 6,
  },
  qty: {
    fontWeight: "700",
    fontSize: 16,
  },
});

import React, { useState, useRef, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
  ScrollView
} from "react-native";

export default function App() {
  // ------- ÉTATS -------
  const [isFav, setIsFav] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const [selectedSize, setSelectedSize] = useState(null);

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const [screen, setScreen] = useState("product"); // "product" | "cart"

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const sizes = ["36", "37", "38", "39", "40", "41", "42"];

  // ---- Ajouter au panier ----
  const addToCart = () => {
    if (!selectedSize) {
      Alert.alert("Erreur", "Veuillez choisir une taille !");
      return;
    }

    const product = {
      id: Date.now(),
      name: "Baskets Vintage",
      size: selectedSize,
      price: 89.99,
      img: require("./assets/basket.jpg"),
    };

    const newCart = [...cart, product];
    setCart(newCart);
    setTotal(total + product.price);

    Alert.alert("Panier", "Produit ajouté !");
  };

  // ---- Supprimer un article ----
  const deleteItem = (id, price) => {
    setCart(cart.filter((p) => p.id !== id));
    setTotal(total - price);
  };

  // ===============================
  //         ÉCRAN PANIER
  // ===============================
  if (screen === "cart") {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.cartTitle}>Votre Panier 🛒</Text>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => setScreen("product")}
        >
          <Text style={{ color: "#fff" }}>⬅ Retour</Text>
        </TouchableOpacity>

        <ScrollView style={{ width: "100%", padding: 20 }}>
          {cart.length === 0 ? (
            <Text style={{ marginTop: 20 }}>Votre panier est vide.</Text>
          ) : (
            cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <Image source={item.img} style={styles.cartImg} />

                <View style={{ flex: 1 }}>
                  <Text style={styles.cartName}>{item.name}</Text>
                  <Text>Taille : {item.size}</Text>
                  <Text style={styles.cartPrice}>{item.price} €</Text>
                </View>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => deleteItem(item.id, item.price)}
                >
                  <Text style={{ color: "#fff" }}>🗑</Text>
                </TouchableOpacity>
              </View>
            ))
          )}

          {cart.length > 0 && (
            <Text style={styles.total}>Total : {total.toFixed(2)} €</Text>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ===============================
  //        ÉCRAN PRODUIT
  // ===============================
  return (
    <SafeAreaView style={styles.safe}>
      {/* 🛒 Icône panier */}
      <TouchableOpacity
        style={styles.cartIcon}
        onPress={() => setScreen("cart")}
      >
        <Text style={{ fontSize: 30 }}>🛒</Text>

        {cart.length > 0 && (
          <View style={styles.cartCount}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>
              {cart.length}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <Text style={styles.totalPrice}>Total : {total.toFixed(2)} €</Text>

      {/* Animation */}
      <Animated.View style={{ opacity: fadeAnim, width: "90%" }}>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.favIcon}
            onPress={() => setIsFav(!isFav)}
          >
            <Text style={{ fontSize: 28 }}>{isFav ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>

          <Image source={require("./assets/basket.jpg")} style={styles.image} />

          <View style={styles.content}>
            <View style={styles.row}>
              <Text style={styles.title}>Baskets Vintage</Text>
              <Text style={styles.price}>89,99 €</Text>
            </View>

            <Text style={styles.stars}>⭐️⭐️⭐️⭐️☆</Text>

            <Text style={styles.sectionTitle}>Sélectionnez une taille :</Text>

            <View style={styles.sizeContainer}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeBox,
                    selectedSize === size && styles.sizeBoxSelected,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.sizeText,
                      selectedSize === size && styles.sizeTextSelected,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.description}>
              Description courte. Vintage, confort et style rétro.
            </Text>

            <TouchableOpacity
              style={[styles.button, { opacity: isPressed ? 0.7 : 1 }]}
              onPressIn={() => setIsPressed(true)}
              onPressOut={() => setIsPressed(false)}
              onPress={addToCart}
            >
              <Text style={styles.buttonText}>Acheter maintenant</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

// ===============================
//         STYLES
// ===============================
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f2f2f3",
    alignItems: "center",
  },

  /* HEADER PANIER */
  cartIcon: {
    position: "absolute",
    top: 35,
    right: 20,
    zIndex: 50,
  },

  cartCount: {
    position: "absolute",
    top: -5,
    right: -10,
    backgroundColor: "red",
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  totalPrice: {
    marginTop: 60,
    fontSize: 18,
    fontWeight: "700",
  },

  /* CARTE PRODUIT */
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 18,
    marginTop: 20,
    elevation: 6,
    overflow: "hidden",
  },

  favIcon: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
  },

  image: {
    width: "100%",
    height: 190,
  },

  content: {
    padding: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
  },

  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "red",
  },

  stars: {
    marginVertical: 5,
  },

  sectionTitle: {
    fontWeight: "700",
    marginTop: 10,
  },

  sizeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 10,
  },

  sizeBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },

  sizeBoxSelected: {
    backgroundColor: "#2aa44f",
    borderColor: "#2aa44f",
  },

  sizeTextSelected: {
    color: "#fff",
    fontWeight: "700",
  },

  description: {
    color: "#555",
    marginBottom: 14,
  },

  button: {
    backgroundColor: "#2aa44f",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  /* PANIER PAGE */
  cartTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 20,
  },

  backBtn: {
    backgroundColor: "#2a4e8d",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },

  cartItem: {
    flexDirection: "row",
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },

  cartImg: {
    width: 70,
    height: 70,
    marginRight: 10,
    borderRadius: 8,
  },

  cartName: {
    fontWeight: "700",
  },

  cartPrice: {
    color: "red",
    fontWeight: "700",
    marginTop: 5,
  },

  deleteBtn: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 8,
    alignSelf: "center",
  },

  total: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "right",
  },
});

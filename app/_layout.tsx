import React, { useState } from "react";
import { SafeAreaView, Text, TouchableOpacity, View, FlatList, StyleSheet, TextInput, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const initialCategories = [
  {
    title: 'Fruits',
    data: [
      { id: '1', name: 'Alma', price: 1.5 },
      { id: '2', name: 'Armud', price: 2 },
      { id: '3', name: 'Banan', price: 3.5 },
    ]
  },
  {
    title: 'Meat products',
    data: [
      { id: '1', name: 'Mal eti', price: 16 },
      { id: '2', name: 'Qoyun eti', price: 20 },
      { id: '3', name: 'Toyuq eti', price: 10 },
    ]
  },
  {
    title: 'Sweets',
    data: [
      { id: '1', name: 'Ekler', price: 2 },
      { id: '2', name: 'Tort', price: 10 },
      { id: '3', name: 'Konfet', price: 5 },
    ]
  },
  {
    title: 'Drinks',
    data: [
      { id: '1', name: 'Su', price: 1 },
      { id: '2', name: 'Cola', price: 1.5 },
      { id: '3', name: 'Pepsi', price: 1.5 },
    ]
  }
];

export default function App() {
  const [categories, setCategories] = useState(initialCategories);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const [cart, setCart] = useState<{ name: string; price: number }[]>([]);

  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");

  const toggleCategory = (title: string) => {
    setExpandedCategory(prev => prev === title ? null : title);
  };

  const addToCart = (product: { name: string; price: number }) => {
    setCart(prev => [...prev, product]);
    Alert.alert("Səbətə əlavə olundu", `${product.name} səbətə əlavə edildi`);
  };

  const addProductToCategory = (categoryTitle: string) => {
    if (!newProductName || !newProductPrice) {
      Alert.alert("Xəta", "Məhsulun adı və qiyməti daxil edilməlidir");
      return;
    }

    const updatedCategories = categories.map(cat => {
      if (cat.title === categoryTitle) {
        return {
          ...cat,
          data: [
            ...cat.data,
            {
              id: (cat.data.length + 1).toString(),
              name: newProductName,
              price: parseFloat(newProductPrice)
            }
          ]
        };
      }
      return cat;
    });

    setCategories(updatedCategories);
    setNewProductName("");
    setNewProductPrice("");
  };


  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <SafeAreaView style={styles.container}>


      <View style={styles.cartInfo}>
        <Text style={styles.cartText}>🛒 Səbətdə: {totalItems} məhsul / {totalPrice} AZN</Text>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={styles.card}>


            <TouchableOpacity style={styles.header} onPress={() => toggleCategory(item.title)}>
              <Text style={styles.title}>{item.title}</Text>
              <Ionicons
                name={expandedCategory === item.title ? "chevron-up" : "chevron-down"}
                size={22}
                color="#333"
              />
            </TouchableOpacity>

            {expandedCategory === item.title && (
              <View style={styles.itemsContainer}>
                {item.data.map(product => (
                  <View key={product.id} style={styles.itemBox}>
                    <View>
                      <Text style={styles.itemText}>{product.name}</Text>
                      <Text style={styles.price}>{product.price} AZN</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.addToCartButton}
                      onPress={() => addToCart(product)}
                    >
                      <Text style={styles.addToCartText}>+ Əlavə et</Text>
                    </TouchableOpacity>
                  </View>
                ))}

                <TextInput
                  placeholder="Məhsul adı"
                  value={newProductName}
                  onChangeText={setNewProductName}
                  style={styles.input}
                />
                <TextInput
                  placeholder="Qiymət"
                  value={newProductPrice}
                  onChangeText={setNewProductPrice}
                  keyboardType="numeric"
                  style={styles.input}
                />
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => addProductToCategory(item.title)}
                >
                  <Text style={styles.addText}>+ Yeni məhsul əlavə et</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f4f6f9"
  },
  cartInfo: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center"
  },
  cartText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2e86de"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333"
  },
  itemsContainer: {
    marginTop: 10,
    paddingLeft: 5
  },
  itemBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 10,
    borderRadius: 8,
    marginBottom: 6
  },
  itemText: {
    fontSize: 16,
    color: "#333"
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2e86de"
  },
  addToCartButton: {
    backgroundColor: "#2e86de",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8
  },
  addToCartText: {
    color: "#fff",
    fontWeight: "bold"
  },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 8,
    marginTop: 4
  },
  addButton: {
    marginTop: 8,
    padding: 10,
    alignItems: "center",
    backgroundColor: "#e6f0ff",
    borderRadius: 8
  },
  addText: {
    color: "#007bff",
    fontWeight: "bold"
  }
});

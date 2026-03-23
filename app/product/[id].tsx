// [id].tsx - Premium Product Detail Screen

import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../src/context/CartContext';
import products from '../../src/data/products';
import { screenStyles as styles } from '../../src/styles/screenStyles';
import { Colors } from '../../src/styles/theme';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={[styles.container, styles.emptyState]}>
        <Text style={styles.emptyStateTitle}>Product not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert(
      "Cart Updated! 🎉",
      `Awesome choice! ${product.name} has been added to your cart. 🛒`,
      [
        { text: "Keep Shopping", style: "cancel" },
        { text: "Go to Cart", onPress: () => router.push('/(tabs)/cart') }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: '', headerTransparent: true, headerTintColor: Colors.primary }} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.detailImageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.detailImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.detailContent}>
          <View style={styles.detailCategoryRow}>
            <Text style={{ color: Colors.primary, fontWeight: '600' }}>
              {product.category.toUpperCase()}
            </Text>
            <View style={styles.detailRatingRow}>
              <Ionicons name="star" size={16} color={Colors.star} />
              <Text style={{ marginLeft: 4, fontWeight: '600', color: Colors.textSecondary }}>
                {product.rating} ({product.reviews})
              </Text>
            </View>
          </View>

          <Text style={styles.detailName}>{product.name}</Text>
          <Text style={styles.detailPrice}>${product.price}</Text>

          <View style={{ height: 1, backgroundColor: Colors.border, marginVertical: 12 }} />

          <Text style={styles.detailDescTitle}>Description</Text>
          <Text style={styles.detailDescText}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* Floating Bottom Bar for Add to Cart */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceCol}>
          <Text style={styles.bottomPriceLabel}>Total Price</Text>
          <Text style={styles.bottomPriceValue}>${product.price}</Text>
        </View>
        <TouchableOpacity
          style={styles.addToCartLarge}
          onPress={handleAddToCart}
          activeOpacity={0.9}
        >
          <Ionicons name="cart-outline" size={20} color={Colors.surface} />
          <Text style={styles.addToCartLargeText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

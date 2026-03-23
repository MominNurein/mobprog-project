// cart.tsx - Modern Cart with detailed breakdown and floating checkout

import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../src/context/CartContext';
import CartItemComponent from '../../src/components/CartItem';
import { Colors } from '../../src/styles/theme';
import { screenStyles as styles } from '../../src/styles/screenStyles';

export default function CartScreen() {
  const { cartItems, getCartTotal, getCartCount } = useCart();
  const router = useRouter();

  if (cartItems.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.simpleHeader}>
          <Text style={styles.simpleHeaderTitle}>Cart</Text>
        </View>
        <View style={styles.emptyState}>
          <Ionicons name="cart-outline" size={100} color={Colors.border} />
          <Text style={styles.emptyStateTitle}>Your cart is empty</Text>
          <Text style={styles.emptyStateDesc}>
            Looks like you haven't added any electronics to your cart yet.
          </Text>
          <TouchableOpacity 
            style={styles.emptyStateBtn} 
            onPress={() => router.push('/(tabs)/products')}
          >
            <Text style={{ color: Colors.surface, fontWeight: '600' }}>
              Start Shopping
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.simpleHeader}>
        <Text style={styles.simpleHeaderTitle}>Cart ({getCartCount()})</Text>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.cartList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <CartItemComponent item={item} />}
        ListFooterComponent={
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Subtotal</Text>
              <Text style={styles.summaryValue}>${getCartTotal().toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Shipping</Text>
              <Text style={styles.summaryValue}>Free</Text>
            </View>
            <View style={styles.summaryTotalRow}>
              <Text style={styles.summaryTotalText}>Total</Text>
              <Text style={styles.summaryTotalValue}>${getCartTotal().toFixed(2)}</Text>
            </View>
          </View>
        }
      />

      {/* Floating Checkout Button */}
      <View style={[styles.bottomBar, { justifyContent: 'center', paddingTop: 16 }]}>
        <TouchableOpacity 
          style={styles.addToCartLarge} 
          onPress={() => router.push('/checkout')}
        >
          <Text style={styles.addToCartLargeText}>Checkout</Text>
          <Ionicons name="arrow-forward" size={20} color={Colors.surface} style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// CartItem.tsx - Clean and structured cart list item

import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem as CartItemType, useCart } from '../context/CartContext';
import { componentStyles as styles } from '../styles/componentStyles';
import { Colors } from '../styles/theme';

interface Props {
  item: CartItemType;
}

export default function CartItem({ item }: Props) {
  const { addToCart, decreaseQuantity, removeFromCart } = useCart();

  return (
    <View style={styles.cartItemLayout}>
      <Image 
        source={{ uri: item.product.image }} 
        style={styles.cartThumbnail} 
        resizeMode="contain" 
      />
      
      <View style={styles.cartItemDetails}>
        <Text style={styles.cartItemName} numberOfLines={1}>
          {item.product.name}
        </Text>
        <Text style={styles.cartItemPrice}>
          ${(item.product.price * item.quantity).toFixed(2)}
        </Text>
        
        <View style={styles.cartQuantityRow}>
          <TouchableOpacity 
            style={styles.qtyButton} 
            onPress={() => decreaseQuantity(item.product.id)}
          >
            <Ionicons name="remove" size={16} color={Colors.text} />
          </TouchableOpacity>
          
          <Text style={styles.qtyText}>{item.quantity}</Text>
          
          <TouchableOpacity 
            style={styles.qtyButton} 
            onPress={() => addToCart(item.product)}
          >
            <Ionicons name="add" size={16} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.removeBtn} 
        onPress={() => removeFromCart(item.product.id)}
      >
        <Ionicons name="trash-outline" size={24} color={Colors.textTertiary} />
      </TouchableOpacity>
    </View>
  );
}

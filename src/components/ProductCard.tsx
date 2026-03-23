// ProductCard.tsx - Premium product card component

import React from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Product } from '../data/products';
import { componentStyles as styles } from '../styles/componentStyles';
import { Colors } from '../styles/theme';
import { useCart } from '../context/CartContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const router = useRouter();
  const { addToCart } = useCart();

  const handlePress = () => router.push(`/product/${product.id}`);

  const handleAdd = () => {
    addToCart(product);
    Alert.alert(
      "Cart Updated! 🎉",
      `Awesome choice! ${product.name} has been added to your cart. 🛒`,
      [{ text: "Keep Shopping", style: "default" }]
    );
  };

  return (
    <TouchableOpacity style={styles.productCard} onPress={handlePress} activeOpacity={0.9}>
      <View style={styles.cardImageContainer}>
        {product.isNew && (
          <View style={styles.badgeNew}>
            <Text style={styles.badgeNewText}>NEW</Text>
          </View>
        )}
        <Image 
          source={{ uri: product.image }} 
          style={styles.cardImage} 
          resizeMode="contain" 
        />
      </View>
      
      <View style={styles.cardInfo}>
        <Text style={styles.cardCategory}>{product.category.toUpperCase()}</Text>
        <Text style={styles.cardName} numberOfLines={1}>{product.name}</Text>
        
        <View style={styles.cardBottomRow}>
          <Text style={styles.cardPrice}>${product.price}</Text>
          
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={handleAdd}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="add" size={20} color={Colors.surface} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

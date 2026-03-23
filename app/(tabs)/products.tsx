// products.tsx - Clean grid product layout with inline category filters

import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import products, { categories } from '../../src/data/products';
import ProductCard from '../../src/components/ProductCard';
import CategoryPill from '../../src/components/CategoryPill';
import { screenStyles as styles } from '../../src/styles/screenStyles';

export default function ProductListScreen() {
  const params = useLocalSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (params.category && typeof params.category === 'string') {
      setActiveCategory(params.category);
    }
  }, [params.category]);

  // Filter products based on selected category
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <View style={styles.container}>
      <View style={styles.simpleHeader}>
        <Text style={styles.simpleHeaderTitle}>Discover</Text>
      </View>

      {/* Sticky Filter Bar */}
      <View style={styles.filterContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalListPad}
        >
          {categories.map((cat) => (
            <CategoryPill 
              key={cat} 
              title={cat} 
              isActive={activeCategory === cat} 
              onPress={() => setActiveCategory(cat)} 
            />
          ))}
        </ScrollView>
      </View>

      {/* Product Grid */}
      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.productGrid}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ProductCard product={item} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateDesc}>No products found in this category.</Text>
          </View>
        }
      />
    </View>
  );
}

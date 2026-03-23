// index.tsx - Modern Home Screen with sections

import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import CategoryPill from '../../src/components/CategoryPill';
import ProductCard from '../../src/components/ProductCard';
import products, { categories } from '../../src/data/products';
import { screenStyles as styles } from '../../src/styles/screenStyles';
import { Colors } from '../../src/styles/theme';

export default function HomeScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  const featured = products.filter((p) => p.rating && p.rating >= 4.8);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const screenWidth = Dimensions.get('window').width;

  const carouselData = [
    {
      id: '1',
      badge: 'Summer Sale',
      title: '20% OFF Laptops',
      desc: 'Use code SUMMER20 at checkout',
      color: Colors.primary,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '2',
      badge: 'New Arrival',
      title: 'Premium Audio',
      desc: 'Shop the new Sony WH-1000XM5',
      color: Colors.accent,
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '3',
      badge: 'Limited Time',
      title: 'Watch Ultra 2',
      desc: 'The ultimate sports watch',
      color: '#3B82F6',
      image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / screenWidth);
    setActiveBannerIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.headerSpacer} />

        {/* Promotional Banner Carousel */}
        <View style={styles.carouselContainer}>
          <FlatList
            data={carouselData}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            snapToAlignment="start"
            decelerationRate="fast"
            snapToInterval={screenWidth}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.bannerContainer,
                  { width: screenWidth - 40, backgroundColor: item.color }
                ]}
                activeOpacity={0.9}
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.bannerBackgroundImage}
                />
                <View style={styles.bannerOverlay} />
                <View style={styles.bannerContent}>
                  <View style={styles.bannerBadge}>
                    <Text style={styles.bannerBadgeText}>{item.badge}</Text>
                  </View>
                  <Text style={styles.bannerTitle}>{item.title}</Text>
                  <Text style={styles.bannerDesc}>{item.desc}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
          <View style={styles.paginationContainer}>
            {carouselData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeBannerIndex === index ? styles.activeDot : styles.inactiveDot
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories Scroller */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Categories</Text>
          </View>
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
                onPress={() => {
                  setActiveCategory(cat);
                  router.push('/(tabs)/products'); // jump to products tab on click
                }}
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/products')}>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={featured}
            contentContainerStyle={styles.horizontalListPad}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={{ marginRight: 16 }}>
                <ProductCard product={item} />
              </View>
            )}
          />
        </View>

        {/* New Arrivals */}
        <View style={[styles.section, { marginBottom: 30 }]}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>New Arrivals</Text>
          </View>
          <FlatList
            data={newArrivals}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.horizontalListPad}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ProductCard product={item} />}
          />
        </View>
      </ScrollView>

      {/* Modern Blur Gradient Header (Absolute) */}
      <BlurView intensity={80} tint="light" style={styles.headerBlurred}>
        <LinearGradient
          colors={[`${Colors.primary}E6`, `${Colors.primary}40`, 'transparent']} // Tailwind-style gradient fade out
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        <View style={styles.headerTitleRow}>
          <View>
            <Text style={styles.headerGreeting}>Good morning 👋</Text>
            <Text style={styles.headerTitle}>Unagi Store</Text>
          </View>
          <TouchableOpacity
            style={styles.avatarPlaceholder}
            onPress={() => router.push('/(tabs)/orders')}
            activeOpacity={0.8}
          >
            <Ionicons name="person" size={24} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for electronics..."
            placeholderTextColor={Colors.textTertiary}
            editable={false} // dummy field for design
          />
        </View>
      </BlurView>
    </View>
  );
}

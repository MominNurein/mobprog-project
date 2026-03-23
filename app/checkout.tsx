// checkout.tsx - Clean, single-page order form

import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useCart } from '../src/context/CartContext';
import { screenStyles as styles } from '../src/styles/screenStyles';

export default function CheckoutScreen() {
  const router = useRouter();
  const { getCartTotal, placeOrder } = useCart();

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const handlePlaceOrder = () => {
    if (!name.trim() || !address.trim() || !cardNumber.trim() || !expiry.trim() || !cvv.trim()) {
      Alert.alert('Details Missing', 'Please fill in all delivery and payment details.');
      return;
    }
    
    placeOrder({ name, address, cardNumber, expiry, cvv });

    Alert.alert(
      'Order Placed! 🎉',
      `Thanks ${name}! Your order totaling $${getCartTotal().toFixed(2)} is confirmed and on its way.`,
      [
        { 
          text: 'Return Home', 
          onPress: () => {
            router.replace('/(tabs)');
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Checkout' }} />
      <ScrollView contentContainerStyle={styles.checkoutForm}>
        <Text style={[styles.sectionTitle, { marginBottom: 16 }]}>Delivery Details</Text>
        
        <TextInput
          style={styles.formInput}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />
        
        <TextInput
          style={[styles.formInput, { height: 100, textAlignVertical: 'top' }]}
          placeholder="Shipping Address"
          value={address}
          onChangeText={setAddress}
          multiline
        />

        <Text style={[styles.sectionTitle, { marginTop: 24, marginBottom: 16 }]}>Payment Details</Text>
        
        <TextInput
          style={styles.formInput}
          placeholder="Card Number"
          keyboardType="numeric"
          value={cardNumber}
          onChangeText={setCardNumber}
          maxLength={19}
        />
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TextInput
            style={[styles.formInput, { flex: 1, marginRight: 8 }]}
            placeholder="MM/YY"
            value={expiry}
            onChangeText={setExpiry}
            maxLength={5}
          />
          <TextInput
            style={[styles.formInput, { flex: 1, marginLeft: 8 }]}
            placeholder="CVV"
            keyboardType="numeric"
            value={cvv}
            onChangeText={setCvv}
            maxLength={4}
          />
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryTotalRow}>
            <Text style={styles.summaryTotalText}>Total to Pay</Text>
            <Text style={styles.summaryTotalValue}>${getCartTotal().toFixed(2)}</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.addToCartLarge, { marginTop: 32 }]} 
          onPress={handlePlaceOrder}
        >
          <Text style={styles.addToCartLargeText}>Place Order Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

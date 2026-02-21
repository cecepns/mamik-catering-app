import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CustomButton from '../../components/CustomButton';
import formatCurrency from '../../utils/formatCurrency';

export default function MenuDetailScreen({ route, navigation }) {
  const { menu } = route.params;
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const addToCart = () => {
    navigation.navigate('CustomerTabs', {
      screen: 'Keranjang',
      params: { addItem: { ...menu, quantity } },
    });
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: menu.image || 'https://via.placeholder.com/300' }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.name}>{menu.name}</Text>
        <Text style={styles.price}>{formatCurrency(menu.price)}</Text>
        <Text style={styles.description}>{menu.description}</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity style={styles.qtyBtn} onPress={decrement}>
            <MaterialIcons name="remove" size={20} color="#2c3e50" />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={increment}>
            <MaterialIcons name="add" size={20} color="#2c3e50" />
          </TouchableOpacity>
        </View>
        <CustomButton title="Tambah ke Keranjang" onPress={addToCart} style={{ marginTop: 16 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  image: {
    width: '100%',
    height: 220,
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2c3e50',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d7a3e',
    marginVertical: 8,
  },
  description: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  qtyBtn: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 8,
    padding: 6,
  },
  qtyText: {
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: '600',
  },
});


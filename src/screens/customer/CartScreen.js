import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CustomButton from '../../components/CustomButton';
import formatCurrency from '../../utils/formatCurrency';
import api from '../../services/api';

export default function CartScreen({ route }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (route.params?.addItem) {
      const newItem = route.params.addItem;
      setItems((prev) => {
        const exists = prev.find((p) => p.id === newItem.id);
        if (exists) {
          return prev.map((p) =>
            p.id === newItem.id ? { ...p, quantity: p.quantity + (newItem.quantity || 1) } : p
          );
        }
        return [...prev, { ...newItem, quantity: newItem.quantity || 1 }];
      });
    }
  }, [route.params?.addItem]);

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const checkout = async () => {
    if (items.length === 0) {
      Alert.alert('Keranjang kosong', 'Tambahkan menu terlebih dahulu');
      return;
    }
    try {
      setLoading(true);
      const payload = {
        items: items.map((i) => ({
          menu_id: i.id,
          quantity: i.quantity,
          price: i.price,
        })),
        total_price: totalPrice,
      };
      await api.post('/orders', payload);
      Alert.alert('Berhasil', 'Pesanan berhasil dibuat');
      setItems([]);
    } catch (err) {
      console.log(err);
      Alert.alert('Gagal', err.response?.data?.message || 'Gagal membuat pesanan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Keranjang</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>Belum ada item di keranjang</Text>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.itemRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemQty}>
                    {item.quantity} x {formatCurrency(item.price)}
                  </Text>
                </View>
                <Text style={styles.itemTotal}>
                  {formatCurrency(item.price * item.quantity)}
                </Text>
                <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeBtn}>
                  <MaterialIcons name="delete" size={20} color="#e74c3c" />
                </TouchableOpacity>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 16 }}
          />
          <View style={styles.footer}>
            <View>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatCurrency(totalPrice)}</Text>
            </View>
            <CustomButton title="Checkout" style={{ paddingHorizontal: 20 }} onPress={checkout} loading={loading} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f6fa',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 20,
    color: '#2c3e50',
    marginBottom: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#7f8c8d',
    marginTop: 40,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  itemQty: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  itemTotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2d7a3e',
    marginHorizontal: 8,
  },
  removeBtn: {
    padding: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#ecf0f1',
  },
  totalLabel: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
  },
});


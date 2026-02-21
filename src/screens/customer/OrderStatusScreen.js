import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OrderCard from '../../components/OrderCard';
import api from '../../services/api';

export default function OrderStatusScreen() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (!storedUser) return;
      const user = JSON.parse(storedUser);
      const res = await api.get(`/orders/${user.id}`);
      setOrders(res.data.filter((o) => o.status !== 'selesai'));
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat status pesanan');
    }
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Status Pesanan</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <OrderCard order={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Tidak ada pesanan aktif</Text>}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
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
});


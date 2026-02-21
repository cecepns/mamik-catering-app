import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OrderCard from '../../components/OrderCard';
import api from '../../services/api';

export default function OrderHistoryScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const storedUser = await AsyncStorage.getItem('user');
      if (!storedUser) return;
      const user = JSON.parse(storedUser);
      const res = await api.get(`/orders/${user.id}`);
      setOrders(res.data);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat riwayat pesanan');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Riwayat Pesanan</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <OrderCard order={item} />}
        ListEmptyComponent={
          !loading ? <Text style={styles.empty}>Belum ada riwayat pesanan</Text> : null
        }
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


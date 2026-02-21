import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';

const STATUSES = ['pending', 'diproses', 'selesai'];

export default function ManageOrdersScreen() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat pesanan');
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const changeStatus = async (order) => {
    const currentIndex = STATUSES.indexOf(order.status);
    const nextStatus = STATUSES[(currentIndex + 1) % STATUSES.length];
    try {
      await api.put(`/orders/${order.id}`, { status: nextStatus });
      loadOrders();
      Alert.alert('Status diubah', `Status pesanan menjadi ${nextStatus}`);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal mengubah status');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kelola Pesanan</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Pesanan #{item.id}</Text>
              <Text style={styles.itemText}>Pelanggan: {item.user_name || item.user_id}</Text>
              <Text style={styles.itemText}>Total: {formatCurrency(item.total_price)}</Text>
              <Text style={styles.itemText}>Status: {item.status}</Text>
            </View>
            <TouchableOpacity style={styles.statusBtn} onPress={() => changeStatus(item)}>
              <MaterialIcons name="autorenew" size={20} color="#fff" />
              <Text style={styles.statusText}>Ubah</Text>
            </TouchableOpacity>
          </View>
        )}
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
  itemRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2c3e50',
  },
  itemText: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  statusBtn: {
    backgroundColor: '#2d7a3e',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 2,
  },
});


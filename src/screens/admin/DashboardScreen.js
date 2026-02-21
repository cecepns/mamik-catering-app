import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import api from '../../services/api';

export default function DashboardScreen() {
  const [summary, setSummary] = useState({
    total_sales: 0,
    total_transactions: 0,
    total_items_sold: 0,
    total_customers: 0,
    total_orders: 0,
  });

  const loadSummary = async () => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const res = await api.get(`/reports?start=2000-01-01&end=${today}`);
      const customersRes = await api.get('/users');
      const ordersRes = await api.get('/orders');
      setSummary({
        total_sales: res.data.total_sales || 0,
        total_transactions: res.data.total_transactions || 0,
        total_items_sold: res.data.total_items_sold || 0,
        total_customers: customersRes.data.length || 0,
        total_orders: ordersRes.data.length || 0,
      });
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat dashboard');
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.grid}>
        <View style={styles.card}>
          <MaterialIcons name="attach-money" size={28} color="#2ecc71" />
          <Text style={styles.label}>Total Penjualan</Text>
          <Text style={styles.value}>Rp {summary.total_sales}</Text>
        </View>
        <View style={styles.card}>
          <MaterialIcons name="shopping-cart" size={28} color="#2d7a3e" />
          <Text style={styles.label}>Total Pesanan</Text>
          <Text style={styles.value}>{summary.total_orders}</Text>
        </View>
        <View style={styles.card}>
          <MaterialIcons name="receipt" size={28} color="#3498db" />
          <Text style={styles.label}>Transaksi</Text>
          <Text style={styles.value}>{summary.total_transactions}</Text>
        </View>
        <View style={styles.card}>
          <MaterialIcons name="people" size={28} color="#9b59b6" />
          <Text style={styles.label}>Pelanggan</Text>
          <Text style={styles.value}>{summary.total_customers}</Text>
        </View>
      </View>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  label: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 8,
  },
  value: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
  },
});


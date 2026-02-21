import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import formatCurrency from '../utils/formatCurrency';

export default function OrderCard({ order }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <MaterialIcons name="receipt" size={20} color="#2d7a3e" />
        <Text style={styles.orderId}>#{order.id}</Text>
      </View>
      <Text style={styles.text}>Total: {formatCurrency(order.total_price)}</Text>
      <Text style={styles.text}>Status: {order.status}</Text>
      <Text style={styles.date}>{new Date(order.created_at).toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  orderId: {
    marginLeft: 8,
    fontWeight: '700',
    color: '#2c3e50',
  },
  text: {
    fontSize: 13,
    color: '#34495e',
  },
  date: {
    marginTop: 4,
    fontSize: 11,
    color: '#95a5a6',
  },
});


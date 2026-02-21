import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import api from '../../services/api';

export default function ManageCustomersScreen() {
  const [customers, setCustomers] = useState([]);

  const loadCustomers = async () => {
    try {
      const res = await api.get('/users');
      setCustomers(res.data.filter((u) => u.role === 'customer'));
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat pelanggan');
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kelola Pelanggan</Text>
      <FlatList
        data={customers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View style={styles.iconWrapper}>
              <MaterialIcons name="person" size={24} color="#2d7a3e" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>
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
    marginBottom: 16
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f5e9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  email: {
    fontSize: 12,
    color: '#7f8c8d',
  },
});


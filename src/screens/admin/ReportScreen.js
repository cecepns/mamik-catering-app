import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import api from '../../services/api';

export default function ReportScreen() {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [report, setReport] = useState(null);

  const loadReport = async () => {
    if (!start || !end) {
      Alert.alert('Validasi', 'Tanggal mulai dan akhir wajib diisi (YYYY-MM-DD)');
      return;
    }
    try {
      const res = await api.get(`/reports?start=${start}&end=${end}`);
      setReport(res.data);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat laporan');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Laporan Penjualan</Text>
      <View style={styles.row}>
        <View style={{ flex: 1, marginRight: 8 }}>
          <Text style={styles.label}>Mulai (YYYY-MM-DD)</Text>
          <TextInput
            style={styles.input}
            value={start}
            onChangeText={setStart}
            placeholder="2026-01-01"
          />
        </View>
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.label}>Akhir (YYYY-MM-DD)</Text>
          <TextInput
            style={styles.input}
            value={end}
            onChangeText={setEnd}
            placeholder="2026-12-31"
          />
        </View>
      </View>
      <TouchableOpacity style={styles.button} onPress={loadReport}>
        <MaterialIcons name="search" size={20} color="#fff" />
        <Text style={styles.buttonText}>Tampilkan</Text>
      </TouchableOpacity>

      {report && (
        <View style={styles.reportCard}>
          <Text style={styles.reportTitle}>Ringkasan</Text>
          <Text style={styles.reportText}>Total Penjualan: Rp {report.total_sales}</Text>
          <Text style={styles.reportText}>Total Transaksi: {report.total_transactions}</Text>
          <Text style={styles.reportText}>Total Menu Terjual: {report.total_items_sold}</Text>
        </View>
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
  row: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  label: {
    fontSize: 11,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ecf0f1',
    fontSize: 13,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#2d7a3e',
    borderRadius: 10,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 6,
  },
  reportCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 8,
  },
  reportText: {
    fontSize: 13,
    color: '#34495e',
  },
});


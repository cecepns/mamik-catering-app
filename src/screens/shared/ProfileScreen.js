import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomButton from '../../components/CustomButton';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

export default function ProfileScreen() {
  const { user, setUser, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onUpdate = async () => {
    if (!name || !email) {
      Alert.alert('Validasi', 'Nama dan email wajib diisi');
      return;
    }
    try {
      setLoading(true);
      const payload = { name, email };
      if (password && password.length >= 6) payload.password = password;
      const res = await api.put('/users/profile', payload);
      const { user: updatedUser, token } = res.data;
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setPassword('');
      Alert.alert('Berhasil', 'Profil berhasil diperbarui');
    } catch (err) {
      console.log(err);
      Alert.alert('Gagal', err.response?.data?.message || 'Gagal mengupdate profil');
    } finally {
      setLoading(false);
    }
  };

  const onLogout = () => {
    Alert.alert('Konfirmasi', 'Yakin ingin keluar?', [
      { text: 'Batal' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <MaterialIcons name="person" size={48} color="#2d7a3e" />
          </View>
          <Text style={styles.role}>{user?.role === 'admin' ? 'Admin' : 'Pelanggan'}</Text>
        </View>

        <Text style={styles.label}>Nama</Text>
        <TextInput
          style={styles.input}
          placeholder="Nama lengkap"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password Baru (kosongkan jika tidak ingin mengubah)</Text>
        <TextInput
          style={styles.input}
          placeholder="Minimal 6 karakter"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <CustomButton title="Simpan Perubahan" onPress={onUpdate} loading={loading} style={styles.btn} />
        <CustomButton
          title="Keluar"
          onPress={onLogout}
          style={[styles.btn, styles.logoutBtn]}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  scroll: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e8f5e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  role: {
    marginTop: 8,
    fontSize: 14,
    color: '#7f8c8d',
  },
  label: {
    fontSize: 13,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  btn: {
    marginTop: 8,
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    marginTop: 16,
  },
});

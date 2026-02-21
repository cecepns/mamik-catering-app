import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';

export default function ManageMenuScreen() {
  const [menus, setMenus] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '' });

  const loadMenus = async () => {
    try {
      const res = await api.get('/menus');
      setMenus(res.data);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat menu');
    }
  };

  useEffect(() => {
    loadMenus();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({ name: '', description: '', price: '', image: '' });
  };

  const saveMenu = async () => {
    if (!form.name || !form.price) {
      Alert.alert('Validasi', 'Nama dan harga wajib diisi');
      return;
    }
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        image: form.image,
      };
      if (editingId) {
        await api.put(`/menus/${editingId}`, payload);
      } else {
        await api.post('/menus', payload);
      }
      resetForm();
      loadMenus();
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal menyimpan menu');
    }
  };

  const editMenu = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: String(item.price),
      image: item.image || '',
    });
  };

  const deleteMenu = async (id) => {
    Alert.alert('Konfirmasi', 'Hapus menu ini?', [
      { text: 'Batal' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.delete(`/menus/${id}`);
            loadMenus();
          } catch (err) {
            console.log(err);
            Alert.alert('Error', 'Gagal menghapus menu');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kelola Menu</Text>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nama menu"
          value={form.name}
          onChangeText={(t) => setForm((f) => ({ ...f, name: t }))}
        />
        <TextInput
          style={[styles.input, { height: 60 }]}
          placeholder="Deskripsi"
          multiline
          value={form.description}
          onChangeText={(t) => setForm((f) => ({ ...f, description: t }))}
        />
        <TextInput
          style={styles.input}
          placeholder="Harga"
          keyboardType="numeric"
          value={form.price}
          onChangeText={(t) => setForm((f) => ({ ...f, price: t }))}
        />
        <TextInput
          style={styles.input}
          placeholder="URL Gambar (opsional)"
          value={form.image}
          onChangeText={(t) => setForm((f) => ({ ...f, image: t }))}
        />
        <TouchableOpacity style={styles.saveBtn} onPress={saveMenu}>
          <Text style={styles.saveText}>{editingId ? 'Update Menu' : 'Tambah Menu'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={menus}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{formatCurrency(item.price)}</Text>
            </View>
            <TouchableOpacity onPress={() => editMenu(item)} style={styles.iconBtn}>
              <MaterialIcons name="edit" size={20} color="#2980b9" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteMenu(item.id)} style={styles.iconBtn}>
              <MaterialIcons name="delete" size={20} color="#e74c3c" />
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
    marginBottom: 12,
  },
  form: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ecf0f1',
    fontSize: 13,
  },
  saveBtn: {
    backgroundColor: '#2d7a3e',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  saveText: {
    color: '#fff',
    fontWeight: '700',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  itemPrice: {
    fontSize: 13,
    color: '#7f8c8d',
  },
  iconBtn: {
    paddingHorizontal: 6,
  },
});


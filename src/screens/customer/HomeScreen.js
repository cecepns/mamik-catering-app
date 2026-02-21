import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert } from 'react-native';
import MenuCard from '../../components/MenuCard';
import api from '../../services/api';

export default function HomeScreen({ navigation }) {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadMenus = async () => {
    try {
      setLoading(true);
      const res = await api.get('/menus');
      setMenus(res.data);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Gagal memuat menu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenus();
  }, []);

  const handleAddToCart = (item) => {
    navigation.navigate('Keranjang', { addItem: item });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu Katering</Text>
      <FlatList
        data={menus}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MenuCard
            item={item}
            onPress={() => navigation.navigate('MenuDetail', { menu: item })}
            onAddToCart={() => handleAddToCart(item)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadMenus} colors={['#2d7a3e']} />
        }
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
});


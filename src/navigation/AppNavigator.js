import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';

import { AuthProvider } from '../contexts/AuthContext';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

import HomeScreen from '../screens/customer/HomeScreen';
import MenuDetailScreen from '../screens/customer/MenuDetailScreen';
import CartScreen from '../screens/customer/CartScreen';
import OrderHistoryScreen from '../screens/customer/OrderHistoryScreen';
import OrderStatusScreen from '../screens/customer/OrderStatusScreen';

import DashboardScreen from '../screens/admin/DashboardScreen';
import ManageMenuScreen from '../screens/admin/ManageMenuScreen';
import ManageOrdersScreen from '../screens/admin/ManageOrdersScreen';
import ManageCustomersScreen from '../screens/admin/ManageCustomersScreen';
import ReportScreen from '../screens/admin/ReportScreen';
import ProfileScreen from '../screens/shared/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function CustomerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName = 'home';
          if (route.name === 'Beranda') iconName = 'restaurant-menu';
          if (route.name === 'Keranjang') iconName = 'shopping-cart';
          if (route.name === 'Riwayat') iconName = 'history';
          if (route.name === 'Status') iconName = 'assignment';
          if (route.name === 'Profil') iconName = 'person';
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2d7a3e',
        tabBarInactiveTintColor: '#bdc3c7',
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} />
      <Tab.Screen name="Keranjang" component={CartScreen} />
      <Tab.Screen name="Riwayat" component={OrderHistoryScreen} />
      <Tab.Screen name="Status" component={OrderStatusScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName = 'dashboard';
          if (route.name === 'Dashboard') iconName = 'dashboard';
          if (route.name === 'Menu') iconName = 'restaurant-menu';
          if (route.name === 'Pesanan') iconName = 'assignment';
          if (route.name === 'Pelanggan') iconName = 'people';
          if (route.name === 'Laporan') iconName = 'bar-chart';
          if (route.name === 'Profil') iconName = 'person';
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2d7a3e',
        tabBarInactiveTintColor: '#bdc3c7',
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Menu" component={ManageMenuScreen} />
      <Tab.Screen name="Pesanan" component={ManageOrdersScreen} />
      <Tab.Screen name="Pelanggan" component={ManageCustomersScreen} />
      <Tab.Screen name="Laporan" component={ReportScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        console.log('Error loading user from storage', e);
      } finally {
        setLoading(false);
      }
    };
    bootstrapAsync();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2d7a3e" />
      </View>
    );
  }

  return (
    <AuthProvider user={user} setUser={setUser}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user == null ? (
          <>
            <Stack.Screen name="Login">
              {(props) => <LoginScreen {...props} setUser={setUser} />}
            </Stack.Screen>
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : user.role === 'admin' ? (
          <>
            <Stack.Screen name="AdminTabs">
              {(props) => <AdminTabs {...props} user={user} setUser={setUser} />}
            </Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen name="CustomerTabs">
              {(props) => <CustomerTabs {...props} user={user} setUser={setUser} />}
            </Stack.Screen>
            <Stack.Screen
              name="MenuDetail"
              component={MenuDetailScreen}
              options={{ headerShown: true, title: 'Detail Menu' }}
            />
          </>
        )}
      </Stack.Navigator>
    </AuthProvider>
  );
}


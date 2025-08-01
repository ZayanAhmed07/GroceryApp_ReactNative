import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeNavigator from './HomeNavigator';
import MyCartScreen from '../screens/Cart/MyCartScreen';
import CheckoutScreen from '../screens/Cart/CheckoutScreen';
import AccountScreen from '../screens/Account/AccountScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
          title: 'Home',
        }}
      />
      <Tab.Screen
        name="Cart"
        component={MyCartScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="cart" size={size} color={color} />,
          title: 'Cart',
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
          title: 'Account',
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/Home/HomeScreen';
import ProductDetailsScreen from '../screens/Home/ProductDetailsScreen';
import ExploreScreen from '../screens/Home/ExploreScreen';
import BeveragesScreen from '../screens/Home/BeveragesScreen';
import SearchScreen from '../screens/Home/SearchScreen';
import FiltersScreen from '../screens/Home/FiltersScreen';

const Stack = createNativeStackNavigator();

const HomeNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="Explore" component={ExploreScreen} />
      <Stack.Screen name="Beverages" component={BeveragesScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Filters" component={FiltersScreen} />
    </Stack.Navigator>
  );
};

export default HomeNavigator;

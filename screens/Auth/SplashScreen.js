// SplashScreen.js
import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native'; // ✅ Add this
import Animated, {
  useSharedValue,
  withRepeat,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';
import Colors from '../../constants/colors';

const SplashScreen = () => {
  const scale = useSharedValue(1);
  const navigation = useNavigation(); // ✅ Get navigation object

  useEffect(() => {
    // Start animation
    scale.value = withRepeat(
      withTiming(1.1, { duration: 1000 }),
      -1,
      true
    );

    // Navigate after 2 seconds
    const timer = setTimeout(() => {
      navigation.replace('Onboarding'); // ✅ Navigate to Onboarding
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary }}>
      <Animated.View style={animatedStyle}>
        <Image
          source={require('../../assets/Icons/SplashLogo.png')}
          style={{ width: 270, height: 70 }}
          contentFit="contain"
        />
      </Animated.View>
    </View>
  );
};

export default SplashScreen;
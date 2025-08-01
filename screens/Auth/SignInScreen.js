import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Image } from 'expo-image';
import Colors from '../../constants/colors';
import Sizes from '../../constants/Sizes';

const LoginScreen = () => {
  const [email, setEmail] = useState('zayan@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    console.log('Logging in with:', { email, password });
    
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Image
        source={require('../../assets/Icons/ColoredLogo.png')} 
        style={styles.logo}
        contentFit="contain"
      />
      <Text style={styles.title}>Log In</Text>
      <Text style={styles.subtitle}>Enter your email and password</Text>

      {/* Form Fields */}
      <View style={styles.formContainer}>
        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          style={styles.input}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordInputContainer}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            style={styles.input}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.passwordToggle}>{showPassword ? 'Hide' : 'Show'}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.forgotPassword} onPress={() => console.log('Navigate to Forgot Password')}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      {/* Log In Button */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Log In</Text>
      </TouchableOpacity>

      {/* Sign Up Link */}
      <Text style={styles.alreadyAccountText}>
        Don't have an account?{' '}
        <Text style={styles.signupLink} onPress={() => console.log('Navigate to SignUp')}>
          Sign Up
        </Text>
      </Text>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: Sizes.padding,
    justifyContent: 'center',
  },
  logo: {
    width: 50,
    height: 50,
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: Sizes.fontXL,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: Sizes.fontM,
    color: Colors.lightGray,
    textAlign: 'center',
    marginBottom: 30,
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: Sizes.fontM,
    color: Colors.text,
    marginBottom: 5,
  },
  input: {
    width: '100%',
    height: 40,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  passwordInputContainer: {
    position: 'relative',
  },
  passwordToggle: {
    position: 'absolute',
    right: 10,
    top: 10,
    fontSize: Sizes.fontS,
    color: Colors.primary,
  },
  forgotPassword: {
    marginTop: -30,
    alignItems: 'flex-end',
  },
  forgotPasswordText: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
  loginButton: {
    width: '100%',
    height: 50,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: Sizes.fontM,
    fontWeight: 'bold',
  },
  alreadyAccountText: {
    fontSize: Sizes.fontS,
    color: Colors.lightGray,
    textAlign: 'center',
  },
  signupLink: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
});
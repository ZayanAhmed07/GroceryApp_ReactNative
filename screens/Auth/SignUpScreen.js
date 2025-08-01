import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Image } from 'expo-image';
import Colors from '../../constants/colors';
import Sizes from '../../constants/Sizes';
import { useNavigation } from '@react-navigation/native';

const SignUpScreen = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation(); 

  const handleSignUp = () => {
    console.log('Signing up with:', { username, email, password });
    navigation.navigate('LocationSelectScreen'); // Navigate to SignIn screen after sign up
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Image
        source={require('../../assets/Icons/ColoredLogo.png')} // Replace with your logo image
        style={styles.logo}
        contentFit="contain"
      />
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subtitle}>Enter your credentials to continue</Text>

      {/* Form Fields */}
      <View style={styles.formContainer}>
        {/* Username */}
        <Text style={styles.label}>Username</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Enter your username"
          style={styles.input}
        />
        <View style={styles.validationIcon}>
          <Text style={styles.validationText}>✓</Text>
        </View>

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          style={styles.input}
        />
        <View style={styles.validationIcon}>
          <Text style={styles.validationText}>✓</Text>
        </View>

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
        <View style={styles.validationIcon}>
          <Text style={styles.validationText}>✓</Text>
        </View>
      </View>

      {/* Terms and Privacy Policy */}
      <Text style={styles.termsText}>
        By continuing you agree to our{' '}
        <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
        <Text style={styles.termsLink}>Privacy Policy</Text>.
      </Text>

      {/* Sign Up Button */}
      <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
        <Text style={styles.signUpButtonText}>Sign Up</Text>
      </TouchableOpacity>

      {/* Already have an account? */}
      <Text style={styles.alreadyAccountText}>
        Already have an account?{' '}
        <Text style={styles.loginLink} onPress={() => navigation.navigate("SignIn")}>
          Sign In
        </Text>
      </Text>
    </View>
  );
};

export default SignUpScreen;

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
    fontSize: Sizes.fontMedium,
    color: Colors.black,
    textAlign: 'center',
    marginBottom: 30,
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: Sizes.fontMedium,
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
  validationIcon: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
  validationText: {
    color: 'green',
    marginTop: +23,
    fontSize: 18,
  },
  passwordInputContainer: {
    position: 'relative',
  },
  passwordToggle: {
    position: 'absolute',
    right: 10,
    top: 10,
    fontSize: Sizes.fontSmall,
    color: Colors.black,
marginTop: -50,
  },
  termsText: {
    fontSize: Sizes.fontSmall,
    color: Colors.black,
    marginTop: 20,
    marginBottom: 20,
  },
  termsLink: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
  signUpButton: {
    width: '100%',
    height: 50,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  signUpButtonText: {
    color: '#fff',
    fontSize: Sizes.fontMedium,
    fontWeight: 'bold',
  },
  alreadyAccountText: {
    fontSize: Sizes.fontSmall,
    color: Colors.black,
    textAlign: 'center',
  },
  loginLink: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
});
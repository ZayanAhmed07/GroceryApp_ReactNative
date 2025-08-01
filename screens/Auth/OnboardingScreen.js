import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert, Keyboard } from 'react-native';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../constants/colors';
import Sizes from '../../constants/Sizes';

const OnboardingScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showLoginOptions, setShowLoginOptions] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const inputRef = useRef(null);
  const navigation = useNavigation();

  const handlePhoneSubmit = () => {
    if (phoneNumber.trim() === '') {
      Alert.alert('Invalid', 'Phone number cannot be empty');
      return;
    }
    console.log('Submitted Phone:', '+92' + phoneNumber);
    navigation.navigate('Verification');
  };

  const handleLoginPress = () => {
    if (phoneNumber.trim()) {
      setShowModal(true);
    } else {
      navigation.navigate('SignIn');
    }
  };

  const handleConfirmLogin = () => {
    setShowModal(false);
    navigation.navigate('SignIn');
  };

  const clearInput = () => {
    setPhoneNumber('');
    inputRef.current?.focus();
  };

  return (
    <TouchableOpacity activeOpacity={1} onPress={Keyboard.dismiss} style={styles.container}>
      <View style={styles.innerContainer}>
        <Image
          source={require('../../assets/Images/FirstScreenBanner.png')}
          style={styles.banner}
          contentFit="contain"
        />
        <Text style={styles.title}>Get your groceries with nectar</Text>

        <View style={styles.formContainer}>
         
          <View style={styles.customPhoneInputContainer}>
            <Image
              source={require('../../assets/Icons/PakistanFlag.jpg')}
              style={styles.staticFlag}
              contentFit="contain"
            />
            <Text style={styles.countryCode}>+92</Text>
            <TextInput
              ref={inputRef}
              style={styles.customPhoneInput}
              keyboardType="phone-pad"
              placeholder="3012345678"
              placeholderTextColor={Colors.lightGray}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
            {phoneNumber ? (
              <TouchableOpacity onPress={clearInput} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>✕</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <TouchableOpacity style={styles.button} onPress={handlePhoneSubmit}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>

         
          <TouchableOpacity onPress={() => setShowLoginOptions(!showLoginOptions)}>
            <Text style={styles.toggleText}>
              {showLoginOptions ? 'Hide Login Options' : 'Already have an account? Login'}
            </Text>
          </TouchableOpacity>

          
          {showLoginOptions && (
            <View style={styles.loginSignupContainer}>
              <TouchableOpacity style={styles.loginButton} onPress={handleLoginPress}>
                <Text style={styles.loginButtonText}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.signupButton} onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.signupButtonText}>Sign Up with Email</Text>
              </TouchableOpacity>
            </View>
          )}

        
          {showModal && (
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <Text style={styles.modalText}>
                  Are you sure you want to switch to login? Your phone number will be cleared.
                </Text>
                <View style={styles.modalButtons}>
                  <TouchableOpacity style={styles.modalButton} onPress={handleConfirmLogin}>
                    <Text style={styles.modalButtonText}>Yes</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.modalButton} onPress={() => setShowModal(false)}>
                    <Text style={styles.modalButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 40,
  },
  banner: {
    width: 413,
    height: 374,
    alignSelf: 'center',
  },
  title: {
    fontSize: Sizes.fontXL,
    color: Colors.text,
    fontWeight: 600,
    marginVertical: 10,
    marginRight: 110,
    paddingHorizontal: 20,
  },
  formContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
    alignItems: 'center',
  },
  customPhoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 364,
    height: 40,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: 'transparent',
    marginBottom: 12,
  },
  staticFlag: {
    width: 24,
    height: 24,
    marginRight: 6,
  },
  countryCode: {
    fontSize: 14,
    color: Colors.text,
    marginRight: 6,
  },
  customPhoneInput: {
    flex: 1,
    height: '100%',
    color: Colors.text,
    fontSize: 14,
    paddingVertical: 0,
  },
  clearButton: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonText: {
    fontSize: 18,
    color: Colors.lightGray,
  },
  button: {
    backgroundColor: Colors.primary,
    width: 364,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 12,
  },
  buttonText: {
    color: Colors.background,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  toggleText: {
    marginTop: 10,
    textAlign: 'center',
    color: Colors.primary,
    fontWeight: '600',
  },
  loginSignupContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 20,
  },
  loginButton: {
    backgroundColor: Colors.primary,
    width: 364,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  signupButton: {
    backgroundColor: Colors.secondary,
    width: 364,
    paddingVertical: 12,
    borderRadius: 10,
  },
  loginButtonText: {
    color: Colors.background,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  signupButtonText: {
    color: Colors.background,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  modalContent: {
    width: 300,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#000',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    backgroundColor: Colors.primary,
    borderRadius: 5,
    alignItems: 'center',
  },
  modalButtonText: {
    color: Colors.background,
    fontWeight: 'bold',
  },
  orText: {
    textAlign: 'center',
    color: Colors.text,
    marginVertical: 12,
  },
  socialContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  socialIcon: {
    width: 364,
    height: 50,
    borderRadius: 50,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconWrapper: {
    width: 30,
    height: 30,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
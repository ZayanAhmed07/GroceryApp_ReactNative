import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Colors from '../../constants/colors';
import Sizes from '../../constants/Sizes';
import { useNavigation } from '@react-navigation/native';

const VerificationScreen = () => {
  const [code, setCode] = useState(['', '', '', '']); // Array to store each digit
  const navigation = useNavigation();
  const inputRefs = useRef([]); // Array to hold refs for each TextInput

  const handleDigitInput = (digit, index) => {
    if (index < 4 && !isNaN(digit)) {
      const newCode = [...code];
      newCode[index] = digit;
      setCode(newCode);

      // Focus on the next TextInput
      if (index < 3) {
        inputRefs.current[index + 1]?.focus(); // Focus next box
      }
    }
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length === 4) {
      console.log('Verification Code:', fullCode);
      // Add your verification logic here
    } else {
      console.warn('Please enter a valid 4-digit code');
    }
  };

  return (
    <View style={styles.container}>
      {/* Back Arrow */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Image
          source={require('../../assets/Icons/LeftArrow.png')}
          style={styles.backIcon}
          contentFit="contain"
        />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>Enter your 4-digit code</Text>

      {/* Code Label */}
      <Text style={styles.codeLabel}>Code</Text>

      {/* OTP Input Boxes */}
      <View style={styles.otpContainer}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputRefs.current[index] = ref)} // Assign ref
            value={digit}
            onChangeText={(text) => handleDigitInput(text, index)}
            keyboardType="number-pad"
            maxLength={1}
            style={styles.otpBox}
            placeholder="•"
            placeholderTextColor="#888"
            textAlign="center"
          />
        ))}
      </View>

      {/* Resend Code and Verify Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.resendButton} onPress={() => console.log('Resend Code')}>
          <Text style={styles.resendText}>Resend Code</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
          <Image
            source={require('../../assets/Icons/RightArrow.png')}
            style={styles.arrowIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VerificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 1,
    padding: 10,
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: Colors.text,
  },
  title: {
    fontSize: Sizes.fontXL,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 10,
  },
  codeLabel: {
    fontSize: Sizes.fontMedium,
    color: Colors.black,
    fontWeight: '300',
    marginBottom: 20,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 50,
  },
  otpBox: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: Sizes.radius,
    fontSize: Sizes.fontLarge,
    textAlign: 'center',
    color: Colors.text,
    backgroundColor: '#f9f9f9',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
  },
  resendButton: {
    padding: 10,
  },
  resendText: {
    color: Colors.primary,
    fontSize: 16,
  },
  verifyButton: {
    width: 50,
    height: 50,
    backgroundColor: Colors.primary,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
});
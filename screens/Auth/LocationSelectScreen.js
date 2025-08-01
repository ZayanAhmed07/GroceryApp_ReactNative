import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Image } from 'expo-image';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Colors from '../../constants/colors';
import Sizes from '../../constants/Sizes';
import DropdownPicker from 'react-native-dropdown-picker';
import { zones } from '../../constants/locationdata';

const LocationSelectScreen = () => {
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedArea, setSelectedArea] = useState(null);
  const [openZonePicker, setOpenZonePicker] = useState(false);
  const [openAreaPicker, setOpenAreaPicker] = useState(false);

  const currentZone = zones.find((zone) => zone.id === selectedZone) || { areas: [] };

  const handleSubmit = () => {
    if (!selectedZone || !selectedArea) {
      alert('Please select both zone and area');
      return;
    }
    console.log('Selected Zone:', currentZone.name);
    console.log('Selected Area:', selectedArea);
    // Add your logic here
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.innerContainer}>
        <Image
          source={require('../../assets/Images/Map.png')}
          style={styles.mapImage}
          contentFit="contain"
        />

        <Text style={styles.title}>Select Your Location</Text>

        <Text style={styles.subtitle}>
          Switch on your location to stay in tune with what's happening in your area
        </Text>

        <Text style={styles.label}>Your Zone</Text>
        <DropdownPicker
          open={openZonePicker}
          value={selectedZone}
          items={zones.map((zone) => ({ label: zone.name, value: zone.id }))}
          setOpen={setOpenZonePicker}
          setValue={setSelectedZone}
          setItems={() => {}}
          placeholder="Select Zone"
          containerStyle={styles.pickerContainer}
          style={styles.picker}
          dropDownContainerStyle={styles.dropDownContainer}
          labelStyle={{
            fontSize: Sizes.fontMedium,
            color: Colors.text,
          }}
          placeholderStyle={{
            color: Colors.lightGray,
            fontSize: Sizes.fontMedium,
          }}
          selectedItemLabelStyle={{
            fontWeight: 'bold',
            color: Colors.primary,
          }}
          zIndex={3000}
          zIndexInverse={1000}
        />

        <Text style={styles.label}>Your Area</Text>
        <DropdownPicker
          open={openAreaPicker}
          value={selectedArea}
          items={currentZone.areas.map((area) => ({ label: area, value: area }))}
          setOpen={(open) => {
            setOpenAreaPicker(open);
            if (open) setOpenZonePicker(false);
          }}
          setValue={setSelectedArea}
          setItems={() => {}}
          placeholder="Select Area"
          disabled={!selectedZone}
          containerStyle={styles.pickerContainer}
          style={styles.picker}
          dropDownContainerStyle={styles.dropDownContainer}
          labelStyle={{
            fontSize: Sizes.fontMedium,
            color: Colors.text,
          }}
          placeholderStyle={{
            color: Colors.lightGray,
            fontSize: Sizes.fontMedium,
          }}
          zIndex={2000}
          zIndexInverse={3000}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LocationSelectScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  innerContainer: {
    padding: Sizes.padding,
    flexGrow: 1,
    justifyContent: 'center',
  },
  mapImage: {
    width: 150,
    height: 150,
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
    fontWeight: '300',
    marginBottom: 30,
  },
  label: {
    fontSize: Sizes.fontMedium,
    color: Colors.text,
    marginBottom: 5,
    paddingHorizontal: Sizes.padding,
  },
  pickerContainer: {
    width: '100%',
    paddingHorizontal: Sizes.padding,
    marginBottom: 15,
  },
  picker: {
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 8,
    backgroundColor: '#fff',
    minHeight: 45,
  },
  dropDownContainer: {
    borderColor: Colors.lightGray,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  submitButton: {
    width: '100%',
    height: 50,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: Sizes.fontMedium,
    fontWeight: 'bold',
  },
});
import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';

export default function BiometricsScreen() {
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);
  const [biometricTypes, setBiometricTypes] = useState<LocalAuthentication.AuthenticationType[]>([]);

  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsBiometricSupported(compatible);
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      setBiometricTypes(types);
    })();
  }, []);

  const handleBiometricAuth = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate with biometrics',
        fallbackLabel: 'Use passcode',
      });
      if (result.success) {
        Alert.alert('Success', 'Biometric authentication successful!');
      } else {
        Alert.alert('Failed', 'Biometric authentication failed.');
      }
    } catch {
      Alert.alert('Error', 'An error occurred during authentication.');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>Biometrics</Text>
      <Text>Biometric Hardware Supported: {isBiometricSupported ? 'Yes' : 'No'}</Text>
      <Text>Supported Types: {biometricTypes.join(', ')}</Text>
      <Button title="Scan Fingerprint/Face" onPress={handleBiometricAuth} disabled={!isBiometricSupported} />
    </View>
  );
}
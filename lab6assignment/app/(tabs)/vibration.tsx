import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as Haptics from 'expo-haptics';

export default function VibrationScreen() {
  const triggerVibration = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      Alert.alert('Vibration', 'Device vibrated!');
    } catch {
      Alert.alert('Error', 'Vibration not supported or failed');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>Vibration</Text>
      <Button title="Vibrate" onPress={triggerVibration} />
    </View>
  );
}
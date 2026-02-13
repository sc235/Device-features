import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import * as Battery from 'expo-battery';

export default function BatteryScreen() {
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [batteryState, setBatteryState] = useState<Battery.BatteryState | null>(null);

  const getBatteryInfo = async () => {
    const level = await Battery.getBatteryLevelAsync();
    const state = await Battery.getBatteryStateAsync();
    setBatteryLevel(level);
    setBatteryState(state);
  };

  useEffect(() => {
    getBatteryInfo();
  }, []);

  const getStateText = (state: Battery.BatteryState) => {
    switch (state) {
      case Battery.BatteryState.UNPLUGGED:
        return 'Unplugged';
      case Battery.BatteryState.CHARGING:
        return 'Charging';
      case Battery.BatteryState.FULL:
        return 'Full';
      default:
        return 'Unknown';
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>Battery</Text>
      <Text>Battery Level: {batteryLevel ? `${(batteryLevel * 100).toFixed(0)}%` : 'Unknown'}</Text>
      <Text>State: {batteryState ? getStateText(batteryState) : 'Unknown'}</Text>
      <Button title="Refresh" onPress={getBatteryInfo} />
    </View>
  );
}
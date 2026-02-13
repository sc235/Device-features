import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function GPSScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<string>('unknown');

  const requestPermission = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    setPermissionStatus(status);
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Location permission is required to get GPS data.');
      return;
    }
    getLocation();
  };

  const getLocation = async () => {
    try {
      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    } catch {
      Alert.alert('Error', 'Failed to get location');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>GPS</Text>
      <Text>Permission: {permissionStatus}</Text>
      {location ? (
        <View>
          <Text>Latitude: {location.coords.latitude}</Text>
          <Text>Longitude: {location.coords.longitude}</Text>
          <Text>Accuracy: {location.coords.accuracy}</Text>
        </View>
      ) : (
        <Text>No location data</Text>
      )}
      <Button title="Get Location" onPress={permissionStatus === 'granted' ? getLocation : requestPermission} />
    </View>
  );
}
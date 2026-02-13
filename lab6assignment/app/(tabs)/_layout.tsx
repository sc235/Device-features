import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="biometrics" options={{ title: 'Biometrics' }} />
      <Tabs.Screen name="camera" options={{ title: 'Camera' }} />
      <Tabs.Screen name="accelerometer" options={{ title: 'Accelerometer' }} />
      <Tabs.Screen name="gps" options={{ title: 'GPS' }} />
      <Tabs.Screen name="battery" options={{ title: 'Battery' }} />
      <Tabs.Screen name="vibration" options={{ title: 'Vibration' }} />
    </Tabs>
  );
}
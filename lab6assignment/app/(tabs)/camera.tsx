import React, { useState, useRef } from 'react';
import { View, Text, Button, Alert, Image, Modal, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions, CameraType, FlashMode } from 'expo-camera';
import { PinchGestureHandler, State } from 'react-native-gesture-handler';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [facing, setFacing] = useState<CameraType>('back');
  const [flash, setFlash] = useState<FlashMode>('off');
  const [modalVisible, setModalVisible] = useState(false);
  const [scale, setScale] = useState(1);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Camera permission not granted</Text>
        <Button title="Request Permission" onPress={requestPermission} />
      </View>
    );
  }

  const takePhoto = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        setPhotoUri(photo.uri);
        Alert.alert('Photo taken', `Saved to ${photo.uri}`);
      } catch {
        Alert.alert('Error', 'Failed to take photo');
      }
    }
  };

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const toggleFlash = () => {
    setFlash(current => (current === 'off' ? 'on' : 'off'));
  };

  const onPinchGestureEvent = (event: any) => {
    setScale(event.nativeEvent.scale);
  };

  const onPinchHandlerStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      setScale(1);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        ref={cameraRef}
        facing={facing}
        flash={flash}
      />
      <View style={{ padding: 20, backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
          <Button title={`Flash ${flash === 'on' ? 'ON' : 'OFF'}`} onPress={toggleFlash} />
          <Button title="Flip Camera" onPress={toggleCameraFacing} />
        </View>
        <Button title="Take Photo" onPress={takePhoto} />
        {photoUri && (
          <View style={{ marginTop: 10 }}>
            <Text style={{ color: 'white' }}>Last photo:</Text>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Image source={{ uri: photoUri }} style={{ width: 100, height: 100, marginTop: 5 }} />
            </TouchableOpacity>
          </View>
        )}
      </View>
      <Modal visible={modalVisible} transparent={true} onRequestClose={() => setModalVisible(false)}>
        <View style={{ flex: 1, backgroundColor: 'black' }}>
          <TouchableOpacity style={{ position: 'absolute', top: 40, right: 20, zIndex: 1 }} onPress={() => setModalVisible(false)}>
            <Text style={{ color: 'white', fontSize: 24 }}>✕</Text>
          </TouchableOpacity>
          <PinchGestureHandler
            onGestureEvent={onPinchGestureEvent}
            onHandlerStateChange={onPinchHandlerStateChange}
          >
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Image
                source={{ uri: photoUri! }}
                style={{ width: 300 * scale, height: 300 * scale, resizeMode: 'contain' }}
              />
            </View>
          </PinchGestureHandler>
        </View>
      </Modal>
    </View>
  );
}


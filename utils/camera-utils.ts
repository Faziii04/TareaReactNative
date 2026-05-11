import * as ImagePicker from 'expo-image-picker';
import { Alert, Linking, Platform } from 'react-native';

/**
 * Request camera permissions and open camera
 * Returns the image URI or null if cancelled
 */
export async function takePhoto(): Promise<string | null> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  
  if (!permission.granted) {
    Alert.alert(
      'Permiso de Cámara Requerido',
      'Necesitamos acceso a la cámara para tomar fotografías de tus mascotas.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Configurar', onPress: () => Linking.openSettings() },
      ]
    );
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.8,
  });

  if (result.canceled) return null;
  return result.assets[0].uri;
}

/**
 * Pick an image from the gallery
 */
export async function pickFromGallery(): Promise<string | null> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  
  if (!permission.granted) {
    Alert.alert(
      'Permiso de Galería Requerido',
      'Necesitamos acceso a tu galería para seleccionar imágenes.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Configurar', onPress: () => Linking.openSettings() },
      ]
    );
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.8,
  });

  if (result.canceled) return null;
  return result.assets[0].uri;
}

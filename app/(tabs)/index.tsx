import { ContextMenu } from '@/components/context-menu';
import { MenuOptions } from '@/components/menu-options';
import { dataStore } from '@/src/data/DataStore';
import { pickFromGallery, takePhoto } from '@/utils/camera-utils';
import { getShareMenuOptions } from '@/utils/share-intents';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  // Options Menu
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);

  // Context Menu (long press on logo/emoji area)
  const [contextMenuVisible, setContextMenuVisible] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });

  // Camera & Share
  const [lastPhotoUri, setLastPhotoUri] = useState<string | null>(null);
  const [showPhotoPreview, setShowPhotoPreview] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [shareContent, setShareContent] = useState<{ name: string; body: string } | null>(null);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, [])
  );

  const mascotasCount = dataStore.getAllMascotas().length;
  const doctorsCount = dataStore.getAllDoctors().length;

  // ---- CAMERA HANDLERS ----
  const handleTakePhoto = async () => {
    const uri = await takePhoto();
    if (uri) {
      setLastPhotoUri(uri);
      setShowPhotoPreview(true);
    }
  };

  const handlePickFromGallery = async () => {
    const uri = await pickFromGallery();
    if (uri) {
      setLastPhotoUri(uri);
      setShowPhotoPreview(true);
    }
  };

  const handleSharePhoto = () => {
    if (!lastPhotoUri) return;
    setShareContent({
      name: 'Foto',
      body: '🐾 Te comparto esta foto desde Veterinaria Amigos Fieles 🐾',
    });
    setShowShareMenu(true);
  };

  // ---- LONG PRESS ON LOGO ----
  const handleLogoLongPress = (event: any) => {
    const { pageX, pageY } = event.nativeEvent;
    setContextMenuPosition({ x: pageX, y: pageY });
    setContextMenuVisible(true);
  };

  // ---- OPTIONS MENU ITEMS ----
  const optionsMenuItems = [
    {
      label: '📸 Tomar Foto',
      icon: '📸',
      onPress: handleTakePhoto,
    },
    {
      label: '🖼️ Seleccionar de Galería',
      icon: '🖼️',
      onPress: handlePickFromGallery,
    },
    {
      label: '📋 Ir a Mascotas',
      icon: '🐕',
      onPress: () => router.push('/(tabs)/explore'),
    },
    {
      label: '👨‍⚕️ Gestión de Doctores',
      icon: '👨‍⚕️',
      onPress: () => router.push('/manage-doctors'),
    },
    {
      label: dataStore.isLoggedIn() ? '🚪 Cerrar Sesión' : '🔐 Iniciar Sesión',
      icon: dataStore.isLoggedIn() ? '🚪' : '🔐',
      onPress: () => {
        if (dataStore.isLoggedIn()) {
          dataStore.logout();
          setRefreshKey((k) => k + 1);
        } else {
          router.push('/doctor-login');
        }
      },
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container} key={refreshKey}>

      {/* Welcome Header */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>VETERINARIA</Text>
        <Text style={styles.welcomeSubtitle}>AMIGOS FIELES</Text>
        <View style={styles.divider} />
        <Text style={styles.welcomeText}>
          ¡Bienvenido! Gestiona el historial clínico de tus mascotas
          de manera fácil y rápida.
        </Text>
      </View>


      <TouchableOpacity
        style={styles.imageContainer}
        onLongPress={handleLogoLongPress}
        delayLongPress={500}
        activeOpacity={0.7}
      >
        {lastPhotoUri ? (
          <Image source={{ uri: lastPhotoUri }} style={styles.capturedImage} />
        ) : (
          <Text style={styles.mainEmoji}>🐾</Text>
        )}
        <View style={styles.photoBadge}>
          <Text style={styles.photoBadgeText}>
            {lastPhotoUri ? '📸 Foto' : '🐾 Logo'}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Camera Quick Actions */}
      <View style={styles.cameraRow}>
        <TouchableOpacity style={styles.cameraButton} onPress={handleTakePhoto}>
          <Text style={styles.cameraButtonIcon}>📸</Text>
          <Text style={styles.cameraButtonText}>CÁMARA</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.galleryButton} onPress={handlePickFromGallery}>
          <Text style={styles.cameraButtonIcon}>🖼️</Text>
          <Text style={styles.cameraButtonText}>GALERÍA</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optionsCircleButton}
          onPress={() => setShowOptionsMenu(true)}
        >
          <Text style={styles.optionsCircleText}>☰</Text>
        </TouchableOpacity>
      </View>

      {/* Photo Preview with Share */}
      {showPhotoPreview && lastPhotoUri && (
        <View style={styles.previewCard}>
          <Image source={{ uri: lastPhotoUri }} style={styles.previewImage} />
          <View style={styles.previewActions}>
            <Text style={styles.previewLabel}>📸 Foto Capturada</Text>
            <View style={styles.previewButtons}>
              <TouchableOpacity
                style={styles.previewShareBtn}
                onPress={handleSharePhoto}
              >
                <Text style={styles.previewShareText}>📤 COMPARTIR</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.previewCloseBtn}
                onPress={() => setShowPhotoPreview(false)}
              >
                <Text style={styles.previewCloseText}>✕ CERRAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/register-mascota')}
        >
          <Text style={styles.buttonIcon}>🐶</Text>
          <Text style={styles.buttonText}>REGISTRO DE MASCOTA</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/register-doctor')}
        >
          <Text style={styles.buttonIcon}>👨‍⚕️</Text>
          <Text style={styles.buttonText}>REGISTRO DE DOCTOR</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Status */}
      <View style={styles.statusSection}>
        <View style={styles.statusCard}>
          <Text style={styles.statusNumber}>
            {mascotasCount}
          </Text>
          <Text style={styles.statusLabel}>Mascotas</Text>
        </View>
        <View style={styles.statusCard}>
          <Text style={styles.statusNumber}>
            {doctorsCount}
          </Text>
          <Text style={styles.statusLabel}>Doctores</Text>
        </View>
        <View style={styles.statusCard}>
          <Text style={styles.statusNumber}>
            {dataStore.isLoggedIn() ? '1' : '0'}
          </Text>
          <Text style={styles.statusLabel}>Sesión</Text>
        </View>
      </View>

      {/* Extra Buttons */}
      <View style={styles.extraButtons}>
        <TouchableOpacity
          style={styles.ghostButton}
          onPress={() => router.push('/doctor-login')}
        >
          <Text style={styles.ghostButtonText}>INICIAR SESIÓN DOCTOR</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.ghostButton}
          onPress={() => router.push('/manage-doctors')}
        >
          <Text style={styles.ghostButtonText}>GESTIONAR DOCTORES</Text>
        </TouchableOpacity>
      </View>

      {/* ===== OPTIONS MENU ===== */}
      <MenuOptions
        visible={showOptionsMenu}
        onClose={() => setShowOptionsMenu(false)}
        title="MENÚ CREATIVO"
        options={optionsMenuItems}
      />

      {/* ===== CONTEXT MENU (long press on logo) ===== */}
      <ContextMenu
        visible={contextMenuVisible}
        position={contextMenuPosition}
        onClose={() => setContextMenuVisible(false)}
        actions={[
          {
            label: 'Tomar Foto',
            icon: '📸',
            onPress: handleTakePhoto,
          },
          {
            label: 'Seleccionar Imagen',
            icon: '🖼️',
            onPress: handlePickFromGallery,
          },
          {
            label: 'Registrar Mascota',
            icon: '🐶',
            onPress: () => router.push('/register-mascota'),
          },
          {
            label: 'Ver Mascotas',
            icon: '📋',
            onPress: () => router.push('/(tabs)/explore'),
          },
          {
            label: dataStore.isLoggedIn() ? 'Cerrar Sesión' : 'Iniciar Sesión',
            icon: dataStore.isLoggedIn() ? '🚪' : '🔐',
            destructive: dataStore.isLoggedIn() ? true : false,
            onPress: () => {
              if (dataStore.isLoggedIn()) {
                dataStore.logout();
                setRefreshKey((k) => k + 1);
              } else {
                router.push('/doctor-login');
              }
            },
          },
        ]}
      />

      {/* ===== SHARE MENU (photo) ===== */}
      <MenuOptions
        visible={showShareMenu}
        onClose={() => setShowShareMenu(false)}
        title={shareContent ? `Compartir Foto` : 'Compartir'}
        options={
          shareContent
            ? getShareMenuOptions(
                {
                  subject: '🐾 Foto - Veterinaria Amigos Fieles',
                  body: shareContent.body,
                },
                () => setShowShareMenu(false)
              )
            : []
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f0f4f8',
  },
  welcomeSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1a5276',
    letterSpacing: 2,
  },
  welcomeSubtitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2e86c1',
    letterSpacing: 4,
    marginTop: 4,
  },
  divider: {
    width: 60,
    height: 3,
    backgroundColor: '#2e86c1',
    borderRadius: 2,
    marginVertical: 12,
  },
  welcomeText: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 12,
    position: 'relative',
  },
  mainEmoji: {
    fontSize: 64,
  },
  capturedImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#2e86c1',
  },
  photoBadge: {
    position: 'absolute',
    bottom: -4,
    right: '30%',
    backgroundColor: '#1a5276',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  photoBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  // Camera Row
  cameraRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 18,
  },
  cameraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#27ae60',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    gap: 6,
    elevation: 3,
  },
  galleryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8e44ad',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    gap: 6,
    elevation: 3,
  },
  cameraButtonIcon: {
    fontSize: 16,
  },
  cameraButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  optionsCircleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1a5276',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  optionsCircleText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
  },
  // Preview card
  previewCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  previewImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  previewActions: {
    padding: 14,
  },
  previewLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  previewButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  previewShareBtn: {
    flex: 1,
    backgroundColor: '#2e86c1',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  previewShareText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },
  previewCloseBtn: {
    flex: 1,
    backgroundColor: '#95a5a6',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  previewCloseText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
  },
  buttonsContainer: {
    gap: 14,
    marginBottom: 24,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2e86c1',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a5276',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  buttonIcon: {
    fontSize: 24,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
  },
  statusSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statusCard: {
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    minWidth: 90,
  },
  statusNumber: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1a5276',
  },
  statusLabel: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
    fontWeight: '600',
  },
  extraButtons: {
    gap: 10,
  },
  ghostButton: {
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#2e86c1',
    alignItems: 'center',
  },
  ghostButtonText: {
    color: '#2e86c1',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
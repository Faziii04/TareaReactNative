import { MenuOptions } from '@/components/menu-options';
import { dataStore } from '@/src/data/DataStore';
import { Mascota } from '@/src/models/Mascota';
import { pickFromGallery, takePhoto } from '@/utils/camera-utils';
import { getShareMenuOptions } from '@/utils/share-intents';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function RegisterMascotaScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [color, setColor] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');

  // Menu states
  const [showPopupMenu, setShowPopupMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  // Photo state
  const [petPhoto, setPetPhoto] = useState<string | null>(null);

  const handleTakePhoto = async () => {
    const uri = await takePhoto();
    if (uri) setPetPhoto(uri);
  };

  const handlePickPhoto = async () => {
    const uri = await pickFromGallery();
    if (uri) setPetPhoto(uri);
  };

  const handleRegister = () => {
    if (!name || !species || !ownerName) {
      Alert.alert('Error', 'Nombre, especie y dueño son obligatorios.');
      return;
    }

    const id = Date.now().toString();
    const mascota = new Mascota(
      id,
      name,
      species,
      breed || 'No especificada',
      parseInt(age) || 0,
      parseFloat(weight) || 0,
      parseFloat(height) || 0,
      ownerName,
      ownerPhone,
      color || 'No especificado'
    );

    dataStore.addMascota(mascota);
    Alert.alert('Éxito', 'Mascota "' + name + '" registrada correctamente.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  const clearForm = () => {
    setName('');
    setSpecies('');
    setBreed('');
    setAge('');
    setWeight('');
    setHeight('');
    setColor('');
    setOwnerName('');
    setOwnerPhone('');
    setPetPhoto(null);
  };

  const shareBody = `
🐾 NUEVO REGISTRO DE MASCOTA 🐾

Nombre: ${name || '—'}
Especie: ${species || '—'}
Raza: ${breed || '—'}
Edad: ${age || '—'} años
Peso: ${weight || '—'} kg
Altura: ${height || '—'} cm
Color: ${color || '—'}
Dueño: ${ownerName || '—'}
Teléfono: ${ownerPhone || '—'}

--- Veterinaria Amigos Fieles ---`;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header with Popup Menu button */}
      <View style={styles.topBar}>
        <Text style={styles.pageTitle}>📝 REGISTRO DE MASCOTA</Text>
        <TouchableOpacity
          style={styles.menuCircle}
          onPress={() => setShowPopupMenu(true)}
        >
          <Text style={styles.menuCircleText}>☰</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        {/* Camera Section */}
        <View style={styles.photoSection}>
          <TouchableOpacity style={styles.photoCircle} onPress={handleTakePhoto}>
            {petPhoto ? (
              <Image source={{ uri: petPhoto }} style={styles.photoImage} />
            ) : (
              <Text style={styles.photoPlaceholder}>📸</Text>
            )}
          </TouchableOpacity>
          <Text style={styles.photoHint}>Toca para tomar foto</Text>
          <TouchableOpacity style={styles.photoGalleryBtn} onPress={handlePickPhoto}>
            <Text style={styles.photoGalleryText}>🖼️ Galería</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>DATOS DE LA MASCOTA</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Nombre *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ej: Max"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Especie *</Text>
          <TextInput
            style={styles.input}
            value={species}
            onChangeText={setSpecies}
            placeholder="Ej: Perro, Gato, Conejo"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Raza</Text>
          <TextInput
            style={styles.input}
            value={breed}
            onChangeText={setBreed}
            placeholder="Ej: Labrador, Siamés"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Edad (años)</Text>
            <TextInput
              style={styles.input}
              value={age}
              onChangeText={setAge}
              placeholder="0"
              keyboardType="numeric"
              placeholderTextColor="#aaa"
            />
          </View>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
              placeholder="0.0"
              keyboardType="decimal-pad"
              placeholderTextColor="#aaa"
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Altura (cm)</Text>
            <TextInput
              style={styles.input}
              value={height}
              onChangeText={setHeight}
              placeholder="0.0"
              keyboardType="decimal-pad"
              placeholderTextColor="#aaa"
            />
          </View>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Color</Text>
            <TextInput
              style={styles.input}
              value={color}
              onChangeText={setColor}
              placeholder="Ej: Marrón"
              placeholderTextColor="#aaa"
            />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>DATOS DEL DUEÑO</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Nombre del Dueño *</Text>
          <TextInput
            style={styles.input}
            value={ownerName}
            onChangeText={setOwnerName}
            placeholder="Nombre completo"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Teléfono</Text>
          <TextInput
            style={styles.input}
            value={ownerPhone}
            onChangeText={setOwnerPhone}
            placeholder="Ej: 3001234567"
            keyboardType="phone-pad"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Action buttons row */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.submitButton} onPress={handleRegister}>
            <Text style={styles.submitText}>REGISTRAR</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={() => setShowShareMenu(true)}
          >
            <Text style={styles.shareButtonText}>📤 COMPARTIR</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ===== POPUP MENU (Options) ===== */}
      <MenuOptions
        visible={showPopupMenu}
        onClose={() => setShowPopupMenu(false)}
        title="📋 MENÚ RÁPIDO"
        options={[
          {
            label: '📸 Tomar Foto',
            icon: '📸',
            onPress: handleTakePhoto,
          },
          {
            label: '🖼️ Elegir de Galería',
            icon: '🖼️',
            onPress: handlePickPhoto,
          },
          {
            label: '📤 Compartir Formulario',
            icon: '📤',
            onPress: () => setShowShareMenu(true),
          },
          {
            label: '🐾 Ver Mascotas',
            icon: '🐕',
            onPress: () => router.push('/(tabs)/explore'),
          },
          {
            label: '🧹 Limpiar Campos',
            icon: '🧹',
            onPress: clearForm,
          },
        ]}
      />

      {/* ===== SHARE MENU (Intents) ===== */}
      <MenuOptions
        visible={showShareMenu}
        onClose={() => setShowShareMenu(false)}
        title="📤 Compartir Registro"
        options={getShareMenuOptions(
          {
            subject: `🐾 Nuevo registro: ${name || 'Mascota'} - Veterinaria Amigos Fieles`,
            body: shareBody,
          },
          () => setShowShareMenu(false)
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1a5276',
    letterSpacing: 0.5,
  },
  menuCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1a5276',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  menuCircleText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#eaf2f8',
    borderRadius: 16,
    padding: 16,
  },
  photoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#2e86c1',
    marginBottom: 8,
    overflow: 'hidden',
  },
  photoImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  photoPlaceholder: {
    fontSize: 36,
  },
  photoHint: {
    fontSize: 12,
    color: '#777',
    fontWeight: '600',
  },
  photoGalleryBtn: {
    marginTop: 6,
    backgroundColor: '#8e44ad',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  photoGalleryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1a5276',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#555',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#d5dbdb',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#fafafa',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#2e86c1',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  submitText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
});

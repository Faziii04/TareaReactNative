import { MenuOptions } from '@/components/menu-options';
import { dataStore } from '@/src/data/DataStore';
import { Doctor } from '@/src/models/Doctor';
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
  View
} from 'react-native';

export default function RegisterDoctorScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [phone, setPhone] = useState('');

  // Menu states
  const [showPopupMenu, setShowPopupMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  // Photo
  const [doctorPhoto, setDoctorPhoto] = useState<string | null>(null);

  const handleTakePhoto = async () => {
    const uri = await takePhoto();
    if (uri) setDoctorPhoto(uri);
  };

  const handlePickPhoto = async () => {
    const uri = await pickFromGallery();
    if (uri) setDoctorPhoto(uri);
  };

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Nombre, email y contraseña son obligatorios.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    const existing = dataStore.findDoctorByEmail(email);
    if (existing) {
      Alert.alert('Error', 'Ya existe un doctor con ese email.');
      return;
    }

    const id = Date.now().toString();
    const doctor = new Doctor(
      id,
      name,
      email,
      password,
      specialty || 'General',
      licenseNumber || 'Sin especificar',
      phone || ''
    );

    dataStore.addDoctor(doctor);
    Alert.alert('Éxito', `Doctor "${name}" registrado correctamente.`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  const clearForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setSpecialty('');
    setLicenseNumber('');
    setPhone('');
    setDoctorPhoto(null);
  };

  const shareBody = `
👨‍⚕️ NUEVO REGISTRO DE DOCTOR 👨‍⚕️

Nombre: ${name || '—'}
Email: ${email || '—'}
Especialidad: ${specialty || '—'}
Cédula: ${licenseNumber || '—'}
Teléfono: ${phone || '—'}

--- Veterinaria Amigos Fieles ---`;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header with Popup Menu button */}
      <View style={styles.topBar}>
        <Text style={styles.pageTitle}>👨‍⚕️ REGISTRO DE DOCTOR</Text>
        <TouchableOpacity
          style={styles.menuCircle}
          onPress={() => setShowPopupMenu(true)}
        >
          <Text style={styles.menuCircleText}>☰</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        {/* Photo section */}
        <View style={styles.photoSection}>
          <TouchableOpacity style={styles.photoCircle} onPress={handleTakePhoto}>
            {doctorPhoto ? (
              <Image source={{ uri: doctorPhoto }} style={styles.photoImage} />
            ) : (
              <Text style={styles.photoPlaceholder}>👨‍⚕️</Text>
            )}
          </TouchableOpacity>
          <Text style={styles.photoHint}>Toca para tomar foto</Text>
          <TouchableOpacity style={styles.photoGalleryBtn} onPress={handlePickPhoto}>
            <Text style={styles.photoGalleryText}>🖼️ Galería</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>DATOS DEL DOCTOR</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Nombre Completo *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ej: Dr. Juan Pérez"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Ej: juan@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Contraseña *</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Mínimo 6 caracteres"
            secureTextEntry
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Confirmar Contraseña *</Text>
          <TextInput
            style={styles.input}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repite la contraseña"
            secureTextEntry
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Especialidad</Text>
          <TextInput
            style={styles.input}
            value={specialty}
            onChangeText={setSpecialty}
            placeholder="Ej: Cirugía, Dermatología"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Cédula Profesional</Text>
            <TextInput
              style={styles.input}
              value={licenseNumber}
              onChangeText={setLicenseNumber}
              placeholder="Número"
              placeholderTextColor="#aaa"
            />
          </View>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="3001234567"
              keyboardType="phone-pad"
              placeholderTextColor="#aaa"
            />
          </View>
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
        title="👨‍⚕️ MENÚ RÁPIDO"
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
            label: '📤 Compartir Registro',
            icon: '📤',
            onPress: () => setShowShareMenu(true),
          },
          {
            label: '🔐 Iniciar Sesión',
            icon: '🔐',
            onPress: () => router.push('/doctor-login'),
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
            subject: `👨‍⚕️ Nuevo doctor: ${name || 'Doctor'} - Veterinaria Amigos Fieles`,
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
    backgroundColor: '#fef9e7',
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
    borderColor: '#f39c12',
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
    backgroundColor: '#1a5276',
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

import { dataStore } from '@/src/data/DataStore';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, [])
  );

  const mascotasCount = dataStore.getAllMascotas().length;
  const doctorsCount = dataStore.getAllDoctors().length;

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

      {/* Image placeholder */}
      <View style={styles.imageContainer}>
        <Text style={styles.mainEmoji}>🐾</Text>
      </View>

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
  },
  mainEmoji: {
    fontSize: 64,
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
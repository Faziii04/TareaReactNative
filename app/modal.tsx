import { MenuOptions } from '@/components/menu-options';
import { dataStore } from '@/src/data/DataStore';
import { getShareMenuOptions } from '@/utils/share-intents';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ModalScreen() {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const mascotasCount = dataStore.getAllMascotas().length;
  const doctorsCount = dataStore.getAllDoctors().length;

  return (
    <View style={styles.container}>
      {/* Header with menu */}
      <View style={styles.topBar}>
        <Text style={styles.title}>🐾 ACERCA DE</Text>
        <TouchableOpacity
          style={styles.menuCircle}
          onPress={() => setShowMenu(true)}
        >
          <Text style={styles.menuCircleText}>☰</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.emoji}>🐾</Text>
        <Text style={styles.appName}>VETERINARIA AMIGOS FIELES</Text>
        <Text style={styles.version}>v1.0.0</Text>

        <View style={styles.infoCards}>
          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>{mascotasCount}</Text>
            <Text style={styles.infoLabel}>Mascotas</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>{doctorsCount}</Text>
            <Text style={styles.infoLabel}>Doctores</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>
              {dataStore.isLoggedIn() ? '✓' : '✗'}
            </Text>
            <Text style={styles.infoLabel}>Sesión</Text>
          </View>
        </View>

        <Text style={styles.description}>
          Aplicación para la gestión del historial clínico de mascotas.
          Permite registrar mascotas, doctores, agregar consultas y
          compartir información a través de múltiples plataformas.
        </Text>

        <View style={styles.featuresList}>
          <Text style={styles.featureItem}>📷 Cámara y galería</Text>
          <Text style={styles.featureItem}>📤 Intents: Email, WhatsApp, Facebook</Text>
          <Text style={styles.featureItem}>📋 Menús: Options, Context, Popup</Text>
          <Text style={styles.featureItem}>📜 Historial clínico completo</Text>
        </View>

        <TouchableOpacity
          style={styles.shareBtn}
          onPress={() => setShowShareMenu(true)}
        >
          <Text style={styles.shareBtnText}>📤 COMPARTIR APP</Text>
        </TouchableOpacity>

        <Link href="/" dismissTo style={styles.link}>
          <Text style={styles.linkText}>← Volver al Inicio</Text>
        </Link>
      </View>

      {/* Popup Menu */}
      <MenuOptions
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        title="⚙️ OPCIONES"
        options={[
          {
            label: '🏠 Ir al Inicio',
            icon: '🏠',
            onPress: () => router.push('/(tabs)'),
          },
          {
            label: '🐾 Ver Mascotas',
            icon: '🐕',
            onPress: () => router.push('/(tabs)/explore'),
          },
          {
            label: '📤 Compartir App',
            icon: '📤',
            onPress: () => setShowShareMenu(true),
          },
        ]}
      />

      {/* Share Menu */}
      <MenuOptions
        visible={showShareMenu}
        onClose={() => setShowShareMenu(false)}
        title="📤 Compartir App"
        options={getShareMenuOptions(
          {
            subject: '🐾 Veterinaria Amigos Fieles - App',
            body: `🐾 Te recomiendo la app Veterinaria Amigos Fieles 🐾

Gestiona el historial clínico de tus mascotas de forma fácil y rápida.
¡Descárgala ya!`,
          },
          () => setShowShareMenu(false)
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
    padding: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1a5276',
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
  content: {
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 8,
  },
  appName: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1a5276',
    textAlign: 'center',
    letterSpacing: 1,
  },
  version: {
    fontSize: 14,
    color: '#999',
    marginBottom: 20,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    elevation: 2,
    minWidth: 80,
  },
  infoNumber: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1a5276',
  },
  infoLabel: {
    fontSize: 11,
    color: '#777',
    fontWeight: '600',
    marginTop: 2,
  },
  description: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  featuresList: {
    alignSelf: 'stretch',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 1,
  },
  featureItem: {
    fontSize: 14,
    color: '#555',
    paddingVertical: 4,
    fontWeight: '600',
  },
  shareBtn: {
    backgroundColor: '#2e86c1',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 30,
    elevation: 3,
    marginBottom: 16,
  },
  shareBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
  },
  link: {
    paddingVertical: 10,
  },
  linkText: {
    color: '#2e86c1',
    fontSize: 14,
    fontWeight: '700',
  },
});

import { MenuOptions } from '@/components/menu-options';
import { dataStore } from '@/src/data/DataStore';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function DoctorLoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa email y contraseña.');
      return;
    }

    const success = dataStore.login(email, password);
    if (success) {
      Alert.alert(
        'Bienvenido',
        `Has iniciado sesión como ${dataStore.currentDoctor?.name}`,
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } else {
      Alert.alert('Error', 'Email o contraseña incorrectos.');
    }
  };

  const quickFill = () => {
    const doctors = dataStore.getAllDoctors();
    if (doctors.length > 0) {
      setEmail(doctors[0].email);
      setPassword(doctors[0].password);
    } else {
      Alert.alert('Info', 'No hay doctores registrados. Regístrate primero.');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header with menu */}
      <View style={styles.topBar}>
        <Text style={styles.pageTitle}>🔐 ACCESO DOCTOR</Text>
        <TouchableOpacity
          style={styles.menuCircle}
          onPress={() => setShowMenu(true)}
        >
          <Text style={styles.menuCircleText}>☰</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.headerSection}>
          <Text style={styles.icon}>🔐</Text>
          <Text style={styles.title}>INICIAR SESIÓN</Text>
          <Text style={styles.subtitle}>Accede como doctor para gestionar historiales</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="doctor@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••"
            secureTextEntry
            placeholderTextColor="#aaa"
          />
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>INGRESAR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.ghostButton}
          onPress={() => router.push('/register-doctor')}
        >
          <Text style={styles.ghostText}>¿No tienes cuenta? REGÍSTRATE</Text>
        </TouchableOpacity>
      </View>

      {/* ===== POPUP MENU ===== */}
      <MenuOptions
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        title="🔐 OPCIONES"
        options={[
          {
            label: '⚡ Rellenar Datos Rápidos',
            icon: '⚡',
            onPress: quickFill,
          },
          {
            label: '👨‍⚕️ Registrarse',
            icon: '👨‍⚕️',
            onPress: () => router.push('/register-doctor'),
          },
          {
            label: '👥 Ver Doctores',
            icon: '👥',
            onPress: () => router.push('/manage-doctors'),
          },
          {
            label: '🏠 Ir al Inicio',
            icon: '🏠',
            onPress: () => router.back(),
          },
        ]}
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
    marginBottom: 20,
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
  form: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  icon: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1a5276',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 6,
    textAlign: 'center',
  },
  field: {
    marginBottom: 16,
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
  loginButton: {
    backgroundColor: '#2e86c1',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
  },
  ghostButton: {
    marginTop: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  ghostText: {
    color: '#2e86c1',
    fontSize: 13,
    fontWeight: '700',
  },
});

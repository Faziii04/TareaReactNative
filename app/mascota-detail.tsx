import { ContextMenu } from '@/components/context-menu';
import { MenuOptions } from '@/components/menu-options';
import { dataStore } from '@/src/data/DataStore';
import { HistorialEntry } from '@/src/models/Mascota';
import { pickFromGallery, takePhoto } from '@/utils/camera-utils';
import { getShareMenuOptions } from '@/utils/share-intents';
import { useLocalSearchParams, useRouter } from 'expo-router';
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

export default function MascotaDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();

  // If no ID passed, allow selecting from a list or adding new history directly
  const [selectedMascotaId, setSelectedMascotaId] = useState<string | undefined>(params.id);
  const [showForm, setShowForm] = useState(false);

  // Historial form fields
  const [diagnosis, setDiagnosis] = useState('');
  const [description, setDescription] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [temperature, setTemperature] = useState('');
  const [medication, setMedication] = useState('');
  const [notes, setNotes] = useState('');

    // Menu states
  const [showPopupMenu, setShowPopupMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [shareContent, setShareContent] = useState<{ subject: string; body: string } | null>(null);

  // Context menu on historial entries
  const [contextMenuVisible, setContextMenuVisible] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });
  const [contextMenuEntry, setContextMenuEntry] = useState<HistorialEntry | null>(null);

  // Camera / photo
  const [petPhoto, setPetPhoto] = useState<string | null>(null);

  const mascotas = dataStore.getAllMascotas();
  const selectedMascota = selectedMascotaId ? dataStore.getMascota(selectedMascotaId) : null;

  const resetForm = () => {
    setDiagnosis('');
    setDescription('');
    setWeight('');
    setHeight('');
    setTemperature('');
    setMedication('');
    setNotes('');
  };

  const handleTakePhoto = async () => {
    const uri = await takePhoto();
    if (uri) setPetPhoto(uri);
  };

  const handlePickPhoto = async () => {
    const uri = await pickFromGallery();
    if (uri) setPetPhoto(uri);
  };

  const handleShareMascota = () => {
    if (!selectedMascota) return;
    const body = `
🐾 *${selectedMascota.name}* 🐾

Especie: ${selectedMascota.species}
Raza: ${selectedMascota.breed}
Edad: ${selectedMascota.age} años
Peso: ${selectedMascota.weight} kg
Altura: ${selectedMascota.height} cm
Color: ${selectedMascota.color}
Dueño: ${selectedMascota.ownerName}
Teléfono: ${selectedMascota.ownerPhone || 'N/A'}
Consultas: ${selectedMascota.historial.length}

--- Veterinaria Amigos Fieles ---`;
    setShareContent({
      subject: `🐾 ${selectedMascota.name} - Veterinaria Amigos Fieles`,
      body,
    });
    setShowShareMenu(true);
  };

  const handleShareHistorialEntry = (entry: HistorialEntry) => {
    if (!selectedMascota) return;
    const body = `
📋 CONSULTA VETERINARIA

Mascota: ${selectedMascota.name}
Fecha: ${entry.date}
Diagnóstico: ${entry.diagnosis}
Descripción: ${entry.description}
${entry.weight ? `⚖️ Peso: ${entry.weight} kg` : ''}
${entry.height ? `📏 Altura: ${entry.height} cm` : ''}
${entry.temperature ? `🌡️ Temperatura: ${entry.temperature}°C` : ''}
${entry.medication ? `💊 Medicación: ${entry.medication}` : ''}
${entry.notes ? `📝 Notas: ${entry.notes}` : ''}

--- Veterinaria Amigos Fieles ---`;
    setShareContent({
      subject: `📋 Consulta: ${entry.diagnosis} - ${selectedMascota.name}`,
      body,
    });
    setShowShareMenu(true);
  };

  const handleAddHistorial = () => {
    if (!selectedMascotaId) {
      Alert.alert('Error', 'Selecciona una mascota primero.');
      return;
    }
    if (!diagnosis || !description) {
      Alert.alert('Error', 'Diagnóstico y descripción son obligatorios.');
      return;
    }
    if (!dataStore.isLoggedIn()) {
      Alert.alert('Error', 'Debes iniciar sesión como doctor para agregar historiales.');
      return;
    }

    const entry: HistorialEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      diagnosis,
      description,
      weight: parseFloat(weight) || selectedMascota?.weight || 0,
      height: parseFloat(height) || selectedMascota?.height || 0,
      temperature: temperature ? parseFloat(temperature) : undefined,
      medication: medication || undefined,
      notes: notes || undefined,
      doctorId: dataStore.currentDoctor?.id || '',
    };

    const mascota = dataStore.getMascota(selectedMascotaId);
    if (mascota) {
      mascota.addHistorialEntry(entry);
      dataStore.updateMascota(selectedMascotaId, { historial: mascota.historial });
    }

    Alert.alert('Éxito', 'Historial clínico agregado correctamente.');
    resetForm();
    setShowForm(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Header with Popup Menu */}
      <View style={styles.topBar}>
        <Text style={styles.pageTitle}>📋 HISTORIAL CLÍNICO</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={handleTakePhoto}
          >
            <Text style={styles.iconButtonText}>📸</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuCircle}
            onPress={() => setShowPopupMenu(true)}
          >
            <Text style={styles.menuCircleText}>☰</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Pet Photo */}
      {petPhoto && (
        <View style={styles.photoBanner}>
          <Image source={{ uri: petPhoto }} style={styles.photoBannerImg} />
        </View>
      )}

      {/* Select mascota */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🐾 SELECCIONAR MASCOTA</Text>
        {mascotas.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No hay mascotas registradas.</Text>
            <TouchableOpacity
              style={styles.ghostButton}
              onPress={() => router.push('/register-mascota')}
            >
              <Text style={styles.ghostButtonText}>REGISTRAR MASCOTA</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.petScroll}>
            {mascotas.map((m) => (
              <TouchableOpacity
                key={m.id}
                style={[
                  styles.petChip,
                  selectedMascotaId === m.id && styles.petChipActive,
                ]}
                onPress={() => {
                  setSelectedMascotaId(m.id);
                  setShowForm(false);
                }}
              >
                <Text style={styles.petChipEmoji}>
                  {m.species.toLowerCase() === 'perro'
                    ? '🐕'
                    : m.species.toLowerCase() === 'gato'
                    ? '🐈'
                    : '🐾'}
                </Text>
                <Text
                  style={[
                    styles.petChipName,
                    selectedMascotaId === m.id && styles.petChipNameActive,
                  ]}
                >
                  {m.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Selected mascota info */}
      {selectedMascota && (
        <View style={styles.mascotaInfo}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nombre:</Text>
            <Text style={styles.infoValue}>{selectedMascota.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Especie:</Text>
            <Text style={styles.infoValue}>{selectedMascota.species}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Raza:</Text>
            <Text style={styles.infoValue}>{selectedMascota.breed}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Dueño:</Text>
            <Text style={styles.infoValue}>{selectedMascota.ownerName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Peso:</Text>
            <Text style={styles.infoValue}>{selectedMascota.weight} kg</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Altura:</Text>
            <Text style={styles.infoValue}>{selectedMascota.height} cm</Text>
          </View>
        </View>
      )}

            {/* Floating buttons row */}
      {selectedMascota && (
        <View style={styles.fabRow}>
          <TouchableOpacity
            style={styles.fabSecondary}
            onPress={handleShareMascota}
          >
            <Text style={styles.fabSecondaryIcon}>📤</Text>
            <Text style={styles.fabSecondaryText}>COMPARTIR</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.fab}
            onPress={() => {
              if (!dataStore.isLoggedIn()) {
                Alert.alert(
                  'Inicio de Sesión Requerido',
                  'Debes iniciar sesión como doctor para agregar un historial clínico.',
                  [
                    { text: 'Cancelar', style: 'cancel' },
                    { text: 'Iniciar Sesión', onPress: () => router.push('/doctor-login') },
                  ]
                );
                return;
              }
              setShowForm(!showForm);
            }}
          >
            <Text style={styles.fabIcon}>{showForm ? '✕' : '➕'}</Text>
            <Text style={styles.fabText}>
              {showForm ? 'CERRAR' : 'HISTORIAL'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Historial form (shown when FAB is toggled) */}
      {showForm && selectedMascota && (
        <View style={styles.form}>
          <Text style={styles.formTitle}>📋 NUEVO HISTORIAL CLÍNICO</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Diagnóstico *</Text>
            <TextInput
              style={styles.input}
              value={diagnosis}
              onChangeText={setDiagnosis}
              placeholder="Ej: Infección respiratoria"
              placeholderTextColor="#aaa"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Descripción de la dolencia *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe los síntomas y la dolencia..."
              placeholderTextColor="#aaa"
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>Peso (kg)</Text>
              <TextInput
                style={styles.input}
                value={weight}
                onChangeText={setWeight}
                placeholder={selectedMascota.weight.toString()}
                keyboardType="decimal-pad"
                placeholderTextColor="#aaa"
              />
            </View>
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>Altura (cm)</Text>
              <TextInput
                style={styles.input}
                value={height}
                onChangeText={setHeight}
                placeholder={selectedMascota.height.toString()}
                keyboardType="decimal-pad"
                placeholderTextColor="#aaa"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>Temperatura (°C)</Text>
              <TextInput
                style={styles.input}
                value={temperature}
                onChangeText={setTemperature}
                placeholder="Ej: 38.5"
                keyboardType="decimal-pad"
                placeholderTextColor="#aaa"
              />
            </View>
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>Medicación</Text>
              <TextInput
                style={styles.input}
                value={medication}
                onChangeText={setMedication}
                placeholder="Ej: Amoxicilina"
                placeholderTextColor="#aaa"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Notas adicionales</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={notes}
              onChangeText={setNotes}
              placeholder="Cualquier observación extra..."
              placeholderTextColor="#aaa"
              multiline
              numberOfLines={3}
            />
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleAddHistorial}>
            <Text style={styles.submitText}>GUARDAR HISTORIAL</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Historial list */}
      {selectedMascota && selectedMascota.historial.length > 0 && (
        <View style={styles.historialSection}>
          <Text style={styles.sectionTitle}>
            📜 HISTORIAL CLÍNICO ({selectedMascota.historial.length})
          </Text>
                    {selectedMascota.historial.map((entry) => (
            <TouchableOpacity
              key={entry.id}
              style={styles.historialCard}
              activeOpacity={0.7}
              onLongPress={(event) => {
                const { pageX, pageY } = event.nativeEvent;
                setContextMenuEntry(entry);
                setContextMenuPosition({ x: pageX, y: pageY });
                setContextMenuVisible(true);
              }}
              delayLongPress={500}
            >
              <View style={styles.historialHeader}>
                <Text style={styles.historialDate}>{entry.date}</Text>
                <Text style={styles.historialDiagnosis}>{entry.diagnosis}</Text>
              </View>
              <Text style={styles.historialDesc}>{entry.description}</Text>
              <View style={styles.historialDetails}>
                {entry.weight > 0 && (
                  <Text style={styles.detail}>⚖️ {entry.weight} kg</Text>
                )}
                {entry.height > 0 && (
                  <Text style={styles.detail}>📏 {entry.height} cm</Text>
                )}
                {entry.temperature && (
                  <Text style={styles.detail}>🌡️ {entry.temperature}°C</Text>
                )}
                {entry.medication && (
                  <Text style={styles.detail}>💊 {entry.medication}</Text>
                )}
              </View>
              {entry.notes && (
                <Text style={styles.historialNotes}>📝 {entry.notes}</Text>
              )}
              <Text style={styles.longPressHint}>Mantén presionado para opciones</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
          {/* ===== POPUP MENU (Options) ===== */}
      <MenuOptions
        visible={showPopupMenu}
        onClose={() => setShowPopupMenu(false)}
        title="📋 MENÚ DE OPCIONES"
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
            label: selectedMascota ? '📤 Compartir Mascota' : '📤 Compartir',
            icon: '📤',
            onPress: () => {
              if (selectedMascota) handleShareMascota();
              else Alert.alert('Info', 'Selecciona una mascota primero.');
            },
          },
          {
            label: '🐾 Registrar Mascota',
            icon: '🐶',
            onPress: () => router.push('/register-mascota'),
          },
          {
            label: '👨‍⚕️ Doctores',
            icon: '👨‍⚕️',
            onPress: () => router.push('/manage-doctors'),
          },
        ]}
      />

      {/* ===== CONTEXT MENU (Long press on historial entry) ===== */}
      <ContextMenu
        visible={contextMenuVisible}
        position={contextMenuPosition}
        onClose={() => setContextMenuVisible(false)}
        actions={
          contextMenuEntry
            ? [
                {
                  label: '📤 Compartir Consulta',
                  icon: '📤',
                  onPress: () => handleShareHistorialEntry(contextMenuEntry),
                },
                {
                  label: '📋 Copiar Diagnóstico',
                  icon: '📋',
                  onPress: () => {
                    Alert.alert(
                      'Diagnóstico',
                      contextMenuEntry.diagnosis
                    );
                  },
                },
              ]
            : []
        }
      />

      {/* ===== SHARE MENU (Intents) ===== */}
      <MenuOptions
        visible={showShareMenu}
        onClose={() => setShowShareMenu(false)}
        title="📤 Compartir Información"
        options={
          shareContent
            ? getShareMenuOptions(
                {
                  subject: shareContent.subject,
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
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  // Top bar and header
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
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#8e44ad',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  iconButtonText: {
    fontSize: 18,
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
  photoBanner: {
    alignItems: 'center',
    marginBottom: 12,
  },
  photoBannerImg: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1a5276',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#777',
    marginBottom: 12,
  },
  ghostButton: {
    backgroundColor: '#2e86c1',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  ghostButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
  },
  petScroll: {
    marginBottom: 8,
  },
  petChip: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#d5dbdb',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  petChipActive: {
    borderColor: '#2e86c1',
    backgroundColor: '#eaf2f8',
  },
  petChipEmoji: {
    fontSize: 20,
  },
  petChipName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#555',
  },
  petChipNameActive: {
    color: '#1a5276',
  },
  mascotaInfo: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#777',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
  },
    // Fab buttons row
  fabRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  fab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#27ae60',
    paddingVertical: 14,
    borderRadius: 30,
    gap: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  fabIcon: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '900',
  },
  fabText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
  fabSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2e86c1',
    paddingVertical: 14,
    borderRadius: 30,
    gap: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  fabSecondaryIcon: {
    fontSize: 18,
  },
  fabSecondaryText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
  // Form
  form: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#27ae60',
    marginBottom: 14,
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
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  submitButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  submitText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
  },
  // Historial
  historialSection: {
    marginTop: 8,
  },
  historialCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2e86c1',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  historialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historialDate: {
    fontSize: 11,
    color: '#999',
    fontWeight: '600',
  },
  historialDiagnosis: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1a5276',
    flex: 1,
    textAlign: 'right',
    marginLeft: 8,
  },
  historialDesc: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    marginBottom: 8,
  },
  historialDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 6,
  },
  detail: {
    fontSize: 12,
    color: '#777',
    fontWeight: '600',
    backgroundColor: '#f0f8ff',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
    historialNotes: {
    fontSize: 13,
    color: '#888',
    fontStyle: 'italic',
    marginTop: 4,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  longPressHint: {
    fontSize: 10,
    color: '#bbb',
    marginTop: 8,
    textAlign: 'right',
    fontStyle: 'italic',
  },
});

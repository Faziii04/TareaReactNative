import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { dataStore } from '@/src/data/DataStore';
import { Doctor } from '@/src/models/Doctor';

export default function ManageDoctorsScreen() {
  const router = useRouter();
  const [doctors, setDoctors] = useState(dataStore.getAllDoctors());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editSpecialty, setEditSpecialty] = useState('');
  const [editPhone, setEditPhone] = useState('');

  const refreshList = () => {
    setDoctors(dataStore.getAllDoctors());
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      'Eliminar Doctor',
      `¿Estás seguro de eliminar a ${name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            dataStore.deleteDoctor(id);
            refreshList();
          },
        },
      ]
    );
  };

  const startEdit = (doctor: Doctor) => {
    setEditingId(doctor.id);
    setEditName(doctor.name);
    setEditSpecialty(doctor.specialty);
    setEditPhone(doctor.phone);
  };

  const saveEdit = () => {
    if (!editingId) return;
    if (!editName) {
      Alert.alert('Error', 'El nombre es obligatorio.');
      return;
    }
    dataStore.updateDoctor(editingId, {
      name: editName,
      specialty: editSpecialty,
      phone: editPhone,
    });
    setEditingId(null);
    refreshList();
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>👨‍⚕️ DOCTORES</Text>
        <Text style={styles.count}>{doctors.length} registrados</Text>
      </View>

      {doctors.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyText}>No hay doctores registrados aún.</Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.push('/register-doctor')}
          >
            <Text style={styles.emptyButtonText}>REGISTRAR PRIMER DOCTOR</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.list}>
          {doctors.map((doctor) => (
            <View key={doctor.id} style={styles.card}>
              {editingId === doctor.id ? (
                // Edit mode
                <View style={styles.editForm}>
                  <Text style={styles.editTitle}>EDITANDO</Text>
                  <View style={styles.field}>
                    <Text style={styles.label}>Nombre</Text>
                    <TextInput
                      style={styles.input}
                      value={editName}
                      onChangeText={setEditName}
                    />
                  </View>
                  <View style={styles.field}>
                    <Text style={styles.label}>Especialidad</Text>
                    <TextInput
                      style={styles.input}
                      value={editSpecialty}
                      onChangeText={setEditSpecialty}
                    />
                  </View>
                  <View style={styles.field}>
                    <Text style={styles.label}>Teléfono</Text>
                    <TextInput
                      style={styles.input}
                      value={editPhone}
                      onChangeText={setEditPhone}
                    />
                  </View>
                  <View style={styles.editActions}>
                    <TouchableOpacity style={styles.saveBtn} onPress={saveEdit}>
                      <Text style={styles.saveBtnText}>GUARDAR</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cancelBtn} onPress={cancelEdit}>
                      <Text style={styles.cancelBtnText}>CANCELAR</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                // View mode
                <>
                  <View style={styles.cardHeader}>
                    <Text style={styles.doctorName}>{doctor.name}</Text>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{doctor.specialty}</Text>
                    </View>
                  </View>
                  <View style={styles.cardBody}>
                    <Text style={styles.doctorInfo}>📧 {doctor.email}</Text>
                    <Text style={styles.doctorInfo}>
                      🆔 Cédula: {doctor.licenseNumber}
                    </Text>
                    {doctor.phone ? (
                      <Text style={styles.doctorInfo}>📞 {doctor.phone}</Text>
                    ) : null}
                  </View>
                  <View style={styles.cardActions}>
                    <TouchableOpacity
                      style={styles.editBtn}
                      onPress={() => startEdit(doctor)}
                    >
                      <Text style={styles.editBtnText}>EDITAR</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteBtn}
                      onPress={() => handleDelete(doctor.id, doctor.name)}
                    >
                      <Text style={styles.deleteBtnText}>ELIMINAR</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          ))}
        </View>
      )}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1a5276',
  },
  count: {
    fontSize: 14,
    color: '#777',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#777',
    marginBottom: 20,
  },
  emptyButton: {
    backgroundColor: '#2e86c1',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  doctorName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1a5276',
    flex: 1,
  },
  badge: {
    backgroundColor: '#d4efdf',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  badgeText: {
    color: '#1a5276',
    fontSize: 11,
    fontWeight: '700',
  },
  cardBody: {
    marginBottom: 12,
    gap: 4,
  },
  doctorInfo: {
    fontSize: 13,
    color: '#555',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  editBtn: {
    flex: 1,
    backgroundColor: '#f0f8ff',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2e86c1',
    alignItems: 'center',
  },
  editBtnText: {
    color: '#2e86c1',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: '#fdedec',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e74c3c',
    alignItems: 'center',
  },
  deleteBtnText: {
    color: '#e74c3c',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
  // Edit form styles
  editForm: {},
  editTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#e67e22',
    letterSpacing: 1,
    marginBottom: 12,
  },
  field: {
    marginBottom: 10,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#555',
    marginBottom: 3,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#d5dbdb',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#fafafa',
  },
  editActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#27ae60',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#95a5a6',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
});

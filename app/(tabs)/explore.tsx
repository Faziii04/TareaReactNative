import { dataStore } from '@/src/data/DataStore';
import { useRouter } from 'expo-router';
import React, { useState, useCallback } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

export default function MascotasListScreen() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, [])
  );

  const mascotas = dataStore.getAllMascotas();

  const handleDeleteMascota = (id: string, name: string) => {
    Alert.alert(
      'Eliminar Mascota',
      'Estas seguro de eliminar a ' + name + '?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            dataStore.deleteMascota(id);
            setRefreshKey((k) => k + 1);
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      key={refreshKey}
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>MIS MASCOTAS</Text>
          <Text style={styles.subtitle}>
            {mascotas.length} mascota{mascotas.length !== 1 ? 's' : ''} registrada
            {mascotas.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/register-mascota')}
        >
          <Text style={styles.addButtonText}>+ NUEVA</Text>
        </TouchableOpacity>
      </View>

      {mascotas.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No hay mascotas aun</Text>
          <Text style={styles.emptyDesc}>
            Registra tu primera mascota para comenzar.
          </Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.push('/register-mascota')}
          >
            <Text style={styles.emptyButtonText}>REGISTRAR MASCOTA</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.list}>
          {mascotas.map((mascota) => (
            <TouchableOpacity
              key={mascota.id}
              style={styles.card}
              onPress={() => { const href = '/mascota-detail?id=' + mascota.id; router.push(href as any); }}
            >
              <View style={styles.cardLeft}>
                <Text style={styles.cardEmoji}>
                  {mascota.species.toLowerCase() === 'perro'
                    ? '🐕'
                    : mascota.species.toLowerCase() === 'gato'
                    ? '🐈'
                    : '🐾'}
                </Text>
              </View>
              <View style={styles.cardCenter}>
                <Text style={styles.cardName}>{mascota.name}</Text>
                <Text style={styles.cardSpecies}>
                  {mascota.species} - {mascota.breed}
                </Text>
                <Text style={styles.cardOwner}>{mascota.ownerName}</Text>
                <View style={styles.cardTags}>
                  <Text style={styles.tag}>{mascota.height} cm</Text>
                  <Text style={styles.tag}>{mascota.weight} kg</Text>
                  <Text style={styles.tag}>{mascota.age} anos</Text>
                  <Text style={styles.tag}>
                    {mascota.historial.length} consultas
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.deleteIcon}
                onPress={() => handleDeleteMascota(mascota.id, mascota.name)}
              >
                <Text style={styles.deleteIconText}>Eliminar</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {mascotas.length > 0 && (
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerText}>
            Toca una mascota para ver y agregar su historial clinico completo.
          </Text>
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
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 2,
  },
  addButton: {
    backgroundColor: '#2e86c1',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    elevation: 2,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a5276',
    marginBottom: 8,
  },
  emptyDesc: {
    fontSize: 14,
    color: '#777',
    marginBottom: 24,
    textAlign: 'center',
  },
  emptyButton: {
    backgroundColor: '#2e86c1',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 1,
  },
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardLeft: {
    marginRight: 14,
  },
  cardEmoji: {
    fontSize: 36,
  },
  cardCenter: {
    flex: 1,
  },
  cardName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1a5276',
  },
  cardSpecies: {
    fontSize: 13,
    color: '#777',
    marginTop: 1,
  },
  cardOwner: {
    fontSize: 12,
    color: '#555',
    marginTop: 2,
  },
  cardTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  tag: {
    fontSize: 11,
    color: '#666',
    backgroundColor: '#f0f8ff',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  deleteIcon: {
    padding: 8,
  },
  deleteIconText: {
    fontSize: 18,
  },
  infoBanner: {
    marginTop: 20,
    backgroundColor: '#eaf2f8',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#2e86c1',
  },
  infoBannerText: {
    fontSize: 13,
    color: '#1a5276',
    fontWeight: '600',
  },
});

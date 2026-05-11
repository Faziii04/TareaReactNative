



























import { ContextMenu } from '@/components/context-menu';
import { MenuOptions } from '@/components/menu-options';
import { dataStore } from '@/src/data/DataStore';
import { getShareMenuOptions } from '@/utils/share-intents';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function MascotasListScreen() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  // Options Menu (action bar menu)
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);

  // Context Menu state (long press on a pet)
  const [contextMenuVisible, setContextMenuVisible] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });
  const [contextMenuMascotaId, setContextMenuMascotaId] = useState<string | null>(null);





    // Share Menu state
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [shareData, setShareData] = useState<{ name: string; body: string } | null>(null);
  const [shareWithPhoto, setShareWithPhoto] = useState(false);

  // Camera states per pet
  const [petPhotos, setPetPhotos] = useState<Record<string, string>>({});

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, [])
  );

  const mascotas = dataStore.getAllMascotas();

  const handleDeleteMascota = (id: string, name: string) => {
    Alert.alert(
      'Eliminar Mascota',

      `¿Estás seguro de eliminar a ${name}?`,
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

  // Long press handler for context menu
  const handleLongPress = (id: string, name: string, event: any) => {
    const { pageX, pageY } = event.nativeEvent;
    setContextMenuMascotaId(id);
    setContextMenuPosition({ x: pageX, y: pageY });
    setContextMenuVisible(true);
  };

  // Options menu items
  const optionsMenuItems = [
    {
      label: 'Registrar Mascota',
      icon: '🐶',
      onPress: () => router.push('/register-mascota'),
    },
    {
      label: 'Mis Doctores',
      icon: '👨‍⚕️',
      onPress: () => router.push('/manage-doctors'),
    },
    {
      label: 'Iniciar Sesión',
      icon: '🔐',
      onPress: () => router.push('/doctor-login'),
    },
    ...(dataStore.isLoggedIn()
      ? [
          {
            label: 'Cerrar Sesión',
            icon: '🚪',
            onPress: () => {
              dataStore.logout();
              setRefreshKey((k) => k + 1);
            },
          } as const,
        ]
      : []),
  ];

  // Context menu for a specific pet
  const getContextActions = (mascotaId: string, mascotaName: string) => {
    const mascota = dataStore.getMascota(mascotaId);
    return [
      {
        label: 'Ver Historial Clínico',
        icon: '📋',
        onPress: () => {
          router.push(`/mascota-detail?id=${mascotaId}` as any);
        },
      },
      {
        label: 'Compartir Información',
        icon: '📤',
        onPress: () => {
          if (mascota) {
            setShareData({
              name: mascota.name,
              body: 
`🐾 *${mascota.name}* 🐾

Especie: ${mascota.species}
Raza: ${mascota.breed}
Edad: ${mascota.age} años
Peso: ${mascota.weight} kg
Altura: ${mascota.height} cm
Dueño: ${mascota.ownerName}
Teléfono: ${mascota.ownerPhone || 'N/A'}

--- Veterinaria Amigos Fieles ---`,
            });
            setShowShareMenu(true);
          }
        },
      },
      {
        label: 'Eliminar',
        icon: '🗑️',
        destructive: true,
        onPress: () => handleDeleteMascota(mascotaId, mascotaName),
      },
    ];
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      key={refreshKey}
    >
      {/* Header with Options Menu button */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>MIS MASCOTAS</Text>
          <Text style={styles.subtitle}>
            {mascotas.length} mascota{mascotas.length !== 1 ? 's' : ''} registrada
            {mascotas.length !== 1 ? 's' : ''}
          </Text>
        </View>






        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setShowOptionsMenu(true)}
          >
            <Text style={styles.menuButtonIcon}>☰</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/register-mascota')}
          >
            <Text style={styles.addButtonText}>+ NUEVA</Text>
          </TouchableOpacity>
        </View>
      </View>

      {mascotas.length === 0 ? (
        <View style={styles.emptyState}>

          <Text style={styles.emptyTitle}>No hay mascotas aún</Text>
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

              onPress={() => { router.push(`/mascota-detail?id=${mascota.id}` as any); }}
              onLongPress={(event) => handleLongPress(mascota.id, mascota.name, event)}
              delayLongPress={500}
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

                  <Text style={styles.tag}>{mascota.age} años</Text>
                  <Text style={styles.tag}>
                    {mascota.historial.length} consultas
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.deleteIcon}
                onPress={() => handleDeleteMascota(mascota.id, mascota.name)}
              >

                <Text style={styles.deleteIconText}>🗑️</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {mascotas.length > 0 && (
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerText}>

            Mantén presionada una mascota para ver opciones adicionales.
          </Text>
        </View>
      )}

      {/* ===== OPTIONS MENU (Action bar) ===== */}
      <MenuOptions
        visible={showOptionsMenu}
        onClose={() => setShowOptionsMenu(false)}
        title="MENÚ DE OPCIONES"
        options={optionsMenuItems}
      />

      {/* ===== CONTEXT MENU (Long press on pet) ===== */}
      <ContextMenu
        visible={contextMenuVisible}
        position={contextMenuPosition}
        onClose={() => setContextMenuVisible(false)}
        actions={
          contextMenuMascotaId
            ? getContextActions(
                contextMenuMascotaId,
                dataStore.getMascota(contextMenuMascotaId)?.name || ''
              )
            : []
        }
      />

      {/* ===== SHARE MENU (Popup for sharing) ===== */}
      <MenuOptions
        visible={showShareMenu}
        onClose={() => setShowShareMenu(false)}
        title={shareData ? `Compartir: ${shareData.name}` : 'Compartir'}
        options={
          shareData
            ? getShareMenuOptions(
                {
                  subject: `🐾 ${shareData.name} - Veterinaria Amigos Fieles`,
                  body: shareData.body,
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
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuButton: {
    backgroundColor: '#1a5276',
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButtonIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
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

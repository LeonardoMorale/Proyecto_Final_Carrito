import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Image } from 'react-native';
import { useState } from 'react';
import YoutubePlayer from 'react-native-youtube-iframe';

const GALLERY_ITEMS = [
  { id: 1, image: require('../assets/Carrito_logo.png'), label: 'Carrito ensamblado' },
  { id: 2, videoId: 'Wg8Eaohw2D0', emoji: '▶️', label: 'Primera prueba' },
  { id: 3, videoId: 'MyzXzBX7iUk', emoji: '▶️', label: 'Segunda prueba' },
  { id: 4, image: require('../assets/carrito_code.png'), label: 'Arduino con código' },

  { id: 6, videoId: 'VvJZYLEXKgM', emoji: '▶️', label: 'Prueba en pista' },

  { id: 8, image: require('../assets/mapeo.png'), label: 'Mapeo exitoso' },
];

export default function GalleryScreen() {
  const [selected, setSelected] = useState(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Galería de Evidencias</Text>
      <Text style={styles.subtitle}>
        Videos e imágenes del proceso de construcción y prueba.
      </Text>

      <View style={styles.grid}>
        {GALLERY_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.cell}
            onPress={() => setSelected(item)}
            activeOpacity={0.7}
          >
            {item.image ? (
              <Image source={item.image} style={styles.cellImage} />
            ) : (
              <Text style={styles.cellEmoji}>{item.emoji}</Text>
            )}
            <Text style={styles.cellLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Modal visible={selected !== null} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setSelected(null)}
          activeOpacity={1}
        >
          <View style={styles.modalBox}>
            {selected?.videoId ? (
              <YoutubePlayer
                height={200}
                width={280}
                videoId={selected.videoId}
                play={true}
              />
            ) : selected?.image ? (
              <Image source={selected.image} style={styles.modalImage} />
            ) : (
              <Text style={styles.modalEmoji}>{selected?.emoji}</Text>
            )}
            <Text style={styles.modalLabel}>{selected?.label}</Text>
            <Text style={styles.modalClose}>Toca fuera para cerrar</Text>
          </View>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a1a' },
  content: { padding: 24 },
  pageTitle: {
    color: '#00d4ff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  cell: {
    width: '47%',
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 110,
  },
  cellImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  cellEmoji: { fontSize: 44, marginBottom: 8 },
  cellLabel: {
    color: '#cbd5e1',
    fontSize: 12,
    textAlign: 'center',
  },
  hint: {
    color: '#475569',
    fontSize: 12,
    marginTop: 20,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000cc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBox: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#00d4ff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '85%',
  },
  modalImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  modalEmoji: { fontSize: 80, marginBottom: 16 },
  modalLabel: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 12,
  },
  modalClose: { color: '#64748b', fontSize: 13 },
});

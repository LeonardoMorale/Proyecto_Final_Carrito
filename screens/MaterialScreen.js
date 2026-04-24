import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

const COMPONENTS = [
  {
    image: require('../assets/Motor DC.jpeg'),
    name: 'Motores DC',
    function: 'Generan el movimiento de las ruedas. Se controlan mediante el módulo L298N.',
  },
  {
    image: require('../assets/sensor_infrarrojo.jpg'),
    name: 'Sensores infrarrojos',
    function: 'Detectan el contraste entre la línea negra y el fondo blanco mediante luz infrarroja.',
  },
  {
    image: require('../assets/esp32.jpg'),
    name: 'ESP32',
    function: 'Microcontrolador principal. Procesa las señales de los sensores y controla los motores.',
  },
  {
    image: require('../assets/puente_h.jpg'),
    name: 'Puente H',
    function: 'Driver de motores. Permite controlar velocidad y dirección de los motores DC.',
  },
  {
    image: require('../assets/bateria.jpeg'),
    name: 'Batería / Fuente de poder',
    function: 'Alimenta el circuito. Se usan baterías recargables o pilas AA en serie.',
  },
  {
    image: require('../assets/llanta.jpeg'),
    name: 'Ruedas',
    function: 'Permiten el desplazamiento del carrito sobre la superficie.',
  },
  {
    image: require('../assets/cables_dupont.jpeg'),
    name: 'Cables y conexiones',
    function: 'Conectan todos los componentes entre sí para permitir la transmisión de señales y energía.',
  },
];

export default function MaterialScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Componentes y Materiales</Text>
      <Text style={styles.subtitle}>
        Elementos utilizados en la construcción del carrito seguidor de línea.
      </Text>

      {COMPONENTS.map((item, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.iconContainer}>
            {item.image ? (
              <Image source={item.image} style={styles.iconImage} />
            ) : (
              <Text style={styles.icon}>{item.icon}</Text>
            )}
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.func}>{item.function}</Text>
          </View>
        </View>
      ))}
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
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    gap: 14,
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#0f172a',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    overflow: 'hidden',
  },
  icon: { fontSize: 24 },
  iconImage: { width: 48, height: 48, resizeMode: 'cover' },
  info: { flex: 1 },
  name: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  func: {
    color: '#94a3b8',
    fontSize: 13,
    lineHeight: 20,
  },
});

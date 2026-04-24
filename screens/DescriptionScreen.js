import { View, Text, StyleSheet, ScrollView } from 'react-native';

const SECTIONS = [
  {
    icon: '🚗',
    title: '¿Qué es el carrito seguidor de línea?',
    content:
      'Es un robot autónomo que detecta y sigue automáticamente una línea trazada en el suelo (generalmente de color negro sobre fondo blanco). Utiliza sensores infrarrojos para percibir el contraste entre la línea y la superficie, ajustando su dirección en tiempo real.',
  },
  {
    icon: '🎯',
    title: '¿Qué problema resuelve?',
    content:
      'Permite automatizar el transporte o desplazamiento a lo largo de una ruta predefinida sin intervención humana. Es útil en entornos industriales, logísticos y educativos para demostrar principios de robótica, control automático y electrónica.',
  },
  {
    icon: '📌',
    title: 'Objetivo general',
    content:
      'Desarrollar un prototipo funcional de robot seguidor de línea que aplique los conocimientos de electrónica y programación adquiridos durante el cuatrimestre, integrando sensores, actuadores y un microcontrolador.',
  },
  {
    icon: '⚙️',
    title: 'Funcionamiento general',
    content:
      'Los sensores infrarrojos leen el contraste de la superficie. Cuando detectan la línea, envían señales al microcontrolador (ESP32). El microcontrolador procesa la información y controla los motores para girar a la izquierda, derecha o avanzar recto, manteniendo el carrito sobre la trayectoria.',
  },
];

export default function DescriptionScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Descripción del Proyecto</Text>

      {SECTIONS.map((section, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>{section.icon}</Text>
            <Text style={styles.cardTitle}>{section.title}</Text>
          </View>
          <Text style={styles.cardContent}>{section.content}</Text>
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
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  cardIcon: { fontSize: 24 },
  cardTitle: {
    color: '#00d4ff',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  cardContent: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 22,
  },
});

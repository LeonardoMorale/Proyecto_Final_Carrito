import { View, Text, StyleSheet, ScrollView } from 'react-native';

const SECTIONS = [
  {
    icon: '📚',
    color: '#22d3ee',
    title: 'Aprendizajes del equipo',
    items: [
      'Aplicar conocimientos de electrónica para integrar sensores y actuadores en un circuito real.',
      'Programar un microcontrolador Arduino para tomar decisiones en tiempo real.',
      'Trabajar en equipo distribuyendo tareas de programación, ensamble y documentación.',
      'Desarrollar una aplicación móvil con React Native para complementar un proyecto de hardware.',
    ],
  },
  {
    icon: '⚠️',
    color: '#f59e0b',
    title: 'Dificultades encontradas',
    items: [
      'Calibrar los sensores IR para diferentes tipos de superficie y condiciones de luz.',
      'Sincronizar la velocidad de ambos motores para evitar desviaciones en línea recta.',
      'Mandar vía BLE los datos al programa de mapeo correctamente.',
    ],
  },
  {
    icon: '🚀',
    color: '#a78bfa',
    title: 'Mejoras futuras',
    items: [
      'Incorporar un giroscopio para mapear la pista con una mayor precisión.',
      'Diseñar un chasis impreso en 3D.',
    ],
  },
];

export default function ConclusionScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Conclusiones</Text>

      {SECTIONS.map((section, sIndex) => (
        <View key={sIndex} style={[styles.card, { borderColor: section.color + '55' }]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>{section.icon}</Text>
            <Text style={[styles.cardTitle, { color: section.color }]}>{section.title}</Text>
          </View>
          {section.items.map((item, iIndex) => (
            <View key={iIndex} style={styles.bulletRow}>
              <Text style={[styles.bullet, { color: section.color }]}>•</Text>
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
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
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  cardIcon: { fontSize: 22 },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  bullet: { fontSize: 16, lineHeight: 22 },
  bulletText: {
    color: '#cbd5e1',
    fontSize: 13,
    lineHeight: 22,
    flex: 1,
  },
});

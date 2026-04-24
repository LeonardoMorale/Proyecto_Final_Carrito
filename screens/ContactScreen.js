import { View, Text, StyleSheet, ScrollView } from 'react-native';

const INFO = [
  { label: 'Equipo', value: "Chaulo's Car" },
  { label: 'Grupo', value: '5° B BIS TI' },
  { label: 'Materia', value: 'Desarrollo de Aplicaciones Móviles' },
  { label: 'Docente', value: 'Ing. Ana Laura Lara Chairez' },
  { label: 'Cuatrimestre', value: '4to Cuatrimestre' },
  { label: 'Institución', value: 'Universidad Tecnológica de Durango' },
  { label: 'Fecha de entrega', value: '24 de Abril de 2026' },
];

export default function ContactScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.logoBox}>
        <Text style={styles.logoEmoji}>🏫</Text>
        <Text style={styles.logoText}>UTD</Text>
      </View>

      <Text style={styles.pageTitle}>Créditos</Text>
      <Text style={styles.subtitle}>Información del proyecto y del equipo desarrollador.</Text>

      <View style={styles.card}>
        {INFO.map((item, index) => (
          <View key={index} style={[styles.row, index < INFO.length - 1 && styles.rowBorder]}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value}>{item.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Proyecto Final • Aplicación Móvil{'\n'}Carrito Seguidor de Línea
        </Text>
        <Text style={styles.footerSub}>Chaulo's Car © 2026</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a1a' },
  content: { padding: 24 },
  logoBox: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoEmoji: { fontSize: 50, marginBottom: 4 },
  logoText: {
    color: '#00d4ff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  pageTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 14,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#1e2a3a',
  },
  label: {
    color: '#64748b',
    fontSize: 13,
    flex: 1,
  },
  value: {
    color: '#e2e8f0',
    fontSize: 13,
    fontWeight: '500',
    flex: 2,
    textAlign: 'right',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  footerText: {
    color: '#475569',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 6,
  },
  footerSub: {
    color: '#00d4ff',
    fontSize: 13,
    fontWeight: '600',
  },
});

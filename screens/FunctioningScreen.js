import { View, Text, StyleSheet, ScrollView } from 'react-native';

const STEPS = [
  {
    step: '01',
    title: 'Encendido e inicialización',
    description:
      'El ESP32 arranca, configura los pines de los 3 sensores IR (izquierdo, centro, derecho) y los 2 motores DC. Luego activa el módulo BLE con el nombre "ESP32_Carrito" y empieza a buscar la línea girando sobre sí mismo.',
  },
  {
    step: '02',
    title: 'Lectura de sensores',
    description:
      'En cada ciclo del loop se leen los 3 sensores infrarrojos. Cada sensor devuelve 1 si detecta la línea negra o 0 si ve superficie clara.',
  },
  {
    step: '03',
    title: 'Decisión de movimiento',
    description:
      'El ESP32 evalúa la combinación de sensores:\n• Centro activo → avanza recto\n• Solo izquierdo → gira a la izquierda\n• Solo derecho → gira a la derecha\n• Ambos extremos → mantiene la última maniobra (cruce o curva en U)',
  },
  {
    step: '04',
    title: 'Control de motores',
    description:
      'Según la decisión, el ESP32 ajusta la dirección y velocidad de cada motor vía el Puente H. Velocidad base: 130. Velocidad en curva: 90 (el motor del lado interior frena para girar).',
  },
  {
    step: '05',
    title: 'Pérdida de línea',
    description:
      'Si ningún sensor detecta la línea por más de 500 ms, activa la búsqueda: gira en la última dirección conocida. Si después de 1.5 s sigue sin encontrarla, prueba el sentido contrario.',
  },
  {
    step: '06',
    title: 'Transmisión BLE',
    description:
      'Cada 50 ms, si hay un dispositivo conectado, el ESP32 envía por Bluetooth las lecturas de los 3 sensores y la acción actual (0=recto, 1=izq, 2=der, 3=buscando) en formato de texto.',
  },
];

const LOGIC_ROWS = [
  { sensors: '0  1  0', action: 'Avanzar recto' },
  { sensors: '1  0  0', action: 'Girar izquierda' },
  { sensors: '0  0  1', action: 'Girar derecha' },
  { sensors: '1  1  0', action: 'Avanzar recto' },
  { sensors: '0  1  1', action: 'Avanzar recto' },
  { sensors: '1  0  1', action: 'Última maniobra' },
  { sensors: '0  0  0', action: 'Buscar línea' },
];

export default function FunctioningScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Funcionamiento</Text>

      <View style={styles.diagramBox}>
        <Text style={styles.diagramTitle}>ARQUITECTURA DEL SISTEMA</Text>
        <Text style={styles.diagram}>
          {'Sensores IR (×3)\n       ↓\n    ESP32\n  ↙       ↘\nBLE    Puente H\n         ↓\n   Motores DC (×2)'}
        </Text>
      </View>

      <Text style={styles.sectionLabel}>FLUJO DE OPERACIÓN</Text>

      {STEPS.map((item, index) => (
        <View key={index} style={styles.stepRow}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>{item.step}</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>{item.title}</Text>
            <Text style={styles.stepDesc}>{item.description}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.sectionLabel}>TABLA DE DECISIONES</Text>
      <View style={styles.table}>
        <View style={[styles.tableRow, styles.tableHeader]}>
          <Text style={[styles.tableCell, styles.headerText]}>IZQ  CEN  DER</Text>
          <Text style={[styles.tableCell, styles.headerText]}>Acción</Text>
        </View>
        {LOGIC_ROWS.map((row, i) => (
          <View key={i} style={[styles.tableRow, i % 2 === 0 && styles.tableRowAlt]}>
            <Text style={[styles.tableCell, styles.monoText]}>{row.sensors}</Text>
            <Text style={[styles.tableCell, styles.actionText]}>{row.action}</Text>
          </View>
        ))}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 El loop se ejecuta cada 10 ms, lo que permite al carrito reaccionar a la línea
          en tiempo real con alta precisión.
        </Text>
      </View>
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
    marginBottom: 20,
  },
  diagramBox: {
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#00d4ff44',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 28,
  },
  diagramTitle: {
    color: '#00d4ff',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 14,
    letterSpacing: 2,
  },
  diagram: {
    color: '#e2e8f0',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 26,
    fontFamily: 'monospace',
  },
  sectionLabel: {
    color: '#00d4ff',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 16,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    gap: 14,
  },
  stepBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00d4ff22',
    borderWidth: 1,
    borderColor: '#00d4ff',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  stepNumber: {
    color: '#00d4ff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  stepContent: { flex: 1, paddingTop: 8 },
  stepTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  stepDesc: {
    color: '#94a3b8',
    fontSize: 13,
    lineHeight: 20,
  },
  table: {
    borderWidth: 1,
    borderColor: '#1e3a5f',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  tableRowAlt: {
    backgroundColor: '#0f172a',
  },
  tableHeader: {
    backgroundColor: '#00d4ff22',
    borderBottomWidth: 1,
    borderBottomColor: '#1e3a5f',
  },
  tableCell: {
    flex: 1,
    color: '#cbd5e1',
    fontSize: 13,
  },
  headerText: {
    color: '#00d4ff',
    fontWeight: '700',
  },
  monoText: {
    fontFamily: 'monospace',
    color: '#7dd3fc',
  },
  actionText: {
    color: '#e2e8f0',
  },
  infoBox: {
    backgroundColor: '#0f2d40',
    borderRadius: 10,
    padding: 16,
  },
  infoText: {
    color: '#7dd3fc',
    fontSize: 13,
    lineHeight: 20,
  },
});

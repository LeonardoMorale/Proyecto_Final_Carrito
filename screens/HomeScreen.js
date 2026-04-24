import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';

const MENU_ITEMS = [
  { label: '👥  Equipo', route: 'Team' },
  { label: '📋  Descripción', route: 'Description' },
  { label: '🔩  Componentes', route: 'Material' },
  { label: '⚙️  Funcionamiento', route: 'Functioning' },
  { label: '📷  Galería', route: 'Gallery' },
  { label: '💡  Conclusiones', route: 'Conclusion' },
  { label: '📄  Créditos', route: 'Contact' },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={require('../assets/Carrito_logo.png')} style={styles.robot} />
        <Text style={styles.projectTitle}>Carrito Seguidor{'\n'}de Línea</Text>
        <View style={styles.badge}>
          <Text style={styles.teamName}>Chaulo's Car</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionLabel}>SECCIONES</Text>

      <View style={styles.grid}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.route}
            style={styles.menuButton}
            onPress={() => navigation.navigate(item.route)}
            activeOpacity={0.7}
          >
            <Text style={styles.menuText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a1a',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  robot: {
    width: 200,
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
    resizeMode: 'contain',
  },
  projectTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 16,
  },
  badge: {
    backgroundColor: '#00d4ff22',
    borderWidth: 1,
    borderColor: '#00d4ff',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  teamName: {
    color: '#00d4ff',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#1e2a3a',
    marginVertical: 24,
  },
  sectionLabel: {
    color: '#00d4ff',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 16,
  },
  grid: {
    gap: 12,
  },
  menuButton: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  menuText: {
    color: '#e2e8f0',
    fontSize: 16,
    fontWeight: '500',
  },
});

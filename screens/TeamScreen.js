import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

const TEAM_MEMBERS = [
  {
    photo: require('../assets/Leo.jpeg'),
    name: 'Leonardo Morales Carrera',
    role: 'Programación / Lógica del sensor',
  },
  {
    photo: require('../assets/Eddy.jpeg'),
    name: 'Eduardo Chavez Guerrero',
    role: 'Ensamble del chasis y motores',
  },
  {
    photo: require('../assets/Diego.jpeg'),
    name: 'Diego Rodríguez Núñez',
    role: 'Diseño de la app móvil',
  },
  {
    photo: require('../assets/Saulo.jpeg'),
    name: 'Saulo Daniel García Casas',
    role: 'Documentación y presentación',
  },
];

export default function TeamScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.titleRow}>
        <Text style={styles.teamIcon}>👥</Text>
        <Text style={styles.teamName}>Chaulo's Car</Text>
      </View>

      <Text style={styles.subtitle}>Equipo de desarrollo</Text>

      <View style={styles.divider} />

      {TEAM_MEMBERS.map((member, index) => (
        <View key={index} style={styles.card}>
          <Image source={member.photo} style={styles.avatar} />
          <View style={styles.cardInfo}>
            <Text style={styles.memberName}>{member.name}</Text>
            <Text style={styles.memberRole}>{member.role}</Text>
          </View>
        </View>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a1a' },
  content: { padding: 24 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  teamIcon: { fontSize: 36 },
  teamName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#00d4ff',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 24,
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#1e2a3a',
    marginBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 16,
  },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  cardInfo: { flex: 1 },
  memberName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  memberRole: {
    color: '#94a3b8',
    fontSize: 13,
  },
  hint: {
    color: '#475569',
    fontSize: 12,
    marginTop: 16,
    fontStyle: 'italic',
  },
});

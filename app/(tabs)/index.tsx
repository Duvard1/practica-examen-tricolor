import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Hola, Diego Noguera
        </Text>
        <Text style={styles.heroSubtitle}>
          Torneo de selecciones 2026
        </Text>
        <Text style={styles.info}>
          SEGUNDO LUGAR
        </Text>
        <Image
          source={require('@/assets/images/argentina.png')}
          style={styles.image}
          resizeMode='contain'
        />
      </View>

      <Text style={styles.info}>
        DIRECTOR TECNICO: L. Scaloni
      </Text>
      <Text style={styles.info}>
        CAPITAN: L. Messi
      </Text>
      <Text style={styles.info}>
        FINAL: 1-2
      </Text>

      <View style={styles.actions}>

        <Link href="/explore" asChild>
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              Ver Plantilla
            </Text>
          </Pressable>
        </Link>

        <Link href="/modal" asChild>
          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>
              Más Información
            </Text>
          </Pressable>
        </Link>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'center',
  },
  hero: {
    alignItems: 'center',
    marginBottom: 32,
  },
  heroEmoji: {
    fontSize: 56,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0038A8',
    marginTop: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#555',
    marginTop: 4,
  },
  info: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
    textAlign: 'center',
    marginBottom: 40,
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#0038A8',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: '#0038A8',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#0038A8',
    fontWeight: '700',
    fontSize: 16,
  },
  image: {
    width: 250,
    height: 100,
  },
});

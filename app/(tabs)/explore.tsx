import { Image, StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          España
        </Text>
        <Text style={styles.heroSubtitle}>
          Selección campeona
        </Text>
        <Image
          source={require('@/assets/images/españa2.png')}
          style={styles.image}
          resizeMode='contain'
        />
      </View>

      <View>
        <Text style={styles.info}>
          DIRECTOR TECNICO: L. de la Fuente
        </Text>
        <Text style={styles.info}>
          CAPITAN: A. Morata
        </Text>
        <Text style={styles.info}>
          FINAL: 2-1
        </Text>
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
    color: 'red',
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
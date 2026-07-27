import { StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre la Tri</Text>
      <Text style={styles.text}>
        Ecuador debutó en el Mundial en 2002 y ha clasificado a las ediciones
        de 2006, 2014 y 2022. Su mejor participación fue en 2006, cuando
        alcanzó los octavos de final.
      </Text>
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0038A8',
    marginBottom: 12,
    textAlign: 'center',
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
    textAlign: 'center',
  },
});
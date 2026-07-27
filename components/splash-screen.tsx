import { Image, StyleSheet, Text, View } from 'react-native';

export function CustomSplashScreen() {
    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/gato.png')}
                style={styles.image}
                resizeMode='contain'
            />
            <Text style={styles.text}>
                Practica Examen Final
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: 200,
        height: 200,
    },
    text: {
        marginTop: 20,
        fontSize: 22,
        fontWeight: 'bold',
        color: '#0038A8',
    },
});
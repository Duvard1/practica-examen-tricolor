import { Image, StyleSheet, Text, View } from 'react-native';

export function CustomSplashScreen() {
    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/españa.png')}
                style={styles.image}
                resizeMode='contain'
            />
            <Text style={styles.text}>
                BIENVENIDO
            </Text>
            <Text style={styles.text}>
                Torneo de Selecciones 2026
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0038A8',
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
        color: '#fff',
    },
});
import { StyleSheet, Text, View } from 'react-native';

import Video from 'react-native-video';


export default function AcercaDe() {
    return (

        <View style={styles.container}>
            <View style={styles.hero}>
                <Text style={styles.heroTitle}>
                    Acerca de
                </Text>
                <Text style={styles.heroSubtitle}>
                    Quien desarrollo esta aplicación
                </Text>
            </View>
            <Video
                source={require('@/assets/images/video.mp4')}
            />
            <View>
                <Text style={styles.info}>
                    DUVARD CISNEROS
                </Text>
                <Text style={styles.info}>
                    Estudiante de decimo semestre | Materia de programación para dispositivos Mobiles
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
        color: '#444',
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
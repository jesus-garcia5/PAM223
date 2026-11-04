/* 1. ZONA DE IMPORTACIONES */
import { StyleSheet, View, Text, Button } from 'react-native';
import { useState } from 'react';
import SafeScreen from './SafeScreen';
import PressableScreen from './PressableScreen';
import TarjetasScreen from './TarjetasScreen';
import FlatSectionScreen from './FlatSectionScreen ';

/* 2. ZONA DE MAIN (componentes o screens) */
export default function MenuScreen() {
    const [screen, setScreen] = useState('menu');

    switch (screen) {
        case 'safe':
            return <SafeScreen />;

        case 'press':
            return <PressableScreen />;

        case 'tarjetas':
            return <TarjetasScreen />;

        case 'flat':
            return <FlatSectionScreen />;

        case 'menu':
        default:
            return (
                <View style={styles.container}>
                    <Text>Menu de practicas</Text>

                    <Button
                        title="Practicas Tarjetas"
                        onPress={() => setScreen('tarjetas')}
                    />

                    <Button
                        title="Practicas SafeAreaView"
                        onPress={() => setScreen('safe')}
                    />

                    <Button
                        title="Practicas Pressable"
                        onPress={() => setScreen('press')}
                    />

                    <Button
                        title="Practicas Flat y Section"
                        onPress={() => setScreen('flat')}
                    />
                </View>
            );
    }
}

/* 3. ZONA ESTILOS */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
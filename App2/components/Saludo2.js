import {View, Button, Text, Image} from 'react-native'

export const Saludo2= ()=>{
    return(
        <View>
        <Text> Hola RN: desde un componente propiooo</Text>
        <Image source={require('../assets/wave.png')}/>
        <Button title="Preciona para saludar"></Button>

        </View>
       
    )
}
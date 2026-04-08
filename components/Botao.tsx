import React from 'react'
import { Pressable, StyleSheet } from 'react-native'

export interface BotaoProps {
    children: React.ReactNode
    onPress?: () => void
}

export default function Botao(props: BotaoProps) {
    return (
        <Pressable
            style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }, styles.botao]}
            onPress={props.onPress}
        >
            {props.children}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    botao: {
        backgroundColor: '#3A7EFF', //cor de fundo do botão
        paddingHorizontal: 15,  //distância do elemento na horizontal
        paddingVertical: 10, //distancia na vertical 
        borderRadius: 5, //tamando do raio/borda
    },
})

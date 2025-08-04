import React from 'react'
import { Text, View, Linking, Alert, TouchableOpacity } from 'react-native'
import { styles } from './style'

async function handleLink(link: any) {
    const isAbleToOpen = await Linking.canOpenURL(link)

    if (isAbleToOpen) {
        Linking.openURL(link)
    } else {
        Alert.alert("Não foi possível abrir o link")
    }
}

export const ButtonDefault = (props: any) => {
    return (
        <TouchableOpacity style={styles.container} onPress={() => handleLink(props.link)}>
            <Text style={styles.text}>{props.message}</Text>
        </TouchableOpacity>
    )
}
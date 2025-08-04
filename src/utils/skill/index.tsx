import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

interface SkillProps {
    title: string,
    hate: number
}

export function Skill({ title, hate }: SkillProps) {
    let element = ""
    for (let index = 0; index < hate; index++) {
        element += "⭐"
    }
    const skillTitleFull = `${title}: ${element}`

    return (
        <View style={styles.container}>
            <Text style={styles.text}>{skillTitleFull}</Text>
        </View>
    );
}
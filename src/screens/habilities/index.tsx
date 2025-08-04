import React from 'react';
import { View } from 'react-native';
import { Skill } from '../../utils/skill'
import { Title } from '../../utils/title'
import { styles } from './styles';
import { ProfileImage } from '../../utils/profile-image';

export function Habilities() {
    return (
        <View style={styles.container}>
            <Title title='Jansen Erdei' />
            <Title title='Habilidades' />
            <ProfileImage />
            <View style={styles.skillContainer}>
                <Skill title='Logica' hate={5} />
                <Skill title='React' hate={3} />
                <Skill title='Inglês' hate={3} />
                <Skill title='SQL' hate={4} />
                <Skill title='Git' hate={3} />
            </View>
        </View>
    );
}
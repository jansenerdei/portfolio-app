import React from 'react';
import { Image, View } from 'react-native'
import { styles } from './style'
import Jansen from '../../assets/jansen.png'

export function ProfileImage() {
    return (
        <>
            <Image
                style={styles.container}
                source={Jansen}
            />
        </>
    );
}
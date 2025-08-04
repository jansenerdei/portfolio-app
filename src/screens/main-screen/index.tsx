import { View } from 'react-native'
import { styles } from './style'
import { ButtonDefault } from '../../utils/button'
import { ProfileImage } from '../../utils/profile-image'
import { Title } from '../../utils/title'

export function MainScreen() {
    return (
        <View style={styles.container}>
            <Title title="Portfólio" />
            <Title title="Jansen Erdei Nunes" />
            <Title title="Software Engineering" />
            <ProfileImage />
            <ButtonDefault message="📝  Linkedin" link="https://www.linkedin.com/in/jansenerdei/" />
            <ButtonDefault message="💻  Git Hub" link="https://github.com/jansenerdei" />
            <ButtonDefault message="📬  Email" link="mailto: jansenerdei@gmail.com" />
            <ButtonDefault message="📱  Whatsapp" link="https://wa.link/1y80wj" />
        </View>
    )
}
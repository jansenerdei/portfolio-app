import { createBottomTabNavigator, BottomTabOptionsArgs } from '@react-navigation/bottom-tabs'
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons'
import { MainScreen } from '../screens/main-screen'
import { Habilities } from '../screens/habilities'

const { Navigator, Screen } = createBottomTabNavigator()

export function BottomTabsRoutes() {
    return (
        <Navigator screenOptions={{
            tabBarStyle: {
                backgroundColor: '#000',
                paddingBottom: 5,
                height: 60
            },
            tabBarLabelStyle: {
                fontSize: 12
            },
            headerStyle: {
                backgroundColor: '#000',
            },
            headerTitleAlign: 'center',
            headerTitleStyle: {
                color: '#fff',
                fontSize: 16,
                fontWeight: 400,
            }

        }}>
            <Screen
                name='Contatos'
                component={MainScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons
                            name='contacts-outline'
                            color='#55f'
                            size={size}
                        />
                    )
                }}
            />
            <Screen
                name='Skill'
                component={Habilities}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons
                            name='arm-flex-outline'
                            color='#55f'
                            size={size}
                        />
                    )

                }}
            />
        </Navigator>
    )
}

import { NavigationContainer } from '@react-navigation/native'
import { StackRoute } from './src/routes/stack.routes'
import { BottomTabsRoutes } from './src/routes/bottom-tabs.routes'

export default function App() {
  return (
    <NavigationContainer>
      <BottomTabsRoutes />
    </NavigationContainer>
  );
}



import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from "./src/Screen/HomeScreen";
import LoginScreen from "./src/Screen/LoginScreen";
import ServiceDetail from "./src/Screen/ServiceDetail";
import { MenuProvider } from 'react-native-popup-menu';
import AddServiceScreen from "./src/Screen/AddServiceScreen";
import UpdateServiceScreen from "./src/Screen/UpdateServiceScreen";
import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PaperProvider, Provider } from 'react-native-paper';

const Stack = createNativeStackNavigator();

function Tab() {
  const [name, setName] = useState('')

  useEffect(() => {
    const loadToken = async () => {
      const t = await AsyncStorage.getItem('name');
      setName(t as any)
    }
    loadToken();
  }, []);
  return (
    <Stack.Navigator initialRouteName='Login'
      screenOptions={{
        headerStyle: {
          backgroundColor: "#EF506B",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name='Home'
        component={HomeScreen}
        options={{
          headerShown: true,
          title: `${name}`
        }
        }
      />
      <Stack.Screen
        name="Service Detail"
        component={ServiceDetail}
      />
      <Stack.Screen
        name="Add Service"
        component={AddServiceScreen}
      />
      <Stack.Screen
        name="Update Service"
        component={UpdateServiceScreen}
      />
    </Stack.Navigator>
  );
}
function App() {
  return (
    <Provider>
      <PaperProvider>
        <MenuProvider>
          <NavigationContainer >
            <Tab />
          </NavigationContainer>
        </MenuProvider>
      </PaperProvider>
    </Provider>

  );
}


export default App;

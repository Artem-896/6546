import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import ConditionsScreen from './src/screens/ConditionsScreen';
import DateTimeScreen from './src/screens/DateTimeScreen';
import ParticipantsScreen from './src/screens/ParticipantsScreen';
import LocationScreen from './src/screens/LocationScreen';
import AccidentSchemeScreen from './src/screens/AccidentSchemeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [protocolData, setProtocolData] = useState({
    conditionsAccepted: false,
    date: '',
    time: '',
    participants: {
      A: { fullName: '', birthDate: '', carNumber: '', phone: '' },
      B: { fullName: '', birthDate: '', carNumber: '', phone: '' },
    },
    location: {
      mode: 'text',
      address: '',
      point: null,
    },
    scheme: {
      attachedFileName: '',
      pathsCount: 0,
    },
  });

  const updateProtocol = (patch) => {
    setProtocolData((prev) => ({ ...prev, ...patch }));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1d4ed8' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#f3f6fb' },
        }}
      >
        <Stack.Screen
          name="Home"
          options={{ title: 'Європротокол' }}
        >
          {(props) => <HomeScreen {...props} />}
        </Stack.Screen>

        <Stack.Screen
          name="Conditions"
          options={{ title: '1. Умови оформлення' }}
        >
          {(props) => (
            <ConditionsScreen
              {...props}
              protocolData={protocolData}
              updateProtocol={updateProtocol}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="DateTime"
          options={{ title: '2. Дата та час події' }}
        >
          {(props) => (
            <DateTimeScreen
              {...props}
              protocolData={protocolData}
              updateProtocol={updateProtocol}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Participants"
          options={{ title: '3. Учасники ДТП' }}
        >
          {(props) => (
            <ParticipantsScreen
              {...props}
              protocolData={protocolData}
              updateProtocol={updateProtocol}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Location"
          options={{ title: '4. Місце події' }}
        >
          {(props) => (
            <LocationScreen
              {...props}
              protocolData={protocolData}
              updateProtocol={updateProtocol}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="AccidentScheme"
          options={{ title: '5. Схема ДТП' }}
        >
          {(props) => (
            <AccidentSchemeScreen
              {...props}
              protocolData={protocolData}
              updateProtocol={updateProtocol}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

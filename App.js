import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import AddTaskScreen from './src/screens/AddTaskScreen';
import { StatusBar } from 'expo-status-bar';
import { Colors } from './src/theme/Colors';
const Stack = createNativeStackNavigator();

export default function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor={Colors.background} translucent={true} />
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home">
          {(props) => <HomeScreen {...props} tasks={tasks} setTasks={setTasks} />}
        </Stack.Screen>
        <Stack.Screen name="AddTask">
          {(props) => <AddTaskScreen {...props} tasks={tasks} setTasks={setTasks} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

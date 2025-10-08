import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ShoeListScreen from './screens/ShoeListScreen';
import AddShoeScreen from './screens/AddShoeScreen';
import EditShoeScreen from './screens/EditShoeScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ShoeList">
        <Stack.Screen name="ShoeList" component={ShoeListScreen} options={{ title: 'Quản lý giày' }} />
        <Stack.Screen name="AddShoe" component={AddShoeScreen} options={{ title: 'Thêm giày mới' }} />
        <Stack.Screen name="EditShoe" component={EditShoeScreen} options={{ title: 'Sửa thông tin giày' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";

import IndexScreen from "./index";
import MainScreen from "./Main";

type RootStackParamList = {
  Index: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootLayout() {
  return (
  
    <Stack.Navigator initialRouteName="Index">
      <Stack.Screen name="Index" component={IndexScreen} />
      <Stack.Screen name="Main" component={MainScreen} />
    </Stack.Navigator>
  );
}



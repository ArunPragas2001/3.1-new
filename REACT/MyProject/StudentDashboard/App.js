
import React  from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CourseDetailsScreen from "./CourseDetailsScreen";
import HomeScreen from "./HomeScreen";


const Stack=createNativeStackNavigator();

export default function App()
{
  return(
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen}/>
        <Stack.Screen name="CourseDetails" component={CourseDetailsScreen}/>

      </Stack.Navigator>
    </NavigationContainer>
  )
}
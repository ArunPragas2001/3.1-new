import React from "react";
import {NavigateContainer, NavigationContainer} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./HomeScreen"
import CouseDetailScreen from "./CourseDetailScreen";


const Stack = createNativeStackNavigator();


export default function App()
{
    return(
        <NavigationContainer>
            <Stack.Navigator>



                <Stack.Screen
                name="Home"
                component={HomeScreen}
                />
                <Stack.Screen
                name="CourseDetailScreen"
                component={CouseDetailScreen}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )

}
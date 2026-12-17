// ============================================
// 1. IMPORTS
// ============================================
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from './HomeScreen';
import CourseDetailScreen from "./CourseDetailScreen";


// ============================================
// 2. CREATE THE STACK NAVIGATOR
// ============================================
const Stack = createNativeStackNavigator();


// ============================================
// 3. APP COMPONENT (screens list)
// ============================================
export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>

                {/* ---------- Screen 1: Home (first screen) ---------- */}
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                />

                {/* ---------- Screen 2: Course details ---------- */}
                <Stack.Screen
                    name="CourseDetailScreen"
                    component={CourseDetailScreen}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )
}
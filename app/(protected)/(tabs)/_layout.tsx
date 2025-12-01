import { Tabs } from "expo-router";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from "react";

export default function RootLayout() {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: "teal"
        }}>
            <Tabs.Screen name="index" options={{
                tabBarIcon: ({ color, size}) => (
                    <MaterialCommunityIcons name="numeric-1-box-outline" size={size} color={color} />
                ),
                title: "Home",
                tabBarShowLabel: false,
                tabBarBadge: 2
            }}></Tabs.Screen>
            <Tabs.Screen name="second" options={{
                tabBarIcon: ({ color, size}) => (
                    <MaterialCommunityIcons name="numeric-2-box-outline" size={size} color={color} />
                ),
                tabBarShowLabel: false,
            }} ></Tabs.Screen>
            <Tabs.Screen name="third" options={{
                tabBarIcon: ({ color, size}) => (
                    <MaterialCommunityIcons name="numeric-3-box-outline" size={size} color={color} />
                ),
                tabBarShowLabel: false,
            }}></Tabs.Screen>
            <Tabs.Screen name="fourth" options={{
                tabBarIcon: ({ color, size}) => (
                    <MaterialCommunityIcons name="numeric-4-box-outline" size={size} color={color} />
                ),
                tabBarShowLabel: false,
            }}></Tabs.Screen>
        </Tabs>
    )
}

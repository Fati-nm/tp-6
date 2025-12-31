import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import AppStack from "./AppStack";
import ProfileScreen from "../screens/ProfileScreen";

const Drawer = createDrawerNavigator();

export default function AppDrawer() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen 
                name="Tâches" 
                component={AppStack} 
                options={{ title: "📝 Mes Tâches" }}
            />
            <Drawer.Screen 
                name="Profil" 
                component={ProfileScreen} 
                options={{ title: "👤 Profil" }}
            />
        </Drawer.Navigator>
    );
}
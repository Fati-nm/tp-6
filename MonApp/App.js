import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AuthProvider, { AuthContext } from "./context/AuthContext";
import AppDrawer from "./navigation/AppDrawer";
import LoginScreen from "./screens/LoginScreen";

// Écrans du TP 4 (pour les garder si besoin)
import HomeScreen from "./screens/HomeScreen";
import DetailsScreen from "./screens/DetailsScreen";
import SettingsScreen from "./screens/SettingsScreen";

// Composant de navigation conditionnelle
function RootNavigator() {
    const { user } = useContext(AuthContext);

    // Si utilisateur connecté → Drawer Navigation (TP 5)
    // Si non connecté → Login Screen (TP 5)
    return user ? <AppDrawer /> : <LoginScreen />;
}

export default function App() {
    return (
        <AuthProvider>
            <NavigationContainer>
                <RootNavigator />
            </NavigationContainer>
        </AuthProvider>
    );
}
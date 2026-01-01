import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux"; // IMPORTATION REDUX

import AuthProvider, { AuthContext } from "./context/AuthContext";
import AppDrawer from "./navigation/AppDrawer";
import LoginScreen from "./screens/LoginScreen";

import { store } from "./store/store"; // IMPORTATION STORE

// Composant de navigation conditionnelle
function RootNavigator() {
    const { user } = useContext(AuthContext);
    return user ? <AppDrawer /> : <LoginScreen />;
}

// Application principale avec Redux
export default function App() {
    return (
        <Provider store={store}> {/* ENVELOPPER AVEC REDUX */}
            <AuthProvider>
                <NavigationContainer>
                    <RootNavigator />
                </NavigationContainer>
            </AuthProvider>
        </Provider>
    );
}
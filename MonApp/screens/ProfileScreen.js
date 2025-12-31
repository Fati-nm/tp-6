import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function ProfileScreen() {
    const { user, logout } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Profil TP 5</Text>
            
            {user ? (
                <>
                    <Text style={styles.userText}>
                        Utilisateur : {user.username}
                    </Text>
                    <View style={styles.buttonContainer}>
                        <Button 
                            title="Se déconnecter" 
                            onPress={logout}
                            color="#FF3B30"
                        />
                    </View>
                </>
            ) : (
                <Text style={styles.noUserText}>Non connecté</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#f9f9f9'
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20
    },
    userText: {
        fontSize: 18,
        marginBottom: 20
    },
    noUserText: {
        fontSize: 18,
        color: '#999'
    },
    buttonContainer: {
        marginTop: 20,
        width: 200
    }
});
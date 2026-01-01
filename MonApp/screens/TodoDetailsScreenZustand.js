import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useTodoStore } from "../store/useTodoStore";

export default function TodoDetailsScreenZustand({ route, navigation }) {
    const { id, title } = route.params || {};
    const { removeTodo } = useTodoStore();

    const handleDelete = () => {
        removeTodo(id);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title || "Tâche inconnue"}</Text>
            <Text style={styles.idText}>ID : {id || "N/A"}</Text>
            
            <View style={styles.buttonContainer}>
                <Button 
                    title="Supprimer (Zustand)" 
                    color="#FF3B30"
                    onPress={handleDelete}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#f8f8f8'
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 10
    },
    idText: {
        fontSize: 20,
        color: '#666',
        marginBottom: 40
    },
    buttonContainer: {
        width: 200
    }
});

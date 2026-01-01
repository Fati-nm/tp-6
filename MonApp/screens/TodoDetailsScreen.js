import React from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import { useDispatch } from "react-redux"; // IMPORT REDUX
import { removeTodo } from "../store/todosSlice";

export default function TodoDetailsScreen({ route, navigation }) {
    const { id, title } = route.params || {};
    const dispatch = useDispatch();

    const handleDelete = () => {
        Alert.alert(
            "Confirmer la suppression",
            `Voulez-vous vraiment supprimer "${title}" ?`,
            [
                { text: "Annuler", style: "cancel" },
                { 
                    text: "Supprimer", 
                    style: "destructive",
                    onPress: () => {
                        dispatch(removeTodo(id));
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title || "Tâche inconnue"}</Text>
            <Text style={styles.idText}>ID : {id || "N/A"}</Text>
            
            <View style={styles.buttonContainer}>
                <Button 
                    title="Supprimer cette tâche" 
                    color="#FF3B30"
                    onPress={handleDelete}
                />
            </View>
            
            <View style={styles.buttonContainer}>
                <Button 
                    title="Retour à la liste" 
                    onPress={() => navigation.goBack()}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#f8f8f8'
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10
    },
    idText: {
        fontSize: 20,
        color: '#666',
        marginBottom: 40
    },
    buttonContainer: {
        marginVertical: 10,
        width: 250
    }
});
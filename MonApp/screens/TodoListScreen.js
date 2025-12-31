import React, { useState, useEffect } from "react";
import { 
    View, 
    Text, 
    FlatList, 
    TouchableOpacity, 
    StyleSheet 
} from "react-native";

export default function TodoListScreen({ navigation }) {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("Chargement des tâches...");
        
        setTimeout(() => {
            setTodos([
                { id: 1, title: "Faire les courses" },
                { id: 2, title: "Sortir le chien" },
                { id: 3, title: "Coder une app RN" },
                { id: 4, title: "Réviser React Native" },
                { id: 5, title: "Faire le TP 5" },
            ]);
            setLoading(false);
        }, 1000);
    }, []); // [] = exécute une seule fois au montage

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Chargement...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mes tâches TP 5</Text>
            
            <FlatList 
                data={todos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        style={styles.todoItem}
                        onPress={() => 
                            navigation.navigate("Details", { 
                                id: item.id, 
                                title: item.title 
                            })
                        }
                    >
                        <Text style={styles.todoText}>{item.title}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    loadingText: {
        fontSize: 20
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        color: '#333'
    },
    todoItem: {
        backgroundColor: '#f8f8f8',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0'
    },
    todoText: {
        fontSize: 18
    }
});
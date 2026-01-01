import React, { useEffect } from "react";
import { 
    View, 
    Text, 
    FlatList, 
    TouchableOpacity, 
    StyleSheet 
} from "react-native";
import { useSelector, useDispatch } from "react-redux"; // IMPORT REDUX
import { addTodo } from "../store/todosSlice";

export default function TodoListScreen({ navigation }) {
    // Récupérer les todos depuis Redux
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    // Ajouter des tâches initiales au chargement
    useEffect(() => {
        dispatch(addTodo({ id: 1, title: "Faire les courses" }));
        dispatch(addTodo({ id: 2, title: "Sortir le chien" }));
        dispatch(addTodo({ id: 3, title: "Coder une app RN" }));
        dispatch(addTodo({ id: 4, title: "Apprendre Redux" }));
        dispatch(addTodo({ id: 5, title: "Terminer le TP 6" }));
    }, [dispatch]);

    if (todos.length === 0) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Chargement des tâches...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mes tâches (Redux)</Text>
            <Text style={styles.subtitle}>Total: {todos.length} tâche(s)</Text>
            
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
                        <Text style={styles.todoText}>✓ {item.title}</Text>
                        <Text style={styles.todoId}>ID: {item.id}</Text>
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
        fontSize: 20,
        color: '#666'
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
        color: '#333'
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20
    },
    todoItem: {
        backgroundColor: '#f8f9fa',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#007AFF'
    },
    todoText: {
        fontSize: 18,
        fontWeight: '500'
    },
    todoId: {
        fontSize: 12,
        color: '#999',
        marginTop: 5
    }
});
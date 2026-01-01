import React, { useEffect } from "react";
import { 
    View, 
    Text, 
    FlatList, 
    TouchableOpacity, 
    StyleSheet 
} from "react-native";
import { useTodoStore } from "../store/useTodoStore";

export default function TodoListScreenZustand({ navigation }) {
    const { todos, addTodo } = useTodoStore();

    useEffect(() => {
        addTodo({ id: 1, title: "Faire les courses (Zustand)" });
        addTodo({ id: 2, title: "Sortir le chien (Zustand)" });
        addTodo({ id: 3, title: "Coder une app RN (Zustand)" });
    }, [addTodo]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mes tâches (Zustand)</Text>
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
        backgroundColor: '#e8f5e9',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8
    },
    todoText: {
        fontSize: 18
    }
});
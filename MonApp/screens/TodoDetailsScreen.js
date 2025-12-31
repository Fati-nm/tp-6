import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TodoDetailsScreen({ route }) {
    const { id, title } = route.params || {};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title || "Sans titre"}</Text>
            <Text style={styles.idText}>ID : {id || "N/A"}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#e8f4f8'
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 10
    },
    idText: {
        fontSize: 20,
        color: '#666'
    }
});
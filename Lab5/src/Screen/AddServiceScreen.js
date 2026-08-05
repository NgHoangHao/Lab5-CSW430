import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, } from '@react-navigation/native';
import { useState } from "react";
import axios from "axios";
import { StyleSheet, View, TextInput, TouchableOpacity, Text } from "react-native";
import { Alert } from "react-native";

const AddServiceScreen = () => {
    const navigation = useNavigation();
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const handleAddService = async () => {
        const token = await AsyncStorage.getItem('token');
        try {
            const response = await axios.post(
                "https://kami-backend-5rs0.onrender.com/services",
                {
                    name, price
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            Alert.alert("Add new service successfully");
            navigation.goBack();
        } catch (error) {
            console.error(error);
        } finally {
            console.log("Request completed");
        }
    };

    return (
        <View style={styles.container}>
            <Text >Name</Text>
            <TextInput
                style={styles.input}
                placeholder="Name"
                value={name}
                onChangeText={setName}
                autoCapitalize="none"
            />
            <Text >Price</Text>
            <TextInput
                style={styles.input}
                placeholder="Price"
                value={price}
                onChangeText={setPrice}
                autoCapitalize="none"
            />
            <TouchableOpacity style={styles.button} onPress={handleAddService}>
                <Text style={styles.buttonText}>Add Service</Text>
            </TouchableOpacity>
        </View>
    );

}

export default AddServiceScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 30,
        textAlign: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
    },
    button: {
        backgroundColor: "#ef506b",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 18,
    },
})


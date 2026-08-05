import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, } from '@react-navigation/native';
import { useState } from "react";
import axios from "axios";
import { StyleSheet, View, TextInput, TouchableOpacity, Text } from "react-native";

const LoginScreen = () => {
    const navigation = useNavigation();
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const response = await axios.post(
                "https://kami-backend-5rs0.onrender.com/auth",
                {
                    phone, password
                }
            );
            const {token, name} = response.data;
            await AsyncStorage.setItem("name",name);
            await AsyncStorage.setItem("token", token);
            navigation.replace("Home");
        } catch (error) {
            console.error(error);
        } finally {
            console.log("Request completed");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <TextInput
                style={styles.input}
                placeholder="Phone"
                value={phone}
                onChangeText={setPhone}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
            />
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>LOGIN</Text>
            </TouchableOpacity>
        </View>
    );

}

export default LoginScreen;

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


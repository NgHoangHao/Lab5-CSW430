import { StyleSheet, FlatList, Text, View, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigation, } from '@react-navigation/native';
import { Text as RNText } from 'react-native-paper';
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import * as React from 'react';

const HomeScreen = () => {
    const [services, setServices] = useState([]);
    const navigation = useNavigation();
    const [name, setName] = useState("");
    const getData = async () => {
        const token = await AsyncStorage.getItem('token');
        const name = await AsyncStorage.getItem('name');
        setName(name);
        try {
            const response = await axios.get(
                "https://kami-backend-5rs0.onrender.com/services",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setServices(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            console.log("Request completed");
        }
    };

    useFocusEffect(
        useCallback(() => {
            getData();
        }, [])
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <RNText variant="headlineSmall">Danh sách dịch vụ</RNText>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate("Add Service")}
                >
                    <Text style={styles.addText}>+</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={services}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => navigation.navigate("Service Detail", { id: item._id })}>
                        <View >
                            <View style={styles.list}>
                                <Text>Name:{item.name}</Text>
                                <Text>Price:{item.price}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );

}

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    header: {
        marginRight: 20,
        marginBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    list: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        marginBottom: 10,
        borderWidth: 2,
        borderRadius: 10,
        borderColor: "#eeeeee",
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#EF506B",
        justifyContent: "center",
        alignItems: "center",
    },

    addText: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "bold",
        lineHeight: 30,
    },
})
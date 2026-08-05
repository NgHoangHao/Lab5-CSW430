import { StyleSheet, FlatList, View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, } from '@react-navigation/native';
import { Icon } from "react-native-paper";
import { useEffect, useLayoutEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import axios from "axios";
import {
    Menu,
    MenuOptions,
    MenuOption,
    MenuTrigger,
} from 'react-native-popup-menu';

const ServiceDetail = ({ route }) => {
    const { id } = route.params;
    const [item, setItem] = useState("");
    const navigation = useNavigation();
    const getData = async () => {
        const token = await AsyncStorage.getItem('token');
        try {
            const response = await axios.get(
                `https://kami-backend-5rs0.onrender.com/services/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setItem(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            console.log("Request completed");
        }
    };

    const deleteData = async () => {
        const token = await AsyncStorage.getItem('token');
        try {
            const response = await axios.delete(
                `https://kami-backend-5rs0.onrender.com/services/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            Alert.alert("Delete service successfully");
            navigation.goBack();
        } catch (error) {
            console.error(error);
        } finally {
            console.log("Request completed");
        }
    };

    const confirmDelete = () => {
        Alert.alert(
            "Delete Service",
            "Are you sure you want to delete this service? This operation cannot be returned",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: deleteData,
                },
            ]
        );
    };

    useFocusEffect(
        useCallback(() => {
            getData();
        }, [])
    );

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <Menu>
                    <MenuTrigger>
                        <Icon
                            source="dots-vertical"
                            size={24}
                        />
                    </MenuTrigger>

                    <MenuOptions>
                        <MenuOption
                            onSelect={() => navigation.navigate("Update Service", { id, name: item?.name, price: item?.price })}
                            text="Update"
                        />
                        <MenuOption onSelect={confirmDelete}>
                            <Text style={{ color: "red" }}>Delete</Text>
                        </MenuOption>
                    </MenuOptions>
                </Menu>
            ),
        });
    }, [navigation, id, item]);

    return (
        <View style={styles.container}>
            <Text >Service name: {item?.name}</Text>
            <Text >Price: {item?.price}</Text>
            <Text >Creator: {item?.user?.name}</Text>
            <Text >Time: {item?.createdAt}</Text>
            <Text >Final Update: {item?.updatedAt}</Text>
        </View>
    );
}
export default ServiceDetail;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
})
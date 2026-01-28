import React from 'react';
import { View, Text, TouchableOpacity, Image, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

interface ImagePickerInputProps {
    imageUri?: string | null;
    onImageSelected: (uri: string) => void;
}

export const ImagePickerInput = ({ imageUri, onImageSelected }: ImagePickerInputProps) => {

    const pickImage = async (useCamera: boolean) => {
        try {
            let result;
            if (useCamera) {
                const permission = await ImagePicker.requestCameraPermissionsAsync();
                if (!permission.granted) {
                    Alert.alert("Permission refusée", "Nous avons besoin d'accéder à votre caméra.");
                    return;
                }
                result = await ImagePicker.launchCameraAsync({
                    mediaTypes: ImagePicker.MediaTypeOptions.Images,
                    allowsEditing: true,
                    aspect: [4, 3],
                    quality: 0.5,
                });
            } else {
                const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (!permission.granted) {
                    Alert.alert("Permission refusée", "Nous avons besoin d'accéder à vos photos.");
                    return;
                }
                result = await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: ImagePicker.MediaTypeOptions.Images,
                    allowsEditing: true,
                    aspect: [4, 3],
                    quality: 0.5,
                });
            }

            if (!result.canceled) {
                onImageSelected(result.assets[0].uri);
            }
        } catch (error) {
            console.error("Error picking image:", error);
            Alert.alert("Erreur", "Impossible de récupérer l'image.");
        }
    };

    const showOptions = () => {
        Alert.alert(
            "Ajouter une photo",
            "Choisissez une source",
            [
                { text: "Annuler", style: "cancel" },
                { text: "Prendre une photo", onPress: () => pickImage(true) },
                { text: "Choisir dans la galerie", onPress: () => pickImage(false) },
            ]
        );
    };

    return (
        <View className="mb-4">
            <Text className="text-gray-700 mb-2 font-medium">Photo de l'incident</Text>

            <TouchableOpacity
                onPress={showOptions}
                className={`w-full h-48 rounded-xl border-2 border-dashed border-gray-300 justify-center items-center bg-gray-50 overflow-hidden ${imageUri ? 'border-none' : ''}`}
            >
                {imageUri ? (
                    <Image source={{ uri: imageUri }} className="w-full h-full" resizeMode="cover" />
                ) : (
                    <View className="items-center">
                        <Ionicons name="camera" size={32} color="#9ca3af" />
                        <Text className="text-gray-400 mt-2">Appuyer pour ajouter</Text>
                    </View>
                )}
            </TouchableOpacity>

            {imageUri && (
                <TouchableOpacity
                    onPress={() => onImageSelected('')} // Clear image logic (need to handle null in parent)
                    className="absolute top-8 right-2 bg-black/50 p-1 rounded-full"
                >
                    <Ionicons name="close" size={20} color="white" />
                </TouchableOpacity>
            )}
        </View>
    );
};

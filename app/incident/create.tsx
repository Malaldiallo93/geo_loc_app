import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, Stack } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { ImagePickerInput } from '../../src/components/forms/ImagePickerInput';
import reportService from '../../src/services/reportService';

const reportSchema = z.object({
    title: z.string().min(3, "Titre trop court"),
    description: z.string().min(10, "Description trop courte"),
    severity: z.enum(['LOW', 'MEDIUM', 'HIGH']),
});

type ReportFormData = z.infer<typeof reportSchema>;

export default function CreateReportScreen() {
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Auto-get location
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status === 'granted') {
                let loc = await Location.getCurrentPositionAsync({});
                setLocation(loc);
            }
        })();
    }, []);

    const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm<ReportFormData>({
        resolver: zodResolver(reportSchema),
        defaultValues: {
            severity: 'MEDIUM',
        },
    });

    const selectedSeverity = watch('severity');

    const onSubmit = async (data: ReportFormData) => {
        if (!location) {
            Alert.alert("Erreur", "Localisation requise. Vérifiez vos permissions GPS.");
            return;
        }

        setIsSubmitting(true);
        try {
            // Mock API Call for dev without backend
            console.log("Submitting report:", { ...data, location, imageUri });

            // await reportService.submitReport({
            //     ...data,
            //     latitude: location.coords.latitude,
            //     longitude: location.coords.longitude,
            //     imageUri,
            // });

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            Alert.alert("Succès", "Incident signalé avec succès !", [
                { text: "OK", onPress: () => router.back() }
            ]);
        } catch (error) {
            console.error(error);
            Alert.alert("Erreur", "Impossible d'envoyer le rapport.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const SeverityButton = ({ value, label, color, activeColor }: any) => (
        <TouchableOpacity
            onPress={() => setValue('severity', value)}
            className={`flex-1 py-3 px-2 rounded-lg items-center border ${selectedSeverity === value ? `${activeColor} bg-opacity-10` : 'border-gray-200 bg-gray-50'}`}
            style={selectedSeverity === value ? { backgroundColor: color + '20', borderColor: color } : {}}
        >
            <Text className={`font-bold ${selectedSeverity === value ? '' : 'text-gray-500'}`} style={selectedSeverity === value ? { color } : {}}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView className="flex-1 bg-white">
            <Stack.Screen options={{ title: 'Nouveau Signalement', headerBackTitle: 'Retour' }} />

            <ScrollView className="flex-1 px-4 py-4">

                {/* Image Picker */}
                <ImagePickerInput
                    imageUri={imageUri}
                    onImageSelected={setImageUri}
                />

                {/* Title */}
                <View className="mb-4">
                    <Text className="text-gray-700 mb-1 font-medium">Titre</Text>
                    <Controller
                        control={control}
                        name="title"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                className="w-full border border-gray-300 rounded-lg p-3 bg-white"
                                placeholder="Ex: Fuite d'eau"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                            />
                        )}
                    />
                    {errors.title && <Text className="text-red-500 text-sm mt-1">{errors.title.message}</Text>}
                </View>

                {/* Description */}
                <View className="mb-4">
                    <Text className="text-gray-700 mb-1 font-medium">Description</Text>
                    <Controller
                        control={control}
                        name="description"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                className="w-full border border-gray-300 rounded-lg p-3 bg-white h-24"
                                placeholder="Détaillez le problème..."
                                multiline
                                textAlignVertical="top"
                                onBlur={onBlur}
                                onChangeText={onChange}
                                value={value}
                            />
                        )}
                    />
                    {errors.description && <Text className="text-red-500 text-sm mt-1">{errors.description.message}</Text>}
                </View>

                {/* Severity */}
                <View className="mb-6">
                    <Text className="text-gray-700 mb-2 font-medium">Urgence</Text>
                    <View className="flex-row gap-2">
                        <SeverityButton value="LOW" label="Faible" color="#16a34a" activeColor="border-green-600" />
                        <SeverityButton value="MEDIUM" label="Moyenne" color="#ea580c" activeColor="border-orange-600" />
                        <SeverityButton value="HIGH" label="Haute" color="#dc2626" activeColor="border-red-600" />
                    </View>
                </View>

                {/* Location Info */}
                <View className="mb-6 flex-row items-center">
                    <Ionicons name={location ? "location" : "location-outline"} size={20} color={location ? "#0284c7" : "#9ca3af"} />
                    <Text className="text-sm text-gray-500 ml-2">
                        {location ? `Position : ${location.coords.latitude.toFixed(4)}, ${location.coords.longitude.toFixed(4)}` : "Recherche de la position..."}
                    </Text>
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                    className="w-full bg-blue-600 rounded-lg p-4 items-center mb-10"
                    onPress={handleSubmit(onSubmit)}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-lg">Envoyer le signalement</Text>
                    )}
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

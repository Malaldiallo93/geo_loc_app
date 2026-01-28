import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';
import { MOCK_INCIDENTS } from '../../src/constants/mockData';

const getSeverityColor = (severity: string) => {
    switch (severity) {
        case 'HIGH': return 'text-red-600 bg-red-100 border-red-200';
        case 'MEDIUM': return 'text-orange-600 bg-orange-100 border-orange-200';
        case 'LOW': return 'text-green-600 bg-green-100 border-green-200';
        default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
};

const getStatusColor = (status: string) => {
    switch (status) {
        case 'RESOLVED': return 'text-green-700 bg-green-50 border-green-200';
        case 'IN_PROGRESS': return 'text-blue-700 bg-blue-50 border-blue-200';
        case 'OPEN': return 'text-gray-700 bg-gray-50 border-gray-200';
        default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
};

const getStatusLabel = (status: string) => {
    switch (status) {
        case 'OPEN': return 'Ouvert';
        case 'IN_PROGRESS': return 'En cours';
        case 'RESOLVED': return 'Résolu';
        default: return status;
    }
};

export default function IncidentDetailScreen() {
    const { id } = useLocalSearchParams();
    const incident = MOCK_INCIDENTS.find(i => i.id === id);

    if (!incident) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center bg-white">
                <Text className="text-gray-500">Incident introuvable</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4">
                    <Text className="text-blue-600">Retour</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Incident: ${incident.title} - ${incident.address}`,
            });
        } catch (error: any) {
            Alert.alert(error.message || "Impossible de partager");
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <Stack.Screen options={{
                title: 'Détail Incident',
                headerRight: () => (
                    <TouchableOpacity onPress={handleShare}>
                        <Ionicons name="share-outline" size={24} color="#0284c7" />
                    </TouchableOpacity>
                )
            }} />

            <ScrollView className="flex-1">
                {/* Map Header */}
                <View className="h-64 w-full">
                    <MapView
                        style={{ flex: 1 }}
                        initialRegion={{
                            latitude: incident.latitude,
                            longitude: incident.longitude,
                            latitudeDelta: 0.005,
                            longitudeDelta: 0.005,
                        }}
                        scrollEnabled={false}
                        zoomEnabled={false}
                    >
                        <Marker
                            coordinate={{ latitude: incident.latitude, longitude: incident.longitude }}
                        />
                    </MapView>
                </View>

                <View className="px-6 py-6 rounded-t-3xl bg-white -mt-6 shadow-lg">
                    {/* Header info */}
                    <View className="flex-row justify-between items-start mb-4">
                        <View className="flex-1 mr-4">
                            <Text className="text-2xl font-bold text-gray-900 mb-2">{incident.title}</Text>
                            <View className="flex-row items-center">
                                <Ionicons name="location-outline" size={16} color="#6b7280" />
                                <Text className="text-gray-500 ml-1 text-sm">{incident.address}</Text>
                            </View>
                        </View>

                        <View className={`px-3 py-1 rounded-full border ${getSeverityColor(incident.severity).split(' ')[1]} ${getSeverityColor(incident.severity).split(' ')[2]}`}>
                            <Text className={`text-xs font-bold ${getSeverityColor(incident.severity).split(' ')[0]}`}>{incident.severity}</Text>
                        </View>
                    </View>

                    {/* Status */}
                    <View className="flex-row items-center mb-6">
                        <Text className="text-gray-500 mr-2 font-medium">Statut :</Text>
                        <View className={`px-3 py-1 rounded-md border ${getStatusColor(incident.status).split(' ')[1]} ${getStatusColor(incident.status).split(' ')[2]}`}>
                            <Text className={`text-sm font-semibold ${getStatusColor(incident.status).split(' ')[0]}`}>{getStatusLabel(incident.status)}</Text>
                        </View>
                    </View>

                    <View className="h-[1px] bg-gray-100 mb-6" />

                    {/* Description */}
                    <Text className="text-lg font-semibold text-gray-900 mb-2">Description</Text>
                    <Text className="text-gray-600 leading-6 mb-8">{incident.description}</Text>

                    {/* Actions */}
                    {incident.status !== 'RESOLVED' && (
                        <TouchableOpacity
                            className="w-full bg-blue-600 py-4 rounded-xl items-center shadow-sm active:bg-blue-700"
                            onPress={() => Alert.alert("Action", "Marquer comme résolu ?")}
                        >
                            <Text className="text-white font-bold text-lg">Prendre en charge</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

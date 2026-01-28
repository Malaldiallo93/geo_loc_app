import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MOCK_INCIDENTS } from '../../src/constants/mockData';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const getSeverityColor = (severity: string) => {
    switch (severity) {
        case 'HIGH': return 'bg-red-100 text-red-700';
        case 'MEDIUM': return 'bg-orange-100 text-orange-700';
        case 'LOW': return 'bg-green-100 text-green-700';
        default: return 'bg-gray-100 text-gray-700';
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

export default function ListScreen() {
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        // Simulate Refetch
        setTimeout(() => {
            setRefreshing(false);
        }, 1500);
    }, []);

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="px-4 pt-4 pb-2">
                <Text className="text-2xl font-bold mb-4">Incidents Signalés</Text>
            </View>

            <FlatList
                data={MOCK_INCIDENTS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 80 }} // Replaced className for TS
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#0284c7" />
                }
                renderItem={({ item }) => (
                    <TouchableOpacity
                        className="flex-row items-center p-4 mb-3 bg-white border border-gray-200 rounded-xl shadow-sm active:bg-gray-50"
                        onPress={() => {
                            router.push(`/incident/${item.id}` as any);
                        }}
                    >
                        <View className={`h-12 w-12 rounded-full justify-center items-center mr-4 ${item.status === 'RESOLVED' ? 'bg-green-100' : 'bg-blue-50'}`}>
                            <Ionicons name="construct" size={24} color={item.status === 'RESOLVED' ? '#15803d' : '#0284c7'} />
                        </View>

                        <View className="flex-1">
                            <View className="flex-row justify-between items-start mb-1">
                                <Text className="font-bold text-gray-900 text-base flex-1 mr-2" numberOfLines={1}>{item.title}</Text>
                                <View className={`px-2 py-1 rounded-md ${getSeverityColor(item.severity).split(' ')[0]}`}>
                                    <Text className={`text-xs font-bold ${getSeverityColor(item.severity).split(' ')[1]}`}>{item.severity}</Text>
                                </View>
                            </View>

                            <Text className="text-gray-500 text-sm mb-2" numberOfLines={2}>{item.description}</Text>

                            <View className="flex-row items-center">
                                <Ionicons name="location-outline" size={14} color="#6b7280" />
                                <Text className="text-gray-400 text-xs ml-1 flex-1" numberOfLines={1}>{item.address}</Text>
                                <Text className="text-xs text-gray-400 font-medium ml-2">{getStatusLabel(item.status)}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}

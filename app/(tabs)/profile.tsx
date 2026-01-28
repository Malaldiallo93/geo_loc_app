import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
    const { user, logout } = useAuthStore();
    const [isAvailable, setIsAvailable] = useState(true);

    const handleLogout = async () => {
        Alert.alert(
            "Déconnexion",
            "Êtes-vous sûr de vouloir vous déconnecter ?",
            [
                { text: "Annuler", style: "cancel" },
                {
                    text: "Se déconnecter",
                    style: "destructive",
                    onPress: async () => {
                        await logout();
                        Alert.alert("Déconnecté", "Vous avez été déconnecté (Mode Démo)");
                    }
                }
            ]
        );
    };

    const handleLogin = () => {
        router.push('/(auth)/login' as any);
    };

    if (!user) {
        // GUEST VIEW
        return (
            <SafeAreaView className="flex-1 bg-white items-center justify-center p-6">
                <View className="items-center mb-8">
                    <View className="h-24 w-24 bg-blue-50 rounded-full items-center justify-center mb-4">
                        <Ionicons name="people-outline" size={40} color="#0284c7" />
                    </View>
                    <Text className="text-2xl font-bold text-gray-900 mb-2">Espace Public</Text>
                    <Text className="text-gray-500 text-center">
                        Vous pouvez signaler des incidents sans compte. Connectez-vous si vous êtes un technicien.
                    </Text>
                </View>

                <TouchableOpacity
                    className="w-full bg-blue-600 p-4 rounded-xl items-center mb-4"
                    onPress={handleLogin}
                >
                    <Text className="text-white font-bold text-lg">Se connecter (Accès Pro)</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="p-4"
                    onPress={() => router.push('/(tabs)/list' as any)}
                >
                    <Text className="text-blue-600 font-medium">Voir les incidents signalés</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    // PROFESSIONAL DASHBOARD
    const stats = [
        { label: 'Incidents Traités', value: '142', icon: 'checkmark-circle', color: '#16a34a' },
        { label: 'En Cours', value: '3', icon: 'time', color: '#ea580c' },
        { label: 'Temps Moyen', value: '2h 15', icon: 'speedometer', color: '#2563eb' },
    ];

    const menuItems = [
        { label: 'Mes Interventions', icon: 'briefcase-outline', action: () => router.push('/(tabs)/list' as any) },
        { label: 'Planning', icon: 'calendar-outline', action: () => Alert.alert('Bientôt', 'Fonctionnalité en cours de développement') },
        { label: 'Performances', icon: 'bar-chart-outline', action: () => Alert.alert('Bientôt', 'Statistiques détaillées à venir') },
        { label: 'Paramètres', icon: 'settings-outline', action: () => Alert.alert('Paramètres', 'Configuration de l\'application') },
    ];

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Header Section */}
                <View className="bg-white p-6 rounded-b-3xl shadow-sm mb-6">
                    <View className="flex-row items-center mb-6">
                        <View className="h-20 w-20 rounded-full bg-blue-100 items-center justify-center mr-4 border-2 border-white shadow-sm">
                            {/* Placeholder Avatar */}
                            <Text className="text-2xl font-bold text-blue-600">
                                {user?.name ? user.name.charAt(0).toUpperCase() : 'T'}
                            </Text>
                        </View>
                        <View>
                            <Text className="text-2xl font-bold text-gray-900">{user?.name || 'Technicien'}</Text>
                            <View className="bg-blue-100 px-3 py-1 rounded-full self-start mt-1">
                                <Text className="text-blue-700 text-xs font-bold uppercase tracking-wider">
                                    {user?.role || 'Technicien Senior'}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View className="flex-row items-center justify-between bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <View className="flex-row items-center">
                            <View className={`h-3 w-3 rounded-full mr-2 ${isAvailable ? 'bg-green-500' : 'bg-gray-400'}`} />
                            <Text className="text-gray-700 font-medium">Statut: {isAvailable ? 'Disponible' : 'Indisponible'}</Text>
                        </View>
                        <Switch
                            trackColor={{ false: "#767577", true: "#bfdbfe" }}
                            thumbColor={isAvailable ? "#2563eb" : "#f4f3f4"}
                            onValueChange={() => setIsAvailable(!isAvailable)}
                            value={isAvailable}
                        />
                    </View>
                </View>

                <View className="px-6">
                    {/* Stats Grid */}
                    <Text className="text-lg font-bold text-gray-900 mb-4">Aperçu du mois</Text>
                    <View className="flex-row justify-between mb-8">
                        {stats.map((stat, index) => (
                            <View key={index} className="bg-white p-3 rounded-xl shadow-sm w-[31%] items-center border border-gray-100">
                                <Ionicons name={stat.icon as any} size={24} color={stat.color} style={{ marginBottom: 4 }} />
                                <Text className="text-xl font-bold text-gray-900">{stat.value}</Text>
                                <Text className="text-xs text-gray-500 text-center mt-1">{stat.label}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Menu Section */}
                    <Text className="text-lg font-bold text-gray-900 mb-4">Menu</Text>
                    <View className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                        {menuItems.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                className={`flex-row items-center p-4 ${index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''}`}
                                onPress={item.action}
                            >
                                <View className="bg-gray-50 p-2 rounded-lg mr-4">
                                    <Ionicons name={item.icon as any} size={20} color="#4b5563" />
                                </View>
                                <Text className="flex-1 text-gray-700 font-medium">{item.label}</Text>
                                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Logout Button */}
                    <TouchableOpacity
                        className="bg-red-50 p-4 rounded-xl items-center border border-red-100 flex-row justify-center mb-8"
                        onPress={handleLogout}
                    >
                        <Ionicons name="log-out-outline" size={20} color="#dc2626" style={{ marginRight: 8 }} />
                        <Text className="text-red-600 font-bold">Se déconnecter</Text>
                    </TouchableOpacity>

                    <Text className="text-center text-gray-400 text-xs mb-8">Version 1.0.0 • GeoFix Mobile</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

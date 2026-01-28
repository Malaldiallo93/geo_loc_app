import React from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const loginSchema = z.object({
    email: z.string().email('Email invalide'),
    password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen() {
    const { login } = useAuthStore();
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsSubmitting(true);
        try {
            // MOCK LOGIN FOR DEVELOPMENT
            setTimeout(() => {
                login({
                    id: '1',
                    email: data.email,
                    name: 'Technicien Demo',
                    role: 'TECHNICIAN'
                }, 'mock-jwt-token');

                router.replace('/(tabs)/profile' as any);
            }, 1000);

        } catch (error) {
            console.error(error);
            Alert.alert('Erreur', 'Impossible de se connecter. Vérifiez vos identifiants.');
        } finally {
            // setIsSubmitting(false); // allow unmount
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>

                    {/* Header / Logo Area */}
                    <View className="items-center mb-10">
                        <Image
                            source={require('../../assets/images/icon.png')}
                            style={{ width: 100, height: 100, borderRadius: 20 }}
                            resizeMode="contain"
                        />
                        <Text className="text-4xl font-extrabold text-gray-900 tracking-tight mt-4">GeoFix</Text>
                        <Text className="text-gray-500 mt-2 text-center text-base">Espace Professionnel</Text>
                    </View>

                    {/* Login Card */}
                    <View className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <Text className="text-xl font-bold text-gray-800 mb-6 text-center">Connexion</Text>

                        {/* Email Input */}
                        <View className="mb-4">
                            <Text className="text-gray-600 text-sm font-medium mb-1.5 ml-1">Email</Text>
                            <View className="flex-row items-center border border-gray-200 rounded-xl bg-gray-50 px-4 focus:border-blue-500 focus:bg-white transition-all">
                                <Ionicons name="mail-outline" size={20} color="#6b7280" />
                                <Controller
                                    control={control}
                                    name="email"
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <TextInput
                                            className="flex-1 p-4 text-gray-900"
                                            placeholder="nom@exemple.com"
                                            placeholderTextColor="#9ca3af"
                                            onBlur={onBlur}
                                            onChangeText={onChange}
                                            value={value}
                                            autoCapitalize="none"
                                            keyboardType="email-address"
                                        />
                                    )}
                                />
                            </View>
                            {errors.email && <Text className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</Text>}
                        </View>

                        {/* Password Input */}
                        <View className="mb-8">
                            <Text className="text-gray-600 text-sm font-medium mb-1.5 ml-1">Mot de passe</Text>
                            <View className="flex-row items-center border border-gray-200 rounded-xl bg-gray-50 px-4 focus:border-blue-500 focus:bg-white transition-all">
                                <Ionicons name="lock-closed-outline" size={20} color="#6b7280" />
                                <Controller
                                    control={control}
                                    name="password"
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <TextInput
                                            className="flex-1 p-4 text-gray-900"
                                            placeholder="••••••••"
                                            placeholderTextColor="#9ca3af"
                                            onBlur={onBlur}
                                            onChangeText={onChange}
                                            value={value}
                                            secureTextEntry
                                        />
                                    )}
                                />
                            </View>
                            {errors.password && <Text className="text-red-500 text-xs mt-1 ml-1">{errors.password.message}</Text>}
                        </View>

                        {/* Submit Button */}
                        <TouchableOpacity
                            className="w-full bg-blue-600 rounded-xl p-4 items-center shadow-md shadow-blue-200 active:bg-blue-700"
                            onPress={handleSubmit(onSubmit)}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text className="text-white font-bold text-lg tracking-wide">Se connecter</Text>
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* Footer */}
                    <View className="flex-row justify-center mt-8">
                        <Text className="text-gray-500">Nouveau technicien ? </Text>
                        <TouchableOpacity onPress={() => router.push('/(auth)/register' as any)}>
                            <Text className="text-blue-600 font-bold ml-1">Créer un compte</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        className="mt-8 self-center"
                        onPress={() => router.replace('/(tabs)' as any)} // Fallback to map
                    >
                        <Text className="text-gray-400 text-sm">Retourner à la carte (Public)</Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

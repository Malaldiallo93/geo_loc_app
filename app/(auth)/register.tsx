import React from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, ScrollView, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { router, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const registerSchema = z.object({
    name: z.string().min(2, 'Le nom est trop court'),
    email: z.string().email('Email invalide'),
    password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
    const { login } = useAuthStore();
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const { control, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        setIsSubmitting(true);
        try {
            // MOCK REGISTER
            setTimeout(() => {
                login({
                    id: Math.random().toString(),
                    email: data.email,
                    name: data.name,
                    role: 'TECHNICIAN'
                }, 'mock-jwt-token-new-user');

                router.replace('/(tabs)/profile' as any);
            }, 1000);

        } catch (error) {
            console.error(error);
            Alert.alert('Erreur', 'Impossible de créer le compte.');
        } finally {
            // setIsSubmitting(false);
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

                    {/* Header */}
                    <View className="items-center mb-8">
                        <Image
                            source={require('../../assets/images/icon.png')}
                            style={{ width: 80, height: 80, borderRadius: 16, marginBottom: 16 }}
                            resizeMode="contain"
                        />
                        <Text className="text-3xl font-extrabold text-gray-900 tracking-tight">Inscription</Text>
                        <Text className="text-gray-500 mt-2 text-center text-base">Rejoignez l'équipe technique GeoFix</Text>
                    </View>

                    {/* Register Card */}
                    <View className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">

                        {/* Name Input */}
                        <View className="mb-4">
                            <Text className="text-gray-600 text-sm font-medium mb-1.5 ml-1">Nom complet</Text>
                            <View className="flex-row items-center border border-gray-200 rounded-xl bg-gray-50 px-4 focus:border-blue-500 focus:bg-white transition-all">
                                <Ionicons name="person-outline" size={20} color="#6b7280" />
                                <Controller
                                    control={control}
                                    name="name"
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <TextInput
                                            className="flex-1 p-4 text-gray-900"
                                            placeholder="Jean Dupont"
                                            placeholderTextColor="#9ca3af"
                                            onBlur={onBlur}
                                            onChangeText={onChange}
                                            value={value}
                                        />
                                    )}
                                />
                            </View>
                            {errors.name && <Text className="text-red-500 text-xs mt-1 ml-1">{errors.name.message}</Text>}
                        </View>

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
                                            placeholder="tech@geofix.com"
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
                        <View className="mb-4">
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

                        {/* Confirm Password Input */}
                        <View className="mb-8">
                            <Text className="text-gray-600 text-sm font-medium mb-1.5 ml-1">Confirmer</Text>
                            <View className="flex-row items-center border border-gray-200 rounded-xl bg-gray-50 px-4 focus:border-blue-500 focus:bg-white transition-all">
                                <Ionicons name="lock-closed-outline" size={20} color="#6b7280" />
                                <Controller
                                    control={control}
                                    name="confirmPassword"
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
                            {errors.confirmPassword && <Text className="text-red-500 text-xs mt-1 ml-1">{errors.confirmPassword.message}</Text>}
                        </View>

                        <TouchableOpacity
                            className="w-full bg-blue-600 rounded-xl p-4 items-center shadow-md shadow-blue-200 active:bg-blue-700"
                            onPress={handleSubmit(onSubmit)}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text className="text-white font-bold text-lg tracking-wide">S'inscrire</Text>
                            )}
                        </TouchableOpacity>
                    </View>

                    <View className="flex-row justify-center mt-8">
                        <Text className="text-gray-600">Déjà un compte ? </Text>
                        <Link href="/(auth)/login" asChild>
                            <TouchableOpacity>
                                <Text className="text-blue-600 font-bold ml-1">Se connecter</Text>
                            </TouchableOpacity>
                        </Link>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

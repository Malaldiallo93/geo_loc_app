import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Detect the correct backend URL based on platform
const getBaseUrl = () => {
    if (Platform.OS === 'android') {
        return 'http://10.0.2.2:3000/api'; // Android Emulator
    }
    return 'http://localhost:3000/api'; // iOS Simulator & Web
    // For physical device, replace with your local IP: http://192.168.x.x:3000/api
};

export const API_URL = getBaseUrl();

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Add Token
api.interceptors.request.use(
    async (config) => {
        const token = await SecureStore.getItemAsync('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor: Handle 401 (Logout)
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            // Retrieve functionality to logout from store if needed or handle globally
            await SecureStore.deleteItemAsync('token');
        }
        return Promise.reject(error);
    }
);

export default api;

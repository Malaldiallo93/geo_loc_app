import api from './api';
import { Platform } from 'react-native';

export interface ReportData {
    title: string;
    description: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH';
    latitude: number;
    longitude: number;
    imageUri?: string | null;
}

const submitReport = async (data: ReportData) => {
    const formData = new FormData();

    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('severity', data.severity);
    formData.append('latitude', String(data.latitude));
    formData.append('longitude', String(data.longitude));

    if (data.imageUri) {
        const filename = data.imageUri.split('/').pop() || 'photo.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : 'image/jpeg';

        // @ts-ignore: FormData in React Native expects name, type, uri
        formData.append('image', {
            uri: Platform.OS === 'ios' ? data.imageUri.replace('file://', '') : data.imageUri,
            name: filename,
            type,
        });
    }

    // NOTE: Ensure your backend handles 'multipart/form-data'
    const response = await api.post('/incidents', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

export default {
    submitReport,
};

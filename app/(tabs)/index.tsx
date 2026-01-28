import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { router, Href } from 'expo-router';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_INCIDENTS } from '../../src/constants/mockData';
import { Loading } from '../../src/components/ui/Loading';

export default function MapScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const mapRef = useRef<MapView>(null);

  // Default region (Conakry)
  const [region, setRegion] = useState({
    latitude: 9.5092,
    longitude: -13.7122,
    latitudeDelta: 0.015,
    longitudeDelta: 0.015,
  });

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        setIsLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);

      // Update region to user location
      // setRegion({
      //   latitude: location.coords.latitude,
      //   longitude: location.coords.longitude,
      //   latitudeDelta: 0.01,
      //   longitudeDelta: 0.01,
      // });

      setIsLoading(false);
    })();
  }, []);

  const handleRecenter = () => {
    if (location && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    } else {
      Alert.alert("Localisation introuvable", "Impossible de récupérer votre position.");
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region} // Use initialRegion for startup
        // region={region} // Removed to avoid sticking to state if user pans
        showsUserLocation={true}
        showsMyLocationButton={false} // Custom button below
      >
        {MOCK_INCIDENTS.map((incident) => (
          <Marker
            key={incident.id}
            coordinate={{
              latitude: incident.latitude,
              longitude: incident.longitude,
            }}
            title={incident.title}
            description={incident.description}
            pinColor={incident.severity === 'HIGH' ? 'red' : incident.severity === 'MEDIUM' ? 'orange' : 'green'}
          >
            <Callout onPress={() => router.push(`/incident/${incident.id}` as Href)}>
              <View style={{ padding: 10, minWidth: 150 }}>
                <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>{incident.title}</Text>
                <Text numberOfLines={2}>{incident.description}</Text>
                <Text style={{ color: '#0284c7', marginTop: 5 }}>Voir détails...</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/incident/create' as Href)}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.recenter}
        onPress={handleRecenter}
      >
        <Ionicons name="locate" size={24} color="#0284c7" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#0284c7',
    borderRadius: 50,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  recenter: {
    position: 'absolute',
    bottom: 96, // Above FAB
    right: 24,
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  }
});

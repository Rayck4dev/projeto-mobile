import React from "react";

import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

import MapView, { Marker } from "react-native-maps";

import { MapPin, Navigation, Store } from "lucide-react-native";

import {
  NearbyMarket,
  formatDistance,
} from "@/src/services/nearbyMarketsService";

interface LocationMapCardProps {
  address: string;

  location: {
    latitude: number;
    longitude: number;
  } | null;

  loading: boolean;

  onGetLocation: () => void;

  nearestMarket?: NearbyMarket | null;

  loadingMarkets?: boolean;
}

export function LocationMapCard({
  address,
  location,
  loading,
  onGetLocation,
  nearestMarket,
  loadingMarkets,
}: LocationMapCardProps) {
  const marketCoord = nearestMarket
    ? {
        latitude: nearestMarket.lat,
        longitude: nearestMarket.lon,
      }
    : null;

  return (
    <View className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mt-6">
      <View className="h-48 w-full bg-gray-200">
        {location ? (
          <MapView
            style={{ flex: 1 }}
            mapType="standard"
            initialRegion={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
            scrollEnabled={true}
            zoomEnabled={true}
            rotateEnabled={false}
            pitchEnabled={false}
            showsCompass={false}
            showsScale={false}
            showsBuildings={true}
            showsTraffic={false}
            showsIndoors={true}
          >
            <Marker
              coordinate={location}
              title="Você está aqui"
              pinColor="#f97316"
            />

            {marketCoord && (
              <Marker
                coordinate={marketCoord}
                title={nearestMarket?.name}
                description={`Distância: ${formatDistance(
                  nearestMarket?.distanceMeters || 0,
                )}`}
                pinColor="#16a34a"
              />
            )}
          </MapView>
        ) : (
          <View className="flex-1 items-center justify-center p-5">
            <MapPin color="#9ca3af" size={32} />

            <Text className="text-gray-400 text-center mt-2 text-xs">
              O mapa será exibido após encontrar sua localização
            </Text>
          </View>
        )}
      </View>

      <View className="p-5">
        <View className="flex-row items-center mb-3">
          <View className="bg-orange-100 p-2 rounded-full">
            <MapPin color="#f97316" size={18} />
          </View>

          <View className="ml-3 flex-1">
            <Text className="text-gray-400 text-[10px] font-bold uppercase">
              Sua localização
            </Text>

            <Text
              className="text-gray-800 font-semibold text-sm"
              numberOfLines={1}
            >
              {address ||
                (location
                  ? `${location.latitude.toFixed(
                      4,
                    )}, ${location.longitude.toFixed(4)}`
                  : "Localização não definida")}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center mb-4">
          <View className="bg-green-100 p-2 rounded-full">
            <Store color="#16a34a" size={18} />
          </View>

          <View className="ml-3 flex-1">
            <Text className="text-gray-400 text-[10px] font-bold uppercase">
              Mercado mais próximo
            </Text>

            {loadingMarkets ? (
              <View className="flex-row items-center mt-1">
                <ActivityIndicator color="#16a34a" size="small" />

                <Text className="text-gray-400 text-xs ml-2">
                  Buscando mercados...
                </Text>
              </View>
            ) : nearestMarket ? (
              <View className="flex-row items-center justify-between">
                <Text
                  className="text-gray-800 font-bold flex-1"
                  numberOfLines={1}
                >
                  {nearestMarket.name}
                </Text>

                <View className="bg-green-50 px-2 py-0.5 rounded-full ml-2">
                  <Text className="text-green-700 text-xs font-bold">
                    {formatDistance(nearestMarket.distanceMeters)}
                  </Text>
                </View>
              </View>
            ) : location ? (
              <Text className="text-gray-400 text-sm">
                Nenhum mercado encontrado em 5 km
              </Text>
            ) : (
              <Text className="text-gray-400 text-sm">
                Obtenha sua localização primeiro
              </Text>
            )}
          </View>
        </View>

        <TouchableOpacity
          onPress={onGetLocation}
          disabled={loading}
          className="bg-orange-500 py-3 rounded-xl flex-row items-center justify-center active:bg-orange-600"
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Navigation color="#fff" size={18} />

              <Text className="ml-2 text-white font-bold">
                {location ? "Atualizar Localização" : "Buscar Localização"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

import { supabase } from "@/src/lib/supabaseClient";
import { useFocusEffect, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { MapPin } from "lucide-react-native";
import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import HomeCard from "@/src/components/home/HomeCard";
import HomeHeader from "@/src/components/home/HomeHeader";
import { LocationMapCard } from "@/src/components/home/LocationCard";
import { GamificationCard } from "@/src/components/profile/GamificationCard";
import { useUserLocation } from "@/src/hooks/useUserLocation";
import {
  findNearbyMarkets,
  NearbyMarket,
} from "@/src/services/nearbyMarketsService";

export default function HomeScreen() {
  const router = useRouter();

  const [profile, setProfile] = useState<any>(null);
  const [avatarUrl, setAvatarUrl] = useState<string>("");

  const { location, address, loading, getAbsoluteLocation } = useUserLocation();

  const [nearestMarket, setNearestMarket] = useState<NearbyMarket | null>(null);
  const [loadingMarkets, setLoadingMarkets] = useState(false);

  const fetchUserData = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: p } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (p) {
      setProfile(p);

      if (p.avatar_url) {
        const { data } = supabase.storage
          .from("avatars")
          .getPublicUrl(p.avatar_url);
        setAvatarUrl(data.publicUrl);
      } else {
        setAvatarUrl(
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            p.name || p.username,
          )}&background=f97316&color=fff&bold=true`,
        );
      }
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchUserData();
    }, []),
  );

  useEffect(() => {
    if (!location) return;

    setLoadingMarkets(true);
    setNearestMarket(null);

    findNearbyMarkets(location.latitude, location.longitude)
      .then((markets) => {
        if (markets.length > 0) {
          setNearestMarket(markets[0]);
        }
      })
      .catch((err) => {
        console.warn("Erro ao buscar mercados proximos:", err);
      })
      .finally(() => {
        setLoadingMarkets(false);
      });
  }, [location]);

  return (
    <View className="flex-1 bg-[#F6F1EE]">

      <SafeAreaView className="bg-[#F7BE2C]" edges={["top"]} />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <HomeHeader
          title={`Olá, ${profile?.name?.split(" ")[3] || profile?.username || "..."}`}
          subtitle="Economize em suas proximas compras"
          avatarUrl={avatarUrl}
        />

        <View className="px-6 -mt-8">
          <GamificationCard xp={profile?.xp || 0} level={profile?.level || 1} />

          <View className="flex-row space-x-4 mb-6">
            <HomeCard
              title="Minhas Listas"
              iconType="material"
              iconName="checklist"
              onPress={() => router.push("/mylists")}
            />
          </View>

          <View className="ml-2">
            <View className="flex-row items-center space-x-2 ">
              <MapPin color="#fb923c" size={20} />
              <Text className="font-bold text-xl text-gray-800 ml-2 mt-1">
                Explore a regiao
              </Text>
            </View>
            <Text className="font-sans text-sm text-gray-500 italic mt-2">
              Encontre os supermercados perto de você
            </Text>
          </View>

          <LocationMapCard
            address={address}
            location={location}
            loading={loading}
            onGetLocation={getAbsoluteLocation}
            nearestMarket={nearestMarket}
            loadingMarkets={loadingMarkets}
          />
        </View>
      </ScrollView>
    </View>
  );
}

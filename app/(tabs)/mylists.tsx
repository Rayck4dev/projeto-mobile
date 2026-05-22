import Header from "../components/Header";
import ListCard from "../components/ListCard";
import { supabase } from "@/src/lib/supabaseClient";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";

export default function MyListsScreen() {
  const [lists, setLists] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const router = useRouter();

  const fetchLists = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase
        .from("lists")
        .select(`
          id,
          name,
          created_at,
          list_products (
            products (
              done
            )
          )
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Erro ao buscar listas:", error);
        setLists([]);
      } else if (data) {
        const formatted = data.map((list: any) => {
          const items = list.list_products || [];

          return {
            id: list.id,
            name: list.name,
            total: items.length,
            done: items.filter(
              (item: any) => item.products?.done,
            ).length,
          };
        });

        setLists(formatted);
      }
    } catch (err) {
      console.error("Erro ao buscar listas:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchLists();
    }, []),
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchLists();
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#FB923C" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <Header
        title="Minhas Listas"
        subtitle="Organize suas compras"
      />

      <FlatList
        data={lists}
        keyExtractor={(item) => String(item.id)}
        contentContainerClassName="p-5"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#FB923C"
            colors={["#FB923C"]}
          />
        }
        renderItem={({ item }) => (
          <View className="mb-4">
            <ListCard
              nome={item.name}
              itens={item.done}
              total={item.total}
              onPress={() =>
                router.push(`/listas/${item.id}`)
              }
            />
          </View>
        )}
        ListEmptyComponent={
          <View className="mt-10 items-center">
            <Text className="text-center text-base font-medium text-nav">
              Toque no + para criar sua primeira lista!
            </Text>
          </View>
        }
      />
    </View>
  );
}
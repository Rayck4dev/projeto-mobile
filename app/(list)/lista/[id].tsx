import React, { useState } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { useListDetails } from "@/src/hooks/useListDetails";
import { ProductItem } from "@/src/components/lists/ProductItem";
import { supabase } from "@/src/lib/supabaseClient";
import { GamificationAPI } from "@/src/services/gamificationService";
import { GamificationModal } from "@/src/components/ui/GamificationModal";

export default function ListDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const {
    products,
    listName,
    loading,
    listTotalValue,
    isAllDone,
    toggleDone,
  } = useListDetails(id as string);

  const [modalVisible, setModalVisible] = useState(false);

  const [modalData, setModalData] = useState<{
    type: "levelUp" | "bonus";
    value: number | string;
  }>({
    type: "bonus",
    value: 0,
  });

  const handleToggle = async (
    productId: string,
    currentStatus: boolean,
  ) => {
    await toggleDone(productId, currentStatus);

    if (!currentStatus) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const result = await GamificationAPI.addExperience(
          user.id,
          GamificationAPI.XP_PER_ITEM,
        );

        if (result?.leveledUp) {
          setModalData({
            type: "levelUp",
            value: result.level,
          });

          setModalVisible(true);
        }
      }
    }
  };

  const handleFinalizeList = async () => {
    if (!isAllDone) {
      Alert.alert(
        "Lista incompleta",
        "Complete todos os itens para ganhar o bônus de finalização!",
      );

      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const result = await GamificationAPI.addExperience(
        user.id,
        GamificationAPI.XP_PER_LIST,
      );

      if (result?.leveledUp) {
        setModalData({
          type: "levelUp",
          value: result.level,
        });
      } else {
        setModalData({
          type: "bonus",
          value: GamificationAPI.XP_PER_LIST,
        });
      }

      setModalVisible(true);
    } else {
      router.back();
    }
  };

  const deleteList = () => {
    Alert.alert(
      "Apagar Lista?",
      "Isso excluirá permanentemente esta lista.",
      [
        {
          text: "Cancelar",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            await supabase
              .from("lists")
              .delete()
              .eq("id", id);

            router.back();
          },
        },
      ],
    );
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-[#F8F9FA]">
        <ActivityIndicator
          size="large"
          color="#FF7A00"
        />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#F8F9FA]">
      <GamificationModal
        visible={modalVisible}
        type={modalData.type}
        value={modalData.value}
        onClose={() => {
          setModalVisible(false);

          if (
            modalData.type === "bonus" ||
            isAllDone
          ) {
            router.back();
          }
        }}
      />

      <View className="flex-row items-center justify-between bg-[#FF7A00] px-4 pb-5 pt-[60px]">
        <TouchableOpacity
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="white"
          />
        </TouchableOpacity>

        <Text className="mx-2.5 flex-1 text-lg font-bold text-white">
          {listName}
        </Text>

        <TouchableOpacity
          onPress={deleteList}
          className="flex-row items-center rounded-lg bg-white/20 p-2"
        >
          <Text className="mr-1 text-[11px] font-bold text-white">
            Apagar
          </Text>

          <Ionicons
            name="trash-outline"
            size={18}
            color="white"
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-5 pb-[180px]"
        renderItem={({ item }) => (
          <ProductItem
            item={item}
            onToggle={() =>
              handleToggle(
                item.id,
                item.done,
              )
            }
          />
        )}
      />

      <View className="absolute bottom-0 w-full rounded-t-[30px] bg-white p-5 shadow-lg">
        <View className="mb-[15px] flex-row justify-between">
          <Text className="font-semibold text-[#666]">
            Total da Lista:
          </Text>

          <Text className="text-[22px] font-black text-black">
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(listTotalValue)}
          </Text>
        </View>

        <TouchableOpacity
          className={`h-14 items-center justify-center rounded-2xl ${
            !isAllDone
              ? "bg-[#DDD]"
              : "bg-[#FF7A00]"
          }`}
          onPress={handleFinalizeList}
        >
          <Text className="text-base font-bold text-white">
            {isAllDone
              ? "Finalizar Compras (+100 XP)"
              : "Finalizar Compras"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
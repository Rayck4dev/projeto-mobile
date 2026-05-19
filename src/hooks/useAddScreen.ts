import { useState, useEffect, useCallback } from "react";
import { Alert, Keyboard } from "react-native";
import { supabase } from "@/src/lib/supabaseClient";
import { useRouter } from "expo-router";
import { PreviewItem, Category } from "@/src/types/list";
import { saveShoppingList } from "@/src/services/listService";

export function useAddScreen() {
  const router = useRouter();
  const [creatingListName, setCreatingListName] = useState("");
  const [previewItems, setPreviewItems] = useState<PreviewItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingAll, setSavingAll] = useState(false);

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [saleType, setSaleType] = useState<"peso" | "unidade">("peso");
  const [pricePerKg, setPricePerKg] = useState("");
  const [weight, setWeight] = useState("");
  const [priceUnit, setPriceUnit] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    async function fetchCategories() {
      try {
        const { data, error } = await supabase
          .from("categories")
          .select("*")
          .order("nome");

        if (error) throw error;

        if (data) {
          setCategories(data);
          setCategoryId(data[0]?.id || "");
        }
      } catch (e: any) {
        console.error("Erro ao buscar categorias:", e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  const selectedCategory = categories.find((c) => c.id === categoryId);
  useEffect(() => {
    if (selectedCategory) {
      setSaleType(selectedCategory.usa_valor_por_peso ? "peso" : "unidade");
    }
  }, [categoryId, selectedCategory]);

  const parseMoney = (v: string) =>
    Number(v.replace(/[^\d,.-]/g, "").replace(",", ".")) || 0;

  const parseWeight = (v: string) =>
    !v ? 0 : Number(v.replace(",", ".")) || 0;
  const handleWeightChange = (text: string) => {
    const cleanText = text.replace(/\D/g, "");
    const numberValue = Number(cleanText) / 1000;
    setWeight(
      numberValue.toLocaleString("pt-BR", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      }),
    );
  };

  const calculateTotal = useCallback(() => {
    if (saleType === "peso") {
      return parseMoney(pricePerKg) * parseWeight(weight);
    }
    return parseMoney(priceUnit) * (Number(quantity) || 1);
  }, [saleType, pricePerKg, weight, priceUnit, quantity]);

  const resetForm = () => {
    setCreatingListName("");
    setPreviewItems([]);
    setName("");
    setPricePerKg("");
    setWeight("");
    setPriceUnit("");
    setQuantity("");
  };

  const addPreviewItem = () => {
    if (!name.trim()) {
      return Alert.alert("Ops!", "Dê um nome ao item antes de adicionar.");
    }

    const newItem: PreviewItem = {
      _localId: String(Date.now()),
      title: name,
      category_id: categoryId,
      category_emoji: selectedCategory?.emoji,
      saleType,
      pricePerKg,
      weight,
      priceUnit,
      quantity,
      total: calculateTotal(),
    };

    setPreviewItems((prev) => [...prev, newItem]);
    setName("");
    setPricePerKg("");
    setWeight("");
    setPriceUnit("");
    setQuantity("");
    Keyboard.dismiss();
  };

  const handleSaveAll = async () => {
    if (!creatingListName.trim() || previewItems.length === 0) {
      return Alert.alert("Erro", "Dê um nome à lista e adicione itens.");
    }

    setSavingAll(true);
    try {
      await saveShoppingList(creatingListName, previewItems);

      Alert.alert("Sucesso!", "Lista salva!");
      resetForm();
      router.back();
    } catch (e: any) {
      console.error("Erro completo ao salvar lista na Fase 2:", e);
      Alert.alert(
        "Erro ao Salvar",
        e.message || "Verifique o console do terminal.",
      );
    } finally {
      setSavingAll(false);
    }
  };

  return {
    state: {
      creatingListName,
      previewItems,
      categories,
      loading,
      savingAll,
      name,
      categoryId,
      saleType,
      pricePerKg,
      weight,
      priceUnit,
      quantity,
      selectedCategory,
    },
    actions: {
      setCreatingListName,
      setName,
      setCategoryId,
      setSaleType,
      setPricePerKg,
      setWeight: handleWeightChange,
      setPriceUnit,
      setQuantity,
      calculateTotal,
      addPreviewItem,
      handleSaveAll,
      setPreviewItems,
      resetForm,
    },
  };
}

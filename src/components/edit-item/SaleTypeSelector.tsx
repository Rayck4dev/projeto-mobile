import { View, Text, Switch } from "react-native";

type Props = {
  nome?: string;
  usaValorPorPeso?: boolean;
  saleType: "peso" | "unidade";
  setSaleType: (val: "peso" | "unidade") => void;
};

export default function SaleTypeSelector({ nome, usaValorPorPeso, saleType, setSaleType }: Props) {
  const isUnit = saleType === "unidade";

  return (
    <View className="flex-row items-center mt-4">
      <Switch
        value={isUnit}
        onValueChange={(val) => setSaleType(val ? "unidade" : "peso")}
        trackColor={{ false: "#9CA3AF", true: "#22C55E" }}
        thumbColor="#fff"
      />
      <Text className="text-black text-base font-semibold ml-3">
        Por unidade
      </Text>
    </View>
  );
}

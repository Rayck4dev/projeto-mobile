import { supabase } from "@/src/lib/supabaseClient";
import { PreviewItem } from "@/src/types/list";

const parseWeight = (v: string) => {
  if (!v) return 0;
  return Number(v.replace(",", ".")) || 0;
};

export async function saveShoppingList(
  creatingListName: string,
  previewItems: PreviewItem[],
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Usuário não logado.");

  const { data: list, error: listError } = await supabase
    .from("lists")
    .insert([{ name: creatingListName, user_id: user.id }])
    .select("id")
    .single();

  if (listError) throw listError;

  const productsToInsert = previewItems.map((p) => ({
    title: p.title,
    price: p.total || 0,
    category_id: p.category_id,
    owner_id: user.id,
  }));

  const { data: insertedProducts, error: prodError } = await supabase
    .from("products")
    .insert(productsToInsert)
    .select("id, title");

  if (prodError) throw prodError;

  const listProductsLinks = insertedProducts.map((prod) => {
    const localItem = previewItems.find(
      (item) => item.title.toLowerCase() === prod.title.toLowerCase(),
    );

    const finalQuantity = localItem
      ? localItem.saleType === "peso"
        ? parseWeight(localItem.weight || "0")
        : Number(localItem.quantity) || 1
      : 1;

    return {
      list_id: list.id,
      product_id: prod.id,
      quantity: finalQuantity === 0 ? 1 : finalQuantity,
    };
  });

  const { error: linkError } = await supabase
    .from("list_products")
    .insert(listProductsLinks);

  if (linkError) throw linkError;

  return list.id;
}

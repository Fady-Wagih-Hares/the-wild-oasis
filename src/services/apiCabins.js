import { supabase } from "./supabase";
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");
  if (error) {
    console.log(error);
    throw new Error("Cabins Can Not Be Loaded");
  }
  return data;
}

export async function createEditCabin(newCabin, id) {
  console.log(newCabin, id);
  // when we edit there are two scenario so if there exist the old one or add the new image
  // u can do optional chaining to the function itself
  const hasImagePath = newCabin.image?.startsWith?.(supabaseUrl);
  const imageName = `${Math.random()}-${newCabin.image?.name}`.replaceAll(
    "/",
    "",
  );
  const imagePath = hasImagePath
    ? newCabin.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;
  // 1. Create/Edit Cabin
  let query = supabase.from("cabins");
  // A) Create Cabin => if there is not id
  if (!id) query = query.insert([{ ...newCabin, image: imagePath }]);
  // B) Edit Cabin
  if (id) query = query.update({ ...newCabin, image: imagePath }).eq("id", id);

  const { data, error } = await query.select().single();
  if (error) {
    console.log(error);
    throw new Error("Cabin Can Not Be Created");
  }

  // 2.Upload Image
  if (hasImagePath) return data;
  const { error: storageError } = await supabase.storage
    .from("cabin-images")
    .upload(imageName, newCabin.image);
  // 3. Deleting The Cabin When There Is An Error With Uploading
  if (storageError) {
    await supabase.from("cabins").delete().eq("id", data.id);
    console.log(storageError);
    throw new Error(
      "Cabin Image Could Not Be Uploaded And The Cabin Was Not Be Created",
    );
  }
  return data;
}
export async function deleteCabin(id) {
  const { data, error } = await supabase.from("cabins").delete().eq("id", id);
  if (error) {
    console.log(error);
    throw new Error("Cabin Can Not Be Deleted");
  }
  return data;
}

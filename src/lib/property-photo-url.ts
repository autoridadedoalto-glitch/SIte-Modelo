// Retorna fotos externas de demonstração diretamente e fotos enviadas ao Supabase Storage pela URL pública do bucket.
import { supabase } from "@/lib/supabase";

export function getPropertyPhotoUrl(storagePath: string | null | undefined): string {
  if (!storagePath) return "";
  if (/^https?:\/\//i.test(storagePath)) return storagePath;
  return supabase.storage.from("property-images").getPublicUrl(storagePath).data.publicUrl;
}

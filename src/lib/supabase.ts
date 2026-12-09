import { createClient } from "@supabase/supabase-js";

// Conexão do banco exclusivo do Site Modelo.
// A URL e a chave publishable são públicas; a proteção dos dados depende das políticas RLS.
// Nunca coloque uma chave service_role ou secret no frontend.
const supabaseUrl = "https://ysaanxwetkrlcjnxkovx.supabase.co";
const supabasePublishableKey = "sb_publishable_cyQxDpdeoxXnLd68GTLb_g_xnBUGK3o";

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

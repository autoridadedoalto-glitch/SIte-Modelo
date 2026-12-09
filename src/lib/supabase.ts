import { createClient } from "@supabase/supabase-js";

// As credenciais são configuradas exclusivamente no ambiente do Site Modelo.
// Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY no novo projeto.
// Não reutilize as credenciais do Imóveis de Boa nem use service_role no frontend.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY para o Site Modelo.",
  );
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

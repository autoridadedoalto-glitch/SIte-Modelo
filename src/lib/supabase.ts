import { createClient } from "@supabase/supabase-js";

// A URL e a chave publishable são configurações públicas do projeto.
// A segurança dos dados é garantida pelas políticas RLS configuradas no Supabase.
// Nunca coloque uma chave service_role ou secret neste arquivo.
const supabaseUrl = "https://opcziqylwswntpsowjsm.supabase.co";
const supabasePublishableKey = "sb_publishable_fX5tcFmyXPH-3BtcvgrT0Q_pIhE9EcK";

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

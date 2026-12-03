import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// If no keys are set yet, the site still works using local data (see data.js).
export const supabase = url && key ? createClient(url, key) : null;

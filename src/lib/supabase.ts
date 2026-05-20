import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error('Está faltando a variável VITE_SUPABASE_URL no .env');
}

if (!supabaseAnonKey) {
  throw new Error('Está faltando a variável VITE_SUPABASE_ANON_KEY no .env');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export const ADMIN_EMAIL = 'edsoncorsana@gmail.com';

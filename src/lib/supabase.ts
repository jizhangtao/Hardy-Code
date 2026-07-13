import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const adminEmail = (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)?.trim().toLowerCase() || '';

// 仅使用浏览器可公开的 anon key；service_role / secret key 禁止进入前端代码。
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string, {
      auth: {
        // 管理后台依赖 Supabase Auth session，刷新 /admin 后仍需保持登录。
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

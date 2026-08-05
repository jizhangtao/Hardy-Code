import { createClient, type SupabaseClient } from '@supabase/supabase-js';

interface PublicRuntimeConfig {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  adminEmail?: string;
}

let supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || '';
let supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || '';

export let isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export let adminEmail = (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)?.trim().toLowerCase() || '';

// 仅使用浏览器可公开的 anon key；service_role / secret key 禁止进入前端代码。
export let supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        // 管理后台依赖 Supabase Auth session，刷新 /admin 后仍需保持登录。
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

let runtimeConfigPromise: Promise<boolean> | null = null;

function applyPublicConfig(config: PublicRuntimeConfig) {
  supabaseUrl = config.supabaseUrl || supabaseUrl;
  supabaseAnonKey = config.supabaseAnonKey || supabaseAnonKey;
  adminEmail = (config.adminEmail || adminEmail).trim().toLowerCase();

  if (!supabase && supabaseUrl && supabaseAnonKey) {
    supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }

  isSupabaseConfigured = Boolean(supabase);
  return isSupabaseConfigured;
}

export function getAdminEmail() {
  return adminEmail;
}

export async function ensureSupabaseConfigured() {
  if (isSupabaseConfigured) {
    return true;
  }

  if (import.meta.env.DEV) {
    // 本地 Vite 开发环境没有 Cloudflare Pages Function；避免控制台产生无意义的 404。
    return false;
  }

  if (runtimeConfigPromise) {
    return runtimeConfigPromise;
  }

  runtimeConfigPromise = fetch('/api/public-config', {
    headers: { accept: 'application/json' },
  })
    .then(async (response) => {
      if (!response.ok) {
        return false;
      }

      const config = (await response.json()) as PublicRuntimeConfig;
      return applyPublicConfig(config);
    })
    .catch(() => false);

  return runtimeConfigPromise;
}
